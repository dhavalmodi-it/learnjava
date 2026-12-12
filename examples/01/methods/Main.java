import java.util.*;

public class Main {
    static void change(int n, List<String> items) {
        n = 99;
        items.add("added");
        items = new ArrayList<>();
        items.add("lost");
    }
    public static void main(String[] args) {
        int x = 5;
        var list = new ArrayList<String>();
        change(x, list);
        System.out.println(x + " " + list);
    }
}
