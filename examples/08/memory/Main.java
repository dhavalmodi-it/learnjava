public class Main {
    static int depth = 0;
    static void dive() { depth++; dive(); }
    public static void main(String[] args) {
        try { dive(); }
        catch (StackOverflowError e) { System.out.println("stack overflow"); }
        System.out.println(depth > 1000);
        System.out.println(Runtime.getRuntime().maxMemory() > 0);
    }
}
