public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) System.out.println("i = " + i);
        int day = 6;
        String kind = switch (day) {
            case 6, 7 -> "weekend";
            default -> "weekday";
        };
        System.out.println(kind);
        int n = 0;
        while (n < 10) n += 4;
        System.out.println(n);
    }
}
