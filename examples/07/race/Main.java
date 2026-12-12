import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    static int safe = 0;
    static synchronized void inc() { safe++; }
    public static void main(String[] args) throws InterruptedException {
        var atomic = new AtomicInteger();
        Runnable job = () -> {
            for (int i = 0; i < 10_000; i++) { inc(); atomic.incrementAndGet(); }
        };
        Thread a = new Thread(job), b = new Thread(job);
        a.start(); b.start(); a.join(); b.join();
        System.out.println(safe + " " + atomic.get());
    }
}
