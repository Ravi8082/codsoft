# Number Game

Guess a number from 1 to 100 in five tries. The hint meter shows “Too close!” when you’re 1–3 away, “Close!” when you’re 4–10 away, and “Far away” otherwise. While you have tries left, it also tells you whether to guess higher or lower. Correct guesses earn more points when you use fewer tries, and your score carries across rounds until you reload the page.

## Play in a browser

Open `public/index.html` locally. Netlify serves the same page at `/` using the `public` directory configured in `netlify.toml`. No build command is needed.

## Run the original Java game

With a JDK installed, run these commands from the repository root:

```sh
javac -d out RandomNumber.java
java -cp out Task1.RandomNumber
```
