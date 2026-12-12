public class Main {
    static volatile boolean running = true;
    public static void main(String[] args) throws InterruptedException {
        Thread r = new Thread(() -> {
            while (running) Thread.onSpinWait();
            System.out.println("stopped");
        });
        r.start();
        Thread.sleep(50);
        running = false;
        r.join();
    }
}
