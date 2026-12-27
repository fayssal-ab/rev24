import java.util.*;
import java.util.concurrent.*;

public class Pool {
    static int telecharger(int n) throws InterruptedException {
        Thread.sleep(200);                      // simule une attente réseau
        return n * 10;
    }

    public static void main(String[] args) throws Exception {
        long debut = System.nanoTime();
        try (ExecutorService pool = Executors.newFixedThreadPool(4)) {
            List<Future<Integer>> resultats = new ArrayList<>();
            for (int i = 1; i <= 4; i++) {
                int n = i;
                resultats.add(pool.submit(() -> telecharger(n)));
            }
            int total = 0;
            for (Future<Integer> f : resultats) total += f.get();     // attend le résultat
            System.out.println("Total : " + total);
        }
        long ms = (System.nanoTime() - debut) / 1_000_000;
        System.out.println("4 x 200 ms en moins de 600 ms : " + (ms < 600));

        int prix = CompletableFuture.supplyAsync(() -> 100)
            .thenCombine(CompletableFuture.supplyAsync(() -> 20), Integer::sum)
            .thenApply(x -> x * 2)
            .get();
        System.out.println("Prix : " + prix);

        try (var virtuels = Executors.newVirtualThreadPerTaskExecutor()) {     // Java 21
            for (int i = 0; i < 10_000; i++) virtuels.submit(() -> { Thread.sleep(100); return 0; });
        }
        System.out.println("10000 threads virtuels terminés");
    }
}
