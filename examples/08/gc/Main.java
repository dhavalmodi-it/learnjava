import java.lang.ref.WeakReference;

public class Main {
    public static void main(String[] args) {
        Object strong = new Object();
        var weak = new WeakReference<>(strong);
        System.out.println(weak.get() != null);
        System.out.println(strong != null);
    }
}
