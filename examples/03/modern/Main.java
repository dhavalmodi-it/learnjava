public class Main {
    enum Size { S, M, L }
    sealed interface Shape {}
    record Circle(double r) implements Shape {}
    record Rect(double w, double h) implements Shape {}
    static String describe(Shape s) {
        return switch (s) {
            case Circle(double r) -> "circle r=" + r;
            case Rect(double w, double h) -> "rect " + w * h;
        };
    }
    public static void main(String[] args) {
        System.out.println(Size.M.ordinal() + " " + Size.valueOf("L"));
        System.out.println(describe(new Circle(2)));
        System.out.println(describe(new Rect(2, 3)));
    }
}
