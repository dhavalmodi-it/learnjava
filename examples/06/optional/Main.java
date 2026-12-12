import java.util.*;

public class Main {
    static Optional<String> findUser(int id) {
        return id == 1 ? Optional.of("asha") : Optional.empty();
    }
    public static void main(String[] args) {
        System.out.println(findUser(1).map(String::toUpperCase).orElse("guest"));
        System.out.println(findUser(9).map(String::toUpperCase).orElse("guest"));
    }
}
