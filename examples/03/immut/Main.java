import java.util.*;

public class Main {
    record Team(List<String> members) {
        Team { members = List.copyOf(members); }
    }
    public static void main(String[] args) {
        final var list = new ArrayList<String>(List.of("a"));
        var team = new Team(list);
        list.add("b");
        System.out.println(list + " " + team.members());
        try { team.members().add("x"); }
        catch (UnsupportedOperationException e) { System.out.println("read only"); }
    }
}
