import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> a = new ArrayList<>(List.of(10, 20, 30));
        a.add(1, 15);
        System.out.println(a);
        a.remove(Integer.valueOf(20));
        a.remove(0);
        System.out.println(a);
    }
}
