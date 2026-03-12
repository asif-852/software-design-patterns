/**
 * HighResolutionImage.java
 * The Real Subject — Represents a high-resolution image that is expensive
 * to load from disk. The loading is simulated in the constructor.
 * Part of the Proxy pattern demo (see README.md).
 */

public class HighResolutionImage implements Image {
    private String filename;

    /**
     * Construction triggers the expensive disk-loading operation.
     * @param filename The path/name of the image file to load.
     */
    public HighResolutionImage(String filename) {
        this.filename = filename;
        loadFromDisk();
    }

    /**
     * Simulates the expensive operation of reading a high-resolution
     * image file from disk into memory.
     */
    private void loadFromDisk() {
        System.out.println("  [RealSubject] Loading high-res image from disk: \"" + filename + "\"");
    }

    /**
     * Renders the already-loaded image.
     */
    @Override
    public void display() {
        System.out.println("  [RealSubject] Displaying high-res image: \"" + filename + "\"");
    }
}
