import java.util.HashSet;
import java.util.Objects;
import java.util.Set;

public class Egalite {
    public static void main(String[] args) {
        Set<Point> points = new HashSet<>();
        points.add(new Point(1, 2));
        points.add(new Point(1, 2));
        System.out.println("Points différents : " + points.size());

        Etudiant e = new Etudiant(1, "Sara");
        System.out.println(e + " / " + e.nom());
        System.out.println(e.equals(new Etudiant(1, "Sara")));
    }
}

class Point {
    final int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }

    @Override public boolean equals(Object o) {
        return o instanceof Point p && p.x == x && p.y == y;
    }
    @Override public int hashCode() { return Objects.hash(x, y); }
}

record Etudiant(int id, String nom) { }     // constructeur, accesseurs, equals, toString offerts
