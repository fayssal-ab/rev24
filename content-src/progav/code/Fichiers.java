import java.io.*;
import java.nio.file.*;
import java.time.*;
import java.time.format.DateTimeFormatter;
import java.util.*;

public class Fichiers {
    record Note(String nom, double valeur) { }

    public static void main(String[] args) throws IOException {
        Path f = Files.createTempFile("notes", ".csv");
        Files.write(f, List.of("nom;note", "Sara;17", "Omar;abc", "Aya;14"));

        List<Note> notes = new ArrayList<>();
        try (BufferedReader r = Files.newBufferedReader(f)) {
            r.readLine();                                  // saute l'en-tête
            String ligne;
            while ((ligne = r.readLine()) != null) {
                String[] c = ligne.split(";");
                try {
                    notes.add(new Note(c[0], Double.parseDouble(c[1])));
                } catch (NumberFormatException e) {
                    System.out.println("Ligne ignorée : " + ligne);
                }
            }
        }
        System.out.println(notes);

        Files.writeString(f, "Badr;12\n", StandardOpenOption.APPEND);
        System.out.println(Files.readAllLines(f).size() + " lignes");
        Files.delete(f);
        System.out.println("Existe encore : " + Files.exists(f));

        LocalDate d = LocalDate.of(2026, 1, 30);
        System.out.println(d.plusMonths(1) + " / " + d.getDayOfWeek());
        System.out.println(d.format(DateTimeFormatter.ofPattern("dd/MM/yyyy")));
        System.out.println(Duration.ofMinutes(135).toHours() + " h");
    }
}
