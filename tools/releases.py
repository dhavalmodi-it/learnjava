import subprocess,tempfile,os,json
env={k:v for k,v in os.environ.items() if k not in('JAVA_TOOL_OPTIONS','_JAVA_OPTIONS')}
def run(src,rel):
    d=tempfile.mkdtemp();open(d+'/Main.java','w').write(src)
    c=subprocess.run(['javac','--release',str(rel),'Main.java'],cwd=d,capture_output=True,text=True,env=env)
    if c.returncode: raise SystemExit(f'--release {rel}:\n{c.stderr}\n{src}')
    return subprocess.run(['java','-cp',d,'Main'],cwd=d,capture_output=True,text=True,env=env,check=True).stdout

HEAD8='''import java.util.*;
import java.util.stream.*;

public class Main {
    interface Shape {}
    static final class Circle implements Shape {
        final double r;
        Circle(double r) { this.r = r; }
    }
    static final class Square implements Shape {
        final double side;
        Square(double side) { this.side = side; }
    }
'''
DESC_OLD='''    static String describe(Shape s) {
        if (s instanceof Circle) {
            Circle c = (Circle) s;
            return "circle " + Math.round(3.14 * c.r * c.r);
        } else if (s instanceof Square) {
            Square q = (Square) s;
            return "square " + Math.round(q.side * q.side);
        }
        throw new IllegalStateException();
    }
'''
MAIN8='''    public static void main(String[] args) {
        List<Shape> shapes = Arrays.asList(new Circle(1), new Square(2));
        List<String> lines = shapes.stream()
            .map(Main::describe)
            .collect(Collectors.toList());
        System.out.println(String.join("\\n", lines));
    }
}
'''
j8=HEAD8+DESC_OLD+MAIN8
j10=j8.replace('List<Shape> shapes = Arrays.asList','var shapes = List.of').replace('List<String> lines =','var lines =').replace('Circle c = (Circle) s;','var c = (Circle) s;').replace('Square q = (Square) s;','var q = (Square) s;')
J16='''import java.util.*;

public class Main {
    interface Shape {}
    record Circle(double r) implements Shape {}
    record Square(double side) implements Shape {}

    static String describe(Shape s) {
        if (s instanceof Circle c) {
            return "circle " + Math.round(3.14 * c.r() * c.r());
        } else if (s instanceof Square q) {
            return "square " + Math.round(q.side() * q.side());
        }
        throw new IllegalStateException();
    }

    public static void main(String[] args) {
        var shapes = List.of(new Circle(1), new Square(2));
        var lines = shapes.stream().map(Main::describe).toList();
        System.out.println(String.join("\\n", lines));
    }
}
'''
j17=J16.replace('interface Shape {}','sealed interface Shape {}')
a=j17.index('    static String describe');b=j17.index('    public static void main')
j21=j17[:a]+'''    static String describe(Shape s) {
        return switch (s) {
            case Circle(var r) -> "circle " + Math.round(3.14 * r * r);
            case Square(var side) -> "square " + Math.round(side * side);
        };
    }

'''+j17[b:]
j25='''sealed interface Shape {}
record Circle(double r) implements Shape {}
record Square(double side) implements Shape {}

String describe(Shape s) {
    return switch (s) {
        case Circle(var r) -> "circle " + Math.round(3.14 * r * r);
        case Square(var side) -> "square " + Math.round(side * side);
    };
}

void main() {
    var shapes = List.of(new Circle(1), new Square(2));
    var lines = shapes.stream().map(this::describe).toList();
    IO.println(String.join("\\n", lines));
}
'''
eras=[(8,'Java 8','Classes, constructors and casts written by hand. Streams and method references have just arrived.',j8,True),
(10,'Java 10','List.of builds the list and var removes repeated type names.',j10,True),
(16,'Java 16','Records replace the hand-written classes. instanceof binds a variable, and toList() ends the stream.',J16,True),
(17,'Java 17','sealed tells the compiler these are the only two shapes.',j17,True),
(21,'Java 21','A switch with record patterns. No casts and no unreachable throw.',j21,True),
(25,'Java 25','No class wrapper, no static, no import for List, and IO.println.',j25,False)]
outs={run(src,v) for v,_,_,src,t in eras if t};assert len(outs)==1,outs
timeline=[{'v':v,'name':n,'text':t,'code':c.rstrip(),'tested':ok} for v,n,t,c,ok in eras]

