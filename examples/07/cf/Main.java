import java.util.concurrent.CompletableFuture;

public class Main {
    public static void main(String[] args) {
        var price = CompletableFuture.supplyAsync(() -> 100);
        var tax = CompletableFuture.supplyAsync(() -> 18);
        String out = price.thenCombine(tax, Integer::sum)
            .thenApply(t -> "Total " + t)
            .exceptionally(ex -> "failed")
            .join();
        System.out.println(out);
    }
}
