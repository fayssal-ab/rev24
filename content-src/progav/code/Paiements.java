public class Paiements {
    static String afficher(Resultat r) {
        return switch (r) {                               // aucun default : tous les cas sont connus
            case Ok o -> "Reçu " + o.recu();
            case Echec e -> "Refusé : " + e.raison();
        };
    }

    public static void main(String[] args) {
        Payable[] liste = {new Facture(100), new Don(50)};
        for (Payable p : liste) System.out.println(p + " -> " + p.ttc());
        System.out.println(Statut.valueOf("PAYE").ordinal() + " / " + Statut.values().length);
        System.out.println(afficher(new Ok("A-12")));
        System.out.println(afficher(new Echec("solde insuffisant")));
    }
}

interface Payable {
    double montant();
    default double ttc() { return montant() * 1.20; }     // code commun, facultatif à redéfinir
}
record Facture(double montant) implements Payable { }
record Don(double montant) implements Payable {
    @Override public double ttc() { return montant; }
}

enum Statut { EN_ATTENTE, PAYE, ANNULE }

sealed interface Resultat permits Ok, Echec { }
record Ok(String recu) implements Resultat { }
record Echec(String raison) implements Resultat { }
