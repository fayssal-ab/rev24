import java.io.*;
import java.net.*;

public class Reseau {
    static void servir(ServerSocket serveur) {
        try (Socket client = serveur.accept();              // attend un client
             var in = new BufferedReader(new InputStreamReader(client.getInputStream()));
             var out = new PrintWriter(client.getOutputStream(), true)) {
            String ligne;
            while ((ligne = in.readLine()) != null) out.println("ECHO " + ligne.toUpperCase());
        } catch (IOException e) {
            System.out.println("Serveur : " + e.getMessage());
        }
    }

    public static void main(String[] args) throws Exception {
        try (ServerSocket serveur = new ServerSocket(0)) {   // 0 : un port libre
            Thread t = new Thread(() -> servir(serveur));
            t.start();
            try (Socket s = new Socket("localhost", serveur.getLocalPort());
                 var out = new PrintWriter(s.getOutputStream(), true);
                 var in = new BufferedReader(new InputStreamReader(s.getInputStream()))) {
                out.println("salam");
                System.out.println(in.readLine());
                out.println("java");
                System.out.println(in.readLine());
            }
            t.join();
        }
        System.out.println("Connexion fermée");
    }
}
