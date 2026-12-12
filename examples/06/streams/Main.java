import java.util.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        var out = IntStream.rangeClosed(1, 6).filter(n -> n % 2 == 0).map(n -> n * n).boxed().toList();
        System.out.println(out);
        var groups = Stream.of("apple", "avocado", "banana")
            .collect(Collectors.groupingBy(w -> w.charAt(0), TreeMap::new, Collectors.counting()));
        System.out.println(groups);
        System.out.println(IntStream.of(1, 2, 3).reduce(0, Integer::sum));
    }
}
