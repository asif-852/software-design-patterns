/**
 * Main.java — Builder Pattern Demo (Java)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Builder pattern.
 *
 * ▸ JAVA-SPECIFIC NOTES
 *   - Java's lack of default/named parameters makes the Builder pattern
 *     especially valuable — without it, you'd need many constructor
 *     overloads or a single constructor with 6+ parameters.
 *   - The Product uses `private final` fields and
 *     `Collections.unmodifiableMap()` for true runtime immutability.
 *   - This example uses a standalone Builder class. An alternative Java
 *     idiom is a static inner class: `HttpRequest.Builder`, which is
 *     the approach used by Java 11's `java.net.http.HttpRequest`.
 *   - In modern Java (16+), Records can replace simple value objects,
 *     but they lack the step-by-step construction and validation that
 *     a Builder provides.
 *
 * Run: javac *.java && java Main
 */

public class Main {
    public static void main(String[] args) {

        // ── 1. Build a request manually using the fluent Builder API ──
        System.out.println("=== 1. Manual Builder Usage ===\n");

        HttpRequest request1 = new HttpRequestBuilder()
            .setUrl("https://api.example.com/users")
            .setMethod("POST")
            .addHeader("Content-Type", "application/json")
            .addHeader("X-Request-ID", "abc-123")
            .setBody("{\"name\":\"Alice\",\"role\":\"admin\"}")
            .setTimeout(5000)
            .setAuth("Bearer eyJhbGciOiJIUzI1NiIs...")
            .build();

        System.out.println(request1);

        // ── 2. Build a minimal GET request (most fields use defaults) ──
        System.out.println("\n=== 2. Minimal GET Request ===\n");

        HttpRequest request2 = new HttpRequestBuilder()
            .setUrl("https://api.example.com/health")
            .build();

        System.out.println(request2);

        // ── 3. Use the Director for pre-configured request recipes ──
        System.out.println("\n=== 3. Director — JSON API GET ===\n");

        RequestDirector director = new RequestDirector();

        HttpRequest jsonGet = director.buildJsonApiGet("https://api.example.com/products");
        System.out.println(jsonGet);

        System.out.println("\n=== 4. Director — Form POST ===\n");

        HttpRequest formPost = director.buildFormPost(
            "https://api.example.com/login",
            "username=alice&password=secret"
        );
        System.out.println(formPost);

        System.out.println("\n=== 5. Director — Authenticated GET ===\n");

        HttpRequest authGet = director.buildAuthenticatedGet(
            "https://api.example.com/profile",
            "eyJhbGciOiJIUzI1NiIs..."
        );
        System.out.println(authGet);

        // ── 4. Demonstrate immutability of the Product ──
        System.out.println("\n=== 6. Immutability Check ===\n");
        try {
            request1.getHeaders().put("Hacked", "true");
            System.out.println("Mutation succeeded (unexpected!)");
        } catch (UnsupportedOperationException e) {
            System.out.println(
                "Cannot modify HttpRequest after build() — immutability enforced ✓");
        }
    }
}
