import java.util.function.*;

public class Lambdas {
    @FunctionalInterface
    interface Operation { double calculer(double a, double b); }

    static double appliquer(double a, double b, Operation op) { return op.calculer(a, b); }

    public static void main(String[] args) {
        System.out.println(appliquer(6, 3, (a, b) -> a + b));
        System.out.println(appliquer(6, 3, Math::pow));

        Predicate<Integer> pair = n -> n % 2 == 0;         // teste
        Function<String, Integer> taille = String::length; // transforme
        Supplier<String> salut = () -> "bonjour";          // fournit
        Consumer<String> affiche = System.out::println;    // consomme

        affiche.accept(pair.test(4) + " " + taille.apply("Java") + " " + salut.get());
        System.out.println(pair.negate().and(n -> n > 10).test(13));
    }
}
