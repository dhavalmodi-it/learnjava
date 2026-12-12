import java.util.concurrent.locks.ReentrantLock;

public class Main {
    static final ReentrantLock first = new ReentrantLock(), second = new ReentrantLock();
    static void transfer(String who) {
        first.lock();
        try {
            second.lock();
            try { System.out.println(who + " done"); }
            finally { second.unlock(); }
        } finally { first.unlock(); }
    }
    public static void main(String[] args) throws InterruptedException {
        Thread a = new Thread(() -> transfer("A"));
        a.start(); a.join();
        transfer("B");
    }
}
