import java.util.*;

public class Main {
    record Box<T>(T value) {}
    static double sum(List<? extends Number> nums) {
        double t = 0;
        for (Number n : nums) t += n.doubleValue();
        return t;
    }
    public static void main(String[] args) {
        var s = new Box<>("hi");
        var i = new Box<>(7);
        System.out.println(s.value().length() + " " + (i.value() + 1));
        System.out.println(s.getClass() == i.getClass());
        System.out.println(sum(List.of(1, 2.5)));
    }
}
