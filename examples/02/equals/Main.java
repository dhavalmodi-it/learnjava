import java.util.*;

public class Main {
    record Point(int x, int y) {}
    public static void main(String[] args) {
        var p1 = new Point(1, 2);
        var p2 = new Point(1, 2);
        System.out.println(p1 == p2);
        System.out.println(p1.equals(p2));
        System.out.println(new HashSet<>(List.of(p1)).contains(p2));
        System.out.println(p1);
    }
}
