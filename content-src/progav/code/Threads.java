import java.util.concurrent.atomic.AtomicInteger;

public class Threads {
    static int simple = 0;
    static int protege = 0;
    static final AtomicInteger atomique = new AtomicInteger();
    static synchronized void ajouter() { protege++; }

    public static void main(String[] args) throws InterruptedException {
        Runnable travail = () -> {
            for (int i = 0; i < 100_000; i++) {
                simple++;                       // lire, ajouter, écrire : 3 étapes, pas 1
                ajouter();                      // un seul thread à la fois
                atomique.incrementAndGet();
            }
        };
        Thread a = new Thread(travail), b = new Thread(travail);
        a.start(); b.start();                   // start(), pas run()
        a.join();  b.join();                    // attendre la fin des deux

        System.out.println("synchronized : " + protege);
        System.out.println("AtomicInteger : " + atomique.get());
        System.out.println("sans protection, au plus 200000 : " + (simple <= 200_000));
    }
}
