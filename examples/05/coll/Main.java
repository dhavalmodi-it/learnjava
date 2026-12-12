import java.util.*;

public class Main {
    public static void main(String[] args) {
        var list = new ArrayList<>(List.of("b", "a", "b"));
        System.out.println(list);
        System.out.println(new LinkedHashSet<>(list));
        System.out.println(new TreeSet<>(list));
        var count = new TreeMap<String, Integer>();
        for (String x : list) count.merge(x, 1, Integer::sum);
        System.out.println(count);
    }
}
