import jakarta.persistence.*;
import java.util.*;

public class Jpa {
    public static void main(String[] args) {
        EntityManagerFactory emf = new org.hibernate.jpa.HibernatePersistenceConfiguration("ecole")
            .managedClasses(Groupe.class, Etudiant.class)
            .jdbcUrl("jdbc:h2:mem:ecole").jdbcUsername("sa").jdbcPassword("")
            .property("hibernate.hbm2ddl.auto", "create")  // crée les tables (développement seulement)
            .createEntityManagerFactory();

        emf.runInTransaction(em -> {
            Groupe g = new Groupe("G22");
            g.ajouter(new Etudiant("Sara", 17));
            g.ajouter(new Etudiant("Omar", 9));
            em.persist(g);                                 // INSERT du groupe et des étudiants
        });

        emf.runInTransaction(em -> {
            Etudiant omar = em.createQuery("SELECT e FROM Etudiant e WHERE e.nom = :n", Etudiant.class)
                .setParameter("n", "Omar").getSingleResult();
            omar.note = 12;                                // aucun save() : UPDATE au commit
        });

        emf.runInTransaction(em -> {
            for (Etudiant e : em.createQuery("SELECT e FROM Etudiant e JOIN FETCH e.groupe ORDER BY e.nom", Etudiant.class).getResultList())
                System.out.println(e.nom + " " + e.note + " " + e.groupe.nom);
        });
        emf.close();
    }
}

@Entity
class Groupe {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) Long id;
    @Column(nullable = false, unique = true) String nom;
    @OneToMany(mappedBy = "groupe", cascade = CascadeType.ALL) List<Etudiant> etudiants = new ArrayList<>();
    protected Groupe() { }                                 // exigé par JPA
    Groupe(String nom) { this.nom = nom; }
    void ajouter(Etudiant e) { e.groupe = this; etudiants.add(e); }
}

@Entity
class Etudiant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) Long id;
    String nom;
    double note;
    @ManyToOne(fetch = FetchType.LAZY) Groupe groupe;
    protected Etudiant() { }
    Etudiant(String nom, double note) { this.nom = nom; this.note = note; }
}
