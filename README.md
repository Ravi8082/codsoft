# Number Hunt

Guess a hidden number from 1 to 100 in five attempts. Each wrong guess is followed by a higher or lower hint. A correct guess earns one point for each attempt left, plus one.

## Browser version

Netlify serves the static game in `public/` at the site's home page. No Java runtime, build command, or backend is needed. For local play, run `python3 -m http.server 8000 --directory public` and open `http://localhost:8000`.

## Original Java version

With a JDK installed, run `javac -d out RandomNumber.java` and then `java -cp out Task1.RandomNumber` from the repository root.
