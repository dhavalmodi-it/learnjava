import java.util.concurrent.*;
import java.util.stream.IntStream;

public class Main {
    public static void main(String[] args) {
        try (var ex = Executors.newVirtualThreadPerTaskExecutor()) {
            var tasks = IntStream.range(0, 1000).mapToObj(i -> ex.submit(() -> {
                Thread.sleep(10);
                return 1;
            })).toList();
            int sum = tasks.stream().mapToInt(f -> {
                try { return f.get(); } catch (Exception e) { return 0; }
            }).sum();
            System.out.println(sum);
        }
    }
}
