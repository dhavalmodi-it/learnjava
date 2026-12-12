public class Main {
    static class Lazy {
        static { System.out.println("Lazy initialised"); }
        static void hi() { System.out.println("hi"); }
    }
    public static void main(String[] args) {
        System.out.println("start");
        Lazy.hi();
        Lazy.hi();
        System.out.println(String.class.getClassLoader());
    }
}
