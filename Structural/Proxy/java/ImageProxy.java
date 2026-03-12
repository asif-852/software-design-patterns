/**
 * ImageProxy.java
 * The Proxy — Acts as a stand-in for HighResolutionImage. Defers the
 * expensive image loading until display() is actually called, then caches
 * the real image for subsequent calls.
 * Part of the Proxy pattern demo (see README.md).
 */

public class ImageProxy implements Image {
    private String filename;

    // The Proxy holds a reference to the Real Subject (initially null)
    private HighResolutionImage realImage;

    /**
     * @param filename The path/name of the image file.
     * No loading happens here — the real image is created lazily.
     */
    public ImageProxy(String filename) {
        this.filename = filename;
        this.realImage = null;
    }

    /**
     * On first call, creates the real HighResolutionImage (triggering
     * the expensive load). On subsequent calls, reuses the cached instance.
     */
    @Override
    public void display() {
        if (realImage == null) {
            System.out.println("  [Proxy] First access — creating real image for \"" + filename + "\"");
            realImage = new HighResolutionImage(filename);
        } else {
            System.out.println("  [Proxy] Using cached image for \"" + filename + "\"");
        }

        // Delegate to the Real Subject
        realImage.display();
    }
}
