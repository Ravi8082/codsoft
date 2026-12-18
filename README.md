# Number Game

Guess a number from 1 to 100 in five tries. Each incorrect guess gives a higher or lower hint. Correct guesses earn more points when you use fewer tries, and your score carries across rounds until you reload the page.

## Play in a browser

Open `public/index.html` locally. Netlify serves the same page at `/` using the `public` directory configured in `netlify.toml`. No build command is needed.

## Run the original Java game

With a JDK installed, run these commands from the repository root:

```sh
javac -d out RandomNumber.java
java -cp out Task1.RandomNumber
```
