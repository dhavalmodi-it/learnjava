import java.util.concurrent.*;

public class Main {
    public static void main(String[] args) throws Exception {
        try (ExecutorService pool = Executors.newFixedThreadPool(2)) {
            Future<Integer> a = pool.submit(() -> 6 * 7);
            Future<Integer> b = pool.submit(() -> 10 + 5);
            System.out.println(a.get() + b.get());
        }
    }
}
