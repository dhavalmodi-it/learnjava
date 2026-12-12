import java.util.*;

public class Main {
    record P(String name, int age) {}
    public static void main(String[] args) {
        var people = new ArrayList<>(List.of(new P("Zara", 30), new P("Amit", 30), new P("Lee", 22)));
        people.sort(Comparator.comparingInt(P::age).thenComparing(P::name));
        people.forEach(p -> System.out.println(p.name() + " " + p.age()));
    }
}