F=[]
def f(v,name,why,before,after,check=None):
    if check is not None and v<=21:
        decl,body=check
        run('import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\nimport java.nio.file.*;\npublic class Main{\n'+decl+'\npublic static void main(String[] args) throws Exception{\n'+body+'\n}}',v)
    F.append({'v':v,'n':name,'w':why,'b':before,'a':after,'t':check is not None and v<=21})
def s(x): return ('',x)
f(8,'Lambdas','Pass behaviour without an anonymous class.','Comparator<String> c = new Comparator<String>() {\n  public int compare(String a, String b) {\n    return a.length() - b.length();\n  }\n};','Comparator<String> c =\n    Comparator.comparingInt(String::length);',s('Comparator<String> c = Comparator.comparingInt(String::length);'))
f(8,'Streams','Say what you want from a collection.','int sum = 0;\nfor (int n : nums)\n  if (n % 2 == 0) sum += n;','int sum = nums.stream()\n    .filter(n -> n % 2 == 0)\n    .mapToInt(n -> n).sum();',s('List<Integer> nums=new ArrayList<>(); int sum = nums.stream().filter(n -> n % 2 == 0).mapToInt(n -> n).sum();'))
f(8,'java.time','Immutable, clear date and time types.','Calendar c = Calendar.getInstance();\nc.add(Calendar.DATE, 7);','LocalDate next =\n    LocalDate.now().plusDays(7);',s('java.time.LocalDate next = java.time.LocalDate.now().plusDays(7);'))
f(9,'Collection factories','One line for a small unmodifiable collection.','List<String> a = Collections.unmodifiableList(\n    Arrays.asList("x", "y"));','List<String> a = List.of("x", "y");',s('List<String> a = List.of("x", "y");'))
f(9,'Modules','Declare what a library needs and exposes.','// every public class on the\n// classpath is visible to all','module shop {\n  requires java.sql;\n  exports com.shop.api;\n}')
f(10,'var','The compiler infers local variable types.','Map<String, List<Integer>> m =\n    new HashMap<String, List<Integer>>();','var m = new HashMap<String, List<Integer>>();',s('var m = new HashMap<String, List<Integer>>();'))
f(11,'New String methods','Common text jobs built in.','boolean empty = s.trim().isEmpty();','boolean empty = s.isBlank();\nString line = "=".repeat(20);',s('String x=" "; boolean empty = x.isBlank(); String line = "=".repeat(20);'))
f(11,'Run a source file','Try a program without a separate compile step.','$ javac Hello.java\n$ java Hello','$ java Hello.java')
f(11,'HttpClient','A modern HTTP client in the JDK.','HttpURLConnection con =\n    (HttpURLConnection) url.openConnection();','var client = HttpClient.newHttpClient();',s('var client = java.net.http.HttpClient.newHttpClient();'))
f(14,'Switch expressions','switch returns a value and does not fall through.','String k;\nswitch (d) {\n  case 6: case 7: k = "off"; break;\n  default: k = "work";\n}','String k = switch (d) {\n  case 6, 7 -> "off";\n  default -> "work";\n};',s('int d=1; String k = switch (d) { case 6, 7 -> "off"; default -> "work"; };'))
f(15,'Text blocks','Multi-line strings without escaping.','String j = "{\\n" +\n    "  \\"id\\": 1\\n" +\n    "}";','String j = """\n    {\n      "id": 1\n    }\n    """;',s('String j = """\n {\n "id": 1\n }\n """;'))
f(16,'Records','A data class in one line.','final class Point {\n  private final int x, y;\n  // constructor, getters,\n  // equals, hashCode, toString\n}','record Point(int x, int y) {}',('record Point(int x, int y) {}',''))
f(16,'Pattern instanceof','Test and bind in one step.','if (o instanceof String) {\n  String s = (String) o;\n  use(s.length());\n}','if (o instanceof String s) {\n  use(s.length());\n}',s('Object o="a"; if (o instanceof String t) t.length();'))
f(17,'Sealed classes','Limit who may implement a type.','interface Shape {}\n// anyone can implement it','sealed interface Shape\n    permits Circle, Square {}',('sealed interface Shape permits Circle {} record Circle() implements Shape {}',''))
f(21,'Virtual threads','Very cheap threads for blocking work.','var pool =\n    Executors.newFixedThreadPool(200);','var pool = Executors\n    .newVirtualThreadPerTaskExecutor();',s('var pool = java.util.concurrent.Executors.newVirtualThreadPerTaskExecutor();'))
f(21,'Switch patterns','Match on type and take records apart.','if (s instanceof Circle) {\n  Circle c = (Circle) s;\n  return c.r();\n} ...','return switch (s) {\n  case Circle(var r) -> r;\n};',('sealed interface S{} record Circle(int r) implements S{} static int g(S s){return switch(s){case Circle(var r)->r;};}',''))
f(21,'Sequenced collections','First, last and reversed on ordered collections.','String last =\n    list.get(list.size() - 1);','String last = list.getLast();\nvar back = list.reversed();',s('var list=new ArrayList<>(List.of("a")); String last = list.getLast(); var back = list.reversed();'))
f(22,'Unnamed variables','Use _ for a value you will not read.','catch (NumberFormatException ignored) {\n  return 0;\n}','catch (NumberFormatException _) {\n  return 0;\n}',s(''))
f(24,'Stream gatherers','Write your own middle steps, or use ready ones.','// group a list in threes\nfor (int i = 0; i < n; i += 3)\n  out.add(list.subList(i,\n      Math.min(i + 3, n)));','var out = list.stream()\n    .gather(Gatherers.windowFixed(3))\n    .toList();')
f(24,'No pinning on synchronized','A virtual thread blocked inside synchronized now frees its carrier in nearly all cases.','// Java 21: switch to ReentrantLock\n// to avoid pinning','// Java 24: synchronized is fine')
f(25,'Compact source files','A first program without ceremony.','public class Main {\n  public static void main(String[] a) {\n    System.out.println("Hi");\n  }\n}','void main() {\n  IO.println("Hi");\n}')
f(25,'Flexible constructor bodies','Validate before calling super().','Dog(int age) {\n  super(age);\n  if (age < 0) throw bad();\n}','Dog(int age) {\n  if (age < 0) throw bad();\n  super(age);\n}')
f(25,'Scoped values','Share read-only context with called code.','static final ThreadLocal<User> USER =\n    new ThreadLocal<>();','static final ScopedValue<User> USER =\n    ScopedValue.newInstance();\n\nScopedValue.where(USER, u)\n    .run(() -> handle());')
f(26,'HTTP/3','HttpClient can speak HTTP/3.','HttpClient.newBuilder()\n  .version(HttpClient.Version.HTTP_2)','HttpClient.newBuilder()\n  .version(HttpClient.Version.HTTP_3)')
f(26,'Applet API removed','Old browser applets are gone from the JDK.','import java.applet.Applet;','// does not compile any more')
f(27,'Compact object headers by default','Smaller objects, so less heap. No code change.','# Java 25: opt in\n-XX:+UseCompactObjectHeaders','# Java 27: already on')
f(27,'G1 default everywhere','Small machines no longer get the Serial collector by default.','# the JVM might choose Serial GC','# G1 unless you pick another')
rel={'timeline':timeline,'features':F,'releases':[[8,'Mar 2014',1],[9,'Sep 2017',0],[10,'Mar 2018',0],[11,'Sep 2018',1],[14,'Mar 2020',0],[15,'Sep 2020',0],[16,'Mar 2021',0],[17,'Sep 2021',1],[21,'Sep 2023',1],[22,'Mar 2024',0],[24,'Mar 2025',0],[25,'Sep 2025',1],[26,'Mar 2026',0],[27,'Sep 2026',0]]}
open('data/releases.js','w').write('window.RELEASES='+json.dumps(rel)+';\n')
print('tested eras',sum(e['tested'] for e in timeline),'features',len(F),'compiled',sum(x['t'] for x in F))
