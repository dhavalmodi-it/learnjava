import java.io.IOException;
import java.nio.file.*;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Path p = Files.createTempFile("notes", ".txt");
        Files.write(p, List.of("alpha", "beta", "gamma"));
        try (var lines = Files.lines(p)) {
            System.out.println(lines.filter(l -> l.contains("a")).count());
        }
        System.out.println(Files.readAllLines(p).get(1));
        Files.delete(p);
    }
}
