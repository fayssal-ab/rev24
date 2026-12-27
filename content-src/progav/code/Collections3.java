import java.util.*;

public class Collections3 {
    public static void main(String[] args) {
        List<String> noms = new ArrayList<>(List.of("Sara", "Omar", "Aya", "Omar"));
        noms.add("Badr");
        System.out.println(noms + " / " + noms.get(0) + " / " + noms.size());

        Set<String> uniques = new TreeSet<>(noms);         // sans doublon, trié
        System.out.println(uniques);

        Map<String, Integer> compteur = new TreeMap<>();
        for (String n : noms) compteur.merge(n, 1, Integer::sum);
        for (Map.Entry<String, Integer> e : compteur.entrySet())
            System.out.println(e.getKey() + " = " + e.getValue());
        System.out.println(compteur.getOrDefault("Ziad", 0));

        noms.removeIf(n -> n.length() == 3);               // jamais remove() dans un for-each
        noms.sort(Comparator.comparing(String::length).thenComparing(Comparator.reverseOrder()));
        System.out.println(noms);

        Deque<String> pile = new ArrayDeque<>();
        pile.push("page 1"); pile.push("page 2");
        System.out.println("Retour depuis " + pile.pop() + " vers " + pile.peek());

        try {
            List.of(1, 2).add(3);
        } catch (UnsupportedOperationException e) {
            System.out.println("List.of est non modifiable");
        }
    }
}
