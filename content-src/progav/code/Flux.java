import java.util.*;
import java.util.stream.*;

public class Flux {
    record Etudiant(String nom, String groupe, double note) { }

    public static void main(String[] args) {
        List<Etudiant> l = List.of(
            new Etudiant("Sara", "G22", 17), new Etudiant("Omar", "G22", 9),
            new Etudiant("Aya", "G21", 14),  new Etudiant("Badr", "G21", 11));

        List<String> admis = l.stream()
            .filter(e -> e.note() >= 10)
            .sorted(Comparator.comparingDouble(Etudiant::note).reversed())
            .map(Etudiant::nom)
            .toList();
        System.out.println(admis);

        System.out.println(l.stream().mapToDouble(Etudiant::note).average().orElse(0));

        Map<String, Double> parGroupe = l.stream().collect(
            Collectors.groupingBy(Etudiant::groupe, TreeMap::new, Collectors.averagingDouble(Etudiant::note)));
        System.out.println(parGroupe);

        System.out.println(l.stream().map(Etudiant::nom).collect(Collectors.joining(", ", "[", "]")));
        System.out.println(IntStream.rangeClosed(1, 5).reduce(1, (a, b) -> a * b));

        Optional<Etudiant> absent = l.stream().filter(e -> e.note() > 18).findFirst();
        System.out.println(absent.map(Etudiant::nom).orElse("personne"));
    }
}
