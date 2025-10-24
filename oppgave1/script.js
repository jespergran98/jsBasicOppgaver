/******************************************************************************
OPPGAVE 1

Din første oppgave er å koble denne JavaScript-filen til index.html-filen
ved å bruke en av metodene vi viste i første forelesning.

<-- Finn index.html-filen i filutforskeren og koble den til denne filen,
javascript.js
******************************************************************************/

// Løs denne oppgaven i index.html

/******************************************************************************
OPPGAVE 2

I forrige undervisning lærte vi hvordan man lager variabler som kan holde ulike
typer verdier. Lag noen variabler med følgende datatyper:
- String (tekst)
- Number (tall)
- Boolean (sann/usann)
- Array (liste)

Du kan velge hva innholdet i variablene skal være. Prøv å bruke både let og 
const når du definerer variablene.
******************************************************************************/

// String (tekst) - bruker const fordi verdien ikke skal endres
const navn = "Ola Nordmann";
let by = "Oslo";

// Number (tall)
const alder = 28;
let temperatur = 15.5;

// Boolean (sann/usann)
const erStudent = true;
let erLoggetInn = false;

// Array (liste)
const favorittFarger = ["blå", "grønn", "rød"];
let poengsum = [85, 92, 78, 95];

// Eksempel på bruk:
console.log(navn); // "Ola Nordmann"
console.log(favorittFarger[0]); // "blå"

// Med let kan vi endre verdien:
by = "Bergen";
temperatur = 18.3;

// Med const kan vi IKKE endre verdien:
// navn = "Kari"; // Dette vil gi feil!

// Men vi kan endre innholdet i en const array:
favorittFarger.push("gul"); // Dette fungerer!

/******************************************************************************
OPPGAVE 3

Prøv ut noen av operatorene vi så på i forrige forelesning:
- Matematiske operatorer: +, -, /, *
- Forkortede operatorer: ++, --, +=, -=

Skriv noen eksempler der du tester disse operatorene.
******************************************************************************/

// Matematiske operatorer
let tall1 = 10;
let tall2 = 5;

console.log(tall1 + tall2);  // 15
console.log(tall1 - tall2);  // 5
console.log(tall1 * tall2);  // 50
console.log(tall1 / tall2);  // 2

// Forkortede operatorer
let poeng = 100;

poeng++;  // poeng blir 101 (øker med 1)
console.log(poeng);

poeng--;  // poeng blir 100 (minker med 1)
console.log(poeng);

poeng += 20;  // poeng blir 120 (samme som poeng = poeng + 20)
console.log(poeng);

poeng -= 30;  // poeng blir 90 (samme som poeng = poeng - 30)
console.log(poeng);

// Et praktisk eksempel
let pris = 500;
pris += 50;   // Legger til 50 kr
console.log("Ny pris:", pris);  // 550

let antall = 10;
antall--;     // Fjerner 1 stk
console.log("Antall igjen:", antall);  // 9

/******************************************************************************
OPPGAVE 4

Skriv en IF/ELSE-betingelse som sjekker følgende:
1. At userName ikke er tom ("").
2. At userAge er 18 eller eldre.
3. At userIsBlocked er false.

(TIPS: Bruk && (logisk OG) for å sjekke alle tre betingelsene i én IF-setning.)

- Hvis alle disse betingelsene er oppfylt, skal du sette variabelen
userIsLoggedIn til true og goToPage til "/home". Deretter skriver du ut en 
velkomstmelding med console.log.

- Hvis noen av betingelsene IKKE er oppfylt, skal du skrive ut en feilmelding
med console.log.

Prøv å endre verdiene på variablene for å sikre at IF/ELSE-setningen din 
håndterer alle tilfeller korrekt.
******************************************************************************/

let userName = "Ola";
let userAge = 18;
let userIsLoggedIn = false;
let userIsBlocked = false;
let goToPage = "";

// Sjekker alle tre betingelsene med && (logisk OG)
if (userName !== "" && userAge >= 18 && userIsBlocked === false) {
  userIsLoggedIn = true;
  goToPage = "/home";
  console.log("Velkommen, " + userName + "! Du er nå logget inn.");
} else {
  console.log("Feil: Du kan ikke logge inn. Sjekk brukernavn, alder eller om du er blokkert.");
}

console.log("Logget inn:", userIsLoggedIn);
console.log("Går til side:", goToPage);

/******************************************************************************
OPPGAVE 5

Lag en variabel kalt userTitle og sett innholdet til å være:
- "Mr." hvis userMale er true, eller
- "Mrs." hvis userMale er false.

Bruk en ternary conditional for dette:

const variabel = betingelse ? "hvis sann" : "hvis usann";

Prøv å endre userMale til både true og false og bruk console.log for å sjekke
at betingelsen din fungerer som den skal.
******************************************************************************/

// Test 1: Mann
let userMale = true;
const userTitle = userMale ? "Mr." : "Mrs.";
console.log(userTitle);  // "Mr."