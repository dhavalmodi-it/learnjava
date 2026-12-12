public class Main {
    public static void main(String[] args) {
        String a = "java", b = "java", c = new String("java");
        System.out.println((a == b) + " " + (a == c) + " " + a.equals(c));
        a.toUpperCase();
        System.out.println(a);
        var sb = new StringBuilder();
        for (int i = 0; i < 3; i++) sb.append(i).append(',');
        System.out.println(sb);
    }
}
