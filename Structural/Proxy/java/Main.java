/**
 * Main.java — Proxy Pattern Demo: Image Gallery with Lazy Loading
 * Entry point for the Java implementation.
 * See README.md for the full pattern discussion.
 *
 * Language-Specific Notes:
 * - Uses a Java interface (Image) for the Subject, enforcing the contract
 *   at compile time.
 * - The Proxy uses a null reference to represent the unloaded state;
 *   Java's type system ensures only Image-implementing objects are used.
 * - In production Java, consider thread safety — a synchronized block or
 *   double-checked locking may be needed if the proxy is shared across threads.
 * - No external dependencies are required.
 */

public class Main {
    public static void main(String[] args) {
        // --- Create an array of proxied images (no loading happens yet) ---
        System.out.println("=== Creating image proxies (no loading yet) ===\n");

        Image[] gallery = {
            new ImageProxy("sunset_4k.png"),
            new ImageProxy("mountain_panorama.png"),
            new ImageProxy("city_skyline_8k.png"),
        };

        System.out.println("Gallery created with 3 images. No disk I/O has occurred.\n");

        // --- First display: triggers lazy loading ---
        System.out.println("=== First display — triggers lazy loading ===\n");

        for (Image image : gallery) {
            image.display();
            System.out.println();
        }

        // --- Second display: uses cached images ---
        System.out.println("=== Second display — uses cached images (no reload) ===\n");

        for (Image image : gallery) {
            image.display();
            System.out.println();
        }
    }
}
