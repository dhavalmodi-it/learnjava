public class Main {
    static abstract class Shape { abstract double area(); }
    static class Circle extends Shape {
        @Override double area() { return 3.14; }
    }
    static class Square extends Shape {
        @Override double area() { return 4.0; }
    }
    public static void main(String[] args) {
        Shape[] shapes = { new Circle(), new Square() };
        for (Shape s : shapes)
            System.out.println(s.getClass().getSimpleName() + " " + s.area());
    }
}
