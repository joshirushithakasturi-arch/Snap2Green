public class User {
    private String name;
    private int walletPoints;

    public User(String name) {
        this.name = name;
        this.walletPoints = 0;
    }

    public void addPoints(int points) {
        walletPoints += points;
    }

    public int getWalletPoints() {
        return walletPoints;
    }

    public String getName() {
        return name;
    }
}