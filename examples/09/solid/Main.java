public class Main {
    interface Sender { void send(String m); }
    static class Signup {
        private final Sender sender;
        Signup(Sender sender) { this.sender = sender; }
        void register(String user) { sender.send("Welcome " + user); }
    }
    public static void main(String[] args) {
        Sender console = m -> System.out.println(m);
        new Signup(console).register("Asha");
    }
}
