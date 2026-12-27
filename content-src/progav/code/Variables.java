public class Variables {
    public static void main(String[] args) {
        int age = 21;
        double moyenne = 14.75;
        boolean admis = moyenne >= 10;
        char groupe = 'G';
        String nom = "Yassine";
        var ville = "Rabat";              // type deviné : String

        System.out.println(nom + ", " + age + " ans, " + ville + ", groupe " + groupe + "22");
        System.out.println("Admis : " + admis);
        System.out.println("7 / 2   = " + 7 / 2);       // division entière
        System.out.println("7 / 2.0 = " + 7 / 2.0);
        System.out.println("7 % 2   = " + 7 % 2);       // reste
        System.out.println("(int) 14.75 = " + (int) moyenne);
        System.out.printf("Moyenne : %.1f%n", moyenne);
    }
}
