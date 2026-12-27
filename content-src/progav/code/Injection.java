import java.sql.*;

public class Injection {
    public static void main(String[] args) throws SQLException {
        try (Connection cn = DriverManager.getConnection("jdbc:h2:mem:demo", "sa", "");
             Statement st = cn.createStatement()) {
            st.executeUpdate("CREATE TABLE utilisateur(login VARCHAR(20), mdp VARCHAR(20))");
            st.executeUpdate("INSERT INTO utilisateur VALUES ('admin', 'secret')");

            String saisie = "' OR '1'='1";                  // tapé dans le champ mot de passe

            ResultSet r1 = st.executeQuery(
                "SELECT * FROM utilisateur WHERE login='admin' AND mdp='" + saisie + "'");
            System.out.println("Concaténation    -> connecté : " + r1.next());

            PreparedStatement ps = cn.prepareStatement(
                "SELECT * FROM utilisateur WHERE login=? AND mdp=?");
            ps.setString(1, "admin");
            ps.setString(2, saisie);
            System.out.println("PreparedStatement -> connecté : " + ps.executeQuery().next());
        }
    }
}
