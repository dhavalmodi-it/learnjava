public class Main {
    static class Counter {
        static int total;
        final int id;
        final String name;
        Counter() { this("anon"); }
        Counter(String name) { this.name = name; this.id = ++total; }
    }
    public static void main(String[] args) {
        var a = new Counter("a");
        var b = new Counter();
        System.out.println(a.id + " " + b.id + " " + b.name);
        System.out.println(Counter.total);
    }
}
