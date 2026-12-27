import java.util.Arrays;

public class Textes {
    public static void main(String[] args) {
        int[] t = {5, 2, 9};
        Arrays.sort(t);
        System.out.println(Arrays.toString(t) + ", taille " + t.length);

        String s = " Java Avancé ";
        System.out.println(s.trim().toUpperCase());
        System.out.println("a;b;c".split(";").length + " morceaux");

        String a = new String("oui"), b = new String("oui");
        System.out.println("==      : " + (a == b));       // même objet ?
        System.out.println("equals  : " + a.equals(b));    // même texte ?

        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 3; i++) sb.append(i).append('-');
        System.out.println(sb);

        try {
            System.out.println(t[3]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Erreur : " + e.getMessage());
        }
    }
}
