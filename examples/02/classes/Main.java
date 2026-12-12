public class Main {
    static class Car {
        String color;
        int speed;
        Car(String color) { this.color = color; }
        void accelerate() { speed += 10; }
    }
    public static void main(String[] args) {
        Car car1 = new Car("red");
        Car car2 = new Car("blue");
        car1.accelerate();
        System.out.println(car1.color + " " + car1.speed);
        System.out.println(car2.color + " " + car2.speed);
    }
}
