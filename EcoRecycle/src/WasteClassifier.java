public class WasteClassifier {

    public static String classify(String waste) {

        waste = waste.toLowerCase();

        if (waste.contains("plastic")) {
            return "Recycle: Melt and reuse plastic.";
        }
        else if (waste.contains("paper")) {
            return "Recycle: Convert to pulp and reuse.";
        }
        else if (waste.contains("food")) {
            return "Decompose: Use for composting.";
        }
        else {
            return "Check local recycling center.";
        }
    }

    public static int givePoints(String waste) {

        if (waste.contains("plastic")) return 50;
        if (waste.contains("paper")) return 30;
        if (waste.contains("metal")) return 70;

        return 10;
    }
}