public class Main {
    public static void main(String[] args) {
        Integer a = 127, b = 127, c = 1000, d = 1000;
        System.out.println(a == b);
        System.out.println(c == d);
        System.out.println(c.equals(d));
        Integer n = null;
        try { int x = n; }
        catch (NullPointerException e) { System.out.println("NPE on unboxing"); }
    }
}
