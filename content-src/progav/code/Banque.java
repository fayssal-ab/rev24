public class Banque {
    public static void main(String[] args) {
        Compte c1 = new Compte("Sara", 1000);
        Compte c2 = new Compte("Omar", 200);
        c1.deposer(500);
        System.out.println("Retrait de 900 chez Omar : " + c2.retirer(900));
        System.out.println(c1);
        System.out.println(c2);
        System.out.println("Nombre de comptes : " + Compte.getNbComptes());

        Compte c3 = c1;            // pas une copie : la même boîte
        c3.deposer(1);
        System.out.println("Solde de c1 : " + c1.getSolde());
    }
}

class Compte {
    private static int nbComptes = 0;      // partagé par tous les comptes
    private final int numero;              // ne change plus après le constructeur
    private final String titulaire;
    private double solde;

    Compte(String titulaire, double solde) {
        this.titulaire = titulaire;
        this.solde = solde;
        this.numero = ++nbComptes;
    }

    void deposer(double montant) {
        if (montant <= 0) throw new IllegalArgumentException("Montant invalide");
        solde += montant;
    }

    boolean retirer(double montant) {
        if (montant <= 0 || montant > solde) return false;
        solde -= montant;
        return true;
    }

    double getSolde() { return solde; }
    static int getNbComptes() { return nbComptes; }

    @Override public String toString() {
        return "Compte n°" + numero + " (" + titulaire + ") : " + solde + " DH";
    }
}
