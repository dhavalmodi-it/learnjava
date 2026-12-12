public class Main {
    public static void main(String[] args) {
        int age = 25;
        int copy = age;
        copy++;
        System.out.println(age + " " + copy);
        System.out.println(Integer.MAX_VALUE + 1);
        var city = "Pune"; // type inferred: String
        System.out.println(city);
    }
}
