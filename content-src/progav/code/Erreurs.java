public class Erreurs {
    static double retirer(double solde, double montant) throws SoldeInsuffisantException {
        if (montant > solde) throw new SoldeInsuffisantException(montant - solde);
        return solde - montant;
    }

    public static void main(String[] args) {
        try {
            System.out.println(retirer(100, 30));
            System.out.println(retirer(100, 250));
            System.out.println("jamais affiché");
        } catch (SoldeInsuffisantException e) {
            System.out.println("Erreur : " + e.getMessage());
        } finally {
            System.out.println("finally : toujours exécuté");
        }

        try (Connexion c = new Connexion()) {              // close() appelé automatiquement
            c.envoyer("salut");
            c.envoyer(" ");
        } catch (IllegalArgumentException e) {
            System.out.println("Erreur : " + e.getMessage());
        }

        try {
            Integer.parseInt("12a");
        } catch (NumberFormatException | NullPointerException e) {
            System.out.println(e.getClass().getSimpleName());
        }
    }
}

class SoldeInsuffisantException extends Exception {        // vérifiée : à traiter obligatoirement
    SoldeInsuffisantException(double manque) { super("Il manque " + manque + " DH"); }
}

class Connexion implements AutoCloseable {
    Connexion() { System.out.println("ouverture"); }
    void envoyer(String m) {
        if (m.isBlank()) throw new IllegalArgumentException("message vide");
        System.out.println("envoi : " + m);
    }
    @Override public void close() { System.out.println("fermeture"); }
}
