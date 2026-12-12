public class Main {
    static class Res implements AutoCloseable {
        final String n;
        Res(String n) { this.n = n; System.out.println("open " + n); }
        @Override public void close() { System.out.println("close " + n); }
    }
    public static void main(String[] args) {
        try (var a = new Res("A"); var b = new Res("B")) {
            System.out.println("work");
        }
    }
}
