import java.sql.*;

public class Virement {
    static void bouger(Connection cn, int id, double montant) throws SQLException {
        try (PreparedStatement ps = cn.prepareStatement("UPDATE compte SET solde = solde + ? WHERE id = ?")) {
            ps.setDouble(1, montant);
            ps.setInt(2, id);
            if (ps.executeUpdate() == 0) throw new SQLException("compte " + id + " introuvable");
        }
    }

    static void virer(Connection cn, int de, int vers, double montant) throws SQLException {
        cn.setAutoCommit(false);                 // début de la transaction
        try {
            bouger(cn, de, -montant);
            bouger(cn, vers, montant);
            cn.commit();                         // tout
            System.out.println("Virement validé");
        } catch (SQLException e) {
            cn.rollback();                       // ou rien
            System.out.println("Annulé : " + e.getMessage());
        } finally {
            cn.setAutoCommit(true);
        }
    }

    static void soldes(Connection cn) throws SQLException {
        try (ResultSet rs = cn.createStatement().executeQuery("SELECT solde FROM compte ORDER BY id")) {
            rs.next(); double a = rs.getDouble(1);
            rs.next(); System.out.println("Soldes : " + a + " et " + rs.getDouble(1));
        }
    }

    public static void main(String[] args) throws SQLException {
        try (Connection cn = DriverManager.getConnection("jdbc:h2:mem:banque", "sa", "")) {
            cn.createStatement().executeUpdate(
                "CREATE TABLE compte(id INT PRIMARY KEY, solde DOUBLE PRECISION CHECK (solde >= 0))");
            cn.createStatement().executeUpdate("INSERT INTO compte VALUES (1, 1000), (2, 0)");
            virer(cn, 1, 2, 300);
            soldes(cn);
            virer(cn, 1, 99, 100);               // le compte 99 n'existe pas
            soldes(cn);
        }
    }
}
