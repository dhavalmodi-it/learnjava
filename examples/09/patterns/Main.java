import java.util.*;
import java.util.function.*;

public class Main {
    enum Registry { INSTANCE; final List<Consumer<String>> listeners = new ArrayList<>(); }
    static UnaryOperator<Integer> discount(String kind) {
        return kind.equals("vip") ? p -> p * 80 / 100 : p -> p;
    }
    public static void main(String[] args) {
        Registry.INSTANCE.listeners.add(msg -> System.out.println("got " + msg));
        int price = discount("vip").apply(500);
        Registry.INSTANCE.listeners.forEach(l -> l.accept("price " + price));
    }
}
