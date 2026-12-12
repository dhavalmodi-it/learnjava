import java.lang.annotation.*;
import java.lang.reflect.Method;

public class Main {
    @Retention(RetentionPolicy.RUNTIME) @interface Tag { String value(); }
    static class Job {
        @Tag("nightly") public void backup() { System.out.println("backing up"); }
    }
    public static void main(String[] args) throws Exception {
        for (Method m : Job.class.getDeclaredMethods()) {
            Tag t = m.getAnnotation(Tag.class);
            if (t != null) {
                System.out.println(m.getName() + " " + t.value());
                m.invoke(new Job());
            }
        }
    }
}
