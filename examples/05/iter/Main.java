import java.util.*;

public class Main {
    public static void main(String[] args) {
        var list = new ArrayList<>(List.of(1, 2, 3, 4));
        try {
            for (Integer x : list) if (x == 1) list.remove(x);
        } catch (ConcurrentModificationException e) {
            System.out.println("CME");
        }
        list.removeIf(x -> x % 2 == 0);
        System.out.println(list);
    }
}
