import java.sql.*;

public class Crud {
    static final String URL = "jdbc:h2:mem:ecole";          // base en mémoire, rien à installer

    static void afficher(Connection cn) throws SQLException {
        String sql = "SELECT id, nom, note FROM etudiant ORDER BY id";
        try (Statement st = cn.createStatement(); ResultSet rs = st.executeQuery(sql)) {
            while (rs.next())
                System.out.println(rs.getInt("id") + " | " + rs.getString("nom") + " | " + rs.getDouble("note"));
        }
    }

    public static void main(String[] args) throws SQLException {
        try (Connection cn = DriverManager.getConnection(URL, "sa", "")) {
            try (Statement st = cn.createStatement()) {
                st.executeUpdate("CREATE TABLE etudiant("
                    + "id INT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(50) NOT NULL, note DECIMAL(4,2))");
            }

            String insert = "INSERT INTO etudiant(nom, note) VALUES (?, ?)";
            try (PreparedStatement ps = cn.prepareStatement(insert, Statement.RETURN_GENERATED_KEYS)) {
                ps.setString(1, "Sara"); ps.setDouble(2, 17);
                ps.executeUpdate();
                try (ResultSet k = ps.getGeneratedKeys()) { k.next(); System.out.println("id créé : " + k.getInt(1)); }
                ps.setString(1, "Omar"); ps.setDouble(2, 9.5);
                ps.executeUpdate();
            }
            afficher(cn);

            try (PreparedStatement ps = cn.prepareStatement("UPDATE etudiant SET note = ? WHERE nom = ?")) {
                ps.setDouble(1, 12); ps.setString(2, "Omar");
                System.out.println("modifiés : " + ps.executeUpdate());
            }
            try (PreparedStatement ps = cn.prepareStatement("DELETE FROM etudiant WHERE id = ?")) {
                ps.setInt(1, 1);
                System.out.println("supprimés : " + ps.executeUpdate());
            }
            afficher(cn);
        }
    }
}
