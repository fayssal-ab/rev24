import java.sql.*;
import java.util.*;

// ---------- programme ----------
public class Projet {
    public static void main(String[] args) throws SQLException {
        String url = "jdbc:h2:mem:ecole;DB_CLOSE_DELAY=-1";
        try (Connection cn = DriverManager.getConnection(url, "sa", "")) {
            cn.createStatement().executeUpdate("CREATE TABLE etudiant("
                + "id INT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(50), note DOUBLE PRECISION)");
        }
        EtudiantDao dao = new EtudiantDaoJdbc(url);
        EtudiantService service = new EtudiantService(dao);
        System.out.println(service.inscrire("Sara", 17));
        System.out.println(service.inscrire(" Omar ", 11));
        System.out.println("Moyenne : " + service.moyenne());
        System.out.println(dao.chercher(2).map(Etudiant::nom).orElse("inconnu"));
        System.out.println(dao.chercher(9).map(Etudiant::nom).orElse("inconnu"));
        try { service.inscrire("Aya", 25); }
        catch (IllegalArgumentException e) { System.out.println("Refusé : " + e.getMessage()); }
    }
}

// ---------- modèle ----------
record Etudiant(Integer id, String nom, double note) { }

// ---------- accès aux données ----------
interface EtudiantDao {
    Etudiant ajouter(Etudiant e);
    Optional<Etudiant> chercher(int id);
    List<Etudiant> tous();
}

class EtudiantDaoJdbc implements EtudiantDao {
    private final String url;
    EtudiantDaoJdbc(String url) { this.url = url; }
    private Connection ouvrir() throws SQLException { return DriverManager.getConnection(url, "sa", ""); }
    private static Etudiant lire(ResultSet rs) throws SQLException {
        return new Etudiant(rs.getInt("id"), rs.getString("nom"), rs.getDouble("note"));
    }

    @Override public Etudiant ajouter(Etudiant e) {
        String sql = "INSERT INTO etudiant(nom, note) VALUES (?, ?)";
        try (Connection cn = ouvrir();
             PreparedStatement ps = cn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            ps.setString(1, e.nom());
            ps.setDouble(2, e.note());
            ps.executeUpdate();
            try (ResultSet k = ps.getGeneratedKeys()) {
                k.next();
                return new Etudiant(k.getInt(1), e.nom(), e.note());
            }
        } catch (SQLException ex) { throw new RuntimeException("Ajout impossible", ex); }
    }

    @Override public Optional<Etudiant> chercher(int id) {
        try (Connection cn = ouvrir();
             PreparedStatement ps = cn.prepareStatement("SELECT * FROM etudiant WHERE id = ?")) {
            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) { return rs.next() ? Optional.of(lire(rs)) : Optional.empty(); }
        } catch (SQLException ex) { throw new RuntimeException("Lecture impossible", ex); }
    }

    @Override public List<Etudiant> tous() {
        List<Etudiant> l = new ArrayList<>();
        try (Connection cn = ouvrir(); Statement st = cn.createStatement();
             ResultSet rs = st.executeQuery("SELECT * FROM etudiant ORDER BY id")) {
            while (rs.next()) l.add(lire(rs));
            return l;
        } catch (SQLException ex) { throw new RuntimeException("Lecture impossible", ex); }
    }
}

// ---------- règles métier ----------
class EtudiantService {
    private final EtudiantDao dao;
    EtudiantService(EtudiantDao dao) { this.dao = dao; }        // dépend de l'interface

    Etudiant inscrire(String nom, double note) {
        if (nom == null || nom.isBlank()) throw new IllegalArgumentException("Nom obligatoire");
        if (note < 0 || note > 20) throw new IllegalArgumentException("Note entre 0 et 20");
        return dao.ajouter(new Etudiant(null, nom.trim(), note));
    }
    double moyenne() { return dao.tous().stream().mapToDouble(Etudiant::note).average().orElse(0); }
}
