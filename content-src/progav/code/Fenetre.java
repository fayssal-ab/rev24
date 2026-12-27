import java.awt.BorderLayout;
import javax.swing.*;
import javax.swing.table.DefaultTableModel;

public class Fenetre extends JFrame {
    private final DefaultTableModel modele = new DefaultTableModel(new String[] {"Nom", "Note"}, 0);
    private final JTextField nom = new JTextField(12);
    private final JTextField note = new JTextField(5);

    Fenetre() {
        super("Étudiants");
        JButton ajouter = new JButton("Ajouter");
        ajouter.addActionListener(e -> ajouter());         // réagit au clic

        JPanel formulaire = new JPanel();
        formulaire.add(new JLabel("Nom")); formulaire.add(nom);
        formulaire.add(new JLabel("Note")); formulaire.add(note);
        formulaire.add(ajouter);
        add(formulaire, BorderLayout.NORTH);
        add(new JScrollPane(new JTable(modele)), BorderLayout.CENTER);

        setDefaultCloseOperation(EXIT_ON_CLOSE);
        pack();
        setLocationRelativeTo(null);
    }

    private void ajouter() {
        try {
            double n = Double.parseDouble(note.getText().replace(',', '.'));
            modele.addRow(new Object[] {nom.getText().trim(), n});     // ici : service.inscrire(...)
            nom.setText(""); note.setText(""); nom.requestFocus();
        } catch (NumberFormatException ex) {
            JOptionPane.showMessageDialog(this, "La note doit être un nombre");
        }
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new Fenetre().setVisible(true));   // toujours sur l'EDT
    }
}
