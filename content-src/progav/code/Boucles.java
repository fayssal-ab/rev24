public class Boucles {
    static String mention(double note) {
        if (note >= 16) return "Très bien";
        else if (note >= 14) return "Bien";
        else if (note >= 10) return "Passable";
        else return "Non validé";
    }

    public static void main(String[] args) {
        double[] notes = {17, 9.5, 14};
        for (double n : notes) {
            System.out.println(n + " -> " + mention(n));
        }

        int somme = 0;
        for (int i = 1; i <= 5; i++) somme += i;
        System.out.println("1 + ... + 5 = " + somme);

        int x = 100, tours = 0;
        while (x > 1) { x /= 2; tours++; }
        System.out.println("Divisions par 2 : " + tours);

        int jour = 6;
        String type = switch (jour) {
            case 6, 7 -> "week-end";
            default -> "semaine";
        };
        System.out.println("Jour " + jour + " : " + type);
    }
}
