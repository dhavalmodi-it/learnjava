public class Main {
    static class Account {
        private int balance;
        public void deposit(int amount) {
            if (amount <= 0) throw new IllegalArgumentException("Amount must be positive");
            balance += amount;
        }
        public int getBalance() { return balance; }
    }
    public static void main(String[] args) {
        var acc = new Account();
        acc.deposit(50);
        try { acc.deposit(-5); }
        catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
        System.out.println(acc.getBalance());
    }
}
