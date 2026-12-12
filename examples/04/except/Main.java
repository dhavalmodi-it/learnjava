public class Main {
    static class BadAgeException extends Exception {
        BadAgeException(String m, Throwable cause) { super(m, cause); }
    }
    static int parse(String s) throws BadAgeException {
        try { return Integer.parseInt(s); }
        catch (NumberFormatException e) { throw new BadAgeException("Bad age: " + s, e); }
    }
    public static void main(String[] args) {
        try { parse("abc"); }
        catch (BadAgeException e) {
            System.out.println(e.getMessage());
            System.out.println(e.getCause().getClass().getSimpleName());
        } finally { System.out.println("done"); }
    }
}
