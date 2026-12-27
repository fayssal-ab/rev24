public class Formes {
    public static void main(String[] args) {
        Forme[] formes = {new Cercle(1), new Rectangle(2, 3), new Carre(4)};
        double total = 0;
        for (Forme f : formes) {
            System.out.println(f);
            total += f.aire();                    // la bonne méthode est choisie à l'exécution
        }
        System.out.printf("Total : %.2f%n", total);
        System.out.println(formes[2] instanceof Rectangle);
    }
}

abstract class Forme {
    private final String nom;
    Forme(String nom) { this.nom = nom; }
    abstract double aire();                       // chaque forme doit l'écrire
    @Override public String toString() { return String.format("%s : %.2f", nom, aire()); }
}

class Cercle extends Forme {
    private final double r;
    Cercle(double r) { super("Cercle"); this.r = r; }
    @Override double aire() { return Math.PI * r * r; }
}

class Rectangle extends Forme {
    private final double l, h;
    Rectangle(double l, double h) { this("Rectangle", l, h); }
    protected Rectangle(String nom, double l, double h) { super(nom); this.l = l; this.h = h; }
    @Override double aire() { return l * h; }
}

class Carre extends Rectangle {
    Carre(double c) { super("Carré", c, c); }
}
