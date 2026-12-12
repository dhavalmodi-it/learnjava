public class Main {
    interface Payment {
        String pay(int amount);
        default String currency() { return "INR"; }
    }
    static class CardPay implements Payment {
        public String pay(int a) { return "Card " + a + " " + currency(); }
    }
    static class UpiPay implements Payment {
        public String pay(int a) { return "UPI " + a + " " + currency(); }
    }
    static void checkout(Payment p) { System.out.println(p.pay(100)); }
    public static void main(String[] args) {
        checkout(new CardPay());
        checkout(new UpiPay());
    }
}
