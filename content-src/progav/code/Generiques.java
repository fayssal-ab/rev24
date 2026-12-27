import java.util.*;

public class Generiques {
    static <T extends Comparable<T>> T max(List<T> liste) {
        T m = liste.get(0);
        for (T x : liste) if (x.compareTo(m) > 0) m = x;
        return m;
    }

    static double somme(List<? extends Number> l) {        // List<Integer>, List<Double>...
        double s = 0;
        for (Number n : l) s += n.doubleValue();
        return s;
    }

    public static void main(String[] args) {
        Boite<String> b = new Boite<>();
        b.mettre("clé USB");
        String s = b.prendre();                            // aucun cast
        System.out.println(s);
        System.out.println(max(List.of(4, 9, 2)) + " / " + max(List.of("chat", "zèbre", "ane")));
        System.out.println(somme(List.of(1, 2)) + " / " + somme(List.of(1.5, 2.5)));
    }
}

class Boite<T> {
    private T contenu;
    void mettre(T x) { contenu = x; }
    T prendre() { return contenu; }
}
