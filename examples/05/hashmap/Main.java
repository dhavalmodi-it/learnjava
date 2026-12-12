import java.util.*;

public class Main {
    public static void main(String[] args) {
        System.out.println("Aa".hashCode() + " " + "BB".hashCode());
        var map = new HashMap<String, Integer>();
        map.put("Aa", 1);
        map.put("BB", 2);
        map.put("Aa", 3);
        System.out.println(map.size() + " " + map.get("Aa") + " " + map.get("BB"));
        System.out.println(map.getOrDefault("zz", -1));
    }
}
