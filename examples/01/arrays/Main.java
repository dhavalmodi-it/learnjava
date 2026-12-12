import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] scores = {90, 85, 70};
        Arrays.sort(scores);
        System.out.println(Arrays.toString(scores));
        try {
            System.out.println(scores[3]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Out of bounds");
        }
    }
}
