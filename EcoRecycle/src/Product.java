public class Product {
    private String name;
    private int price;
    private String owner;

    public Product(String name, int price, String owner) {
        this.name = name;
        this.price = price;
        this.owner = owner;
    }

    public String getName() { return name; }
    public int getPrice() { return price; }
    public String getOwner() { return owner; }
}