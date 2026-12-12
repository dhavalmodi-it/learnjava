import java.util.function.*;

public class Main {
    public static void main(String[] args) {
        Function<Integer, Integer> square = x -> x * x;
        Predicate<String> empty = String::isEmpty;
        int bonus = 1;
        Supplier<Integer> later = () -> square.apply(5) + bonus;
        System.out.println(square.andThen(x -> x + 1).apply(3));
        System.out.println(empty.test(""));
        System.out.println(later.get());
    }
}
