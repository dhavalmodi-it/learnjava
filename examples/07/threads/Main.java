public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> System.out.println("in worker"));
        System.out.println(t.getState());
        t.start();
        t.join();
        System.out.println(t.getState());
    }
}
