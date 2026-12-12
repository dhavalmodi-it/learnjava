public class Main {
    static class Animal {
        final String name;
        Animal(String name) { this.name = name; }
        void eat() { System.out.println(name + " eats"); }
    }
    static class Dog extends Animal {
        Dog(String name) { super(name); }
        void bark() { System.out.println(name + " barks"); }
    }
    public static void main(String[] args) {
        Dog d = new Dog("Bruno");
        d.eat();
        d.bark();
        System.out.println(d instanceof Animal);
    }
}
