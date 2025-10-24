/******************************************************************************
Funksjoner og metoder oppgave

Les oppgaveteksten NØYE. Vis noen eksempler i koden din som tester
funksjonene og metodene dine. Bruk en variasjon av pilfunksjoner (arrow functions)
og funksjoner laget med nøkkelordet `function`.

Legg til kommentarer i koden din som kort forklarer hva den gjør.

******************************************************************************/

/******************************************************************************
1.

Lag følgende funksjon:

Funksjonen skal ta inn et tall som parameter og returnere
"Oddetall" hvis tallet er et oddetall og "Partall" hvis tallet er et partall.
(PS: Funksjonen skal bruke return, du skal ikke bruke console log inni
funksjonen)

******************************************************************************/

function sjekkTall(tall) {
  if (tall % 2 === 0) {
    return "Partall";
  } else {
    return "Oddetall";
  }
}

// Eksempler på bruk:
console.log(sjekkTall(4));  // "Partall"
console.log(sjekkTall(7));  // "Oddetall"
console.log(sjekkTall(0));  // "Partall"
console.log(sjekkTall(-3)); // "Oddetall"

/******************************************************************************
2.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter og returnere stringen
i STORE BOKSTAVER med et utropstegn på slutten.

Eksempel: "Dette er kult" skal returnere "DETTE ER KULT!"

******************************************************************************/

function storBokstaver(tekst) {
  return tekst.toUpperCase() + "!";
}

// Eksempler på bruk:
console.log(storBokstaver("Dette er kult"));  // "DETTE ER KULT!"
console.log(storBokstaver("hei"));            // "HEI!"
console.log(storBokstaver("javascript"));     // "JAVASCRIPT!"

/******************************************************************************
3.

Lag følgende funksjon:

Funksjonen skal ta inn 2 parametere:

 - Et navn (string)
 - En time på døgnet (nummer)

Funksjonen skal returnere:
"Ugyldig tid" hvis timeverdien er mindre enn 0.
"God natt (mottatt navn)" hvis timeverdien er mellom 0 og 5.
"God morgen (mottatt navn)" hvis timeverdien er mellom 6 og 11.
"God dag (mottatt navn)" hvis timeverdien er mellom 12 og 17.
"God kveld (mottatt navn)" hvis timeverdien er mellom 18 og 23.
"Ugyldig tid" hvis timeverdien er større enn 23.

Hvis ingen timeverdi mottas, skal funksjonen returnere en feilmelding.

******************************************************************************/

function hilsen(navn, time) {
  // Sjekk om time er undefined eller null
  if (time === undefined || time === null) {
    return "Feilmelding: Ingen timeverdi mottatt";
  }
  
  // Sjekk om tid er ugyldig
  if (time < 0 || time > 23) {
    return "Ugyldig tid";
  }
  
  // Sjekk hvilken del av døgnet det er
  if (time >= 0 && time <= 5) {
    return "God natt " + navn;
  } else if (time >= 6 && time <= 11) {
    return "God morgen " + navn;
  } else if (time >= 12 && time <= 17) {
    return "God dag " + navn;
  } else if (time >= 18 && time <= 23) {
    return "God kveld " + navn;
  }
}

// Eksempler på bruk:
console.log(hilsen("Per", 8));    // "God morgen Per"
console.log(hilsen("Kari", 14));  // "God dag Kari"
console.log(hilsen("Ole", 20));   // "God kveld Ole"
console.log(hilsen("Lisa", 3));   // "God natt Lisa"
console.log(hilsen("Erik", -1));  // "Ugyldig tid"
console.log(hilsen("Anna", 25));  // "Ugyldig tid"
console.log(hilsen("Tom"));       // "Feilmelding: Ingen timeverdi mottatt"

/******************************************************************************
4.

Lag følgende funksjon:

Funksjonen skal ta inn en array som parameter og returnere arrayen
med første og siste indeks fjernet.

Eksempel 1: ["Rød", "Grønn", "Blå", "Gul"] skal returnere ["Grønn", "Blå"].

Eksempel 2: ["En", "To", "Tre", "Fire", "Fem", "Seks"] skal returnere
["To", "Tre", "Fire", "Fem"].

******************************************************************************/

function fjernFørsteOgSiste(array) {
  return array.slice(1, -1);
}

// Eksempler på bruk:
console.log(fjernFørsteOgSiste(["Rød", "Grønn", "Blå", "Gul"]));  
// ["Grønn", "Blå"]

console.log(fjernFørsteOgSiste(["En", "To", "Tre", "Fire", "Fem", "Seks"]));  
// ["To", "Tre", "Fire", "Fem"]

console.log(fjernFørsteOgSiste([1, 2, 3, 4, 5]));  
// [2, 3, 4]

console.log(fjernFørsteOgSiste(["a", "b", "c"]));
// ["b"]

/******************************************************************************
5.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter.

Bruk stringmetoder på stringen for å gjøre følgende:
 - Erstatt ordet "vanskelig" med "gøy".
 - Fjern mellomrom fra starten og slutten av stringen.

Returner deretter den oppdaterte stringen.

Eksempel 1: "  Javascript er vanskelig   " skal returnere "Javascript er gøy".
Eksempel 2: " Det er vanskelig å bruke metoder " skal returnere "Det er gøy å bruke metoder".
Eksempel 3: "   vanskelig        " skal returnere "gøy".

******************************************************************************/

function oppdaterString(tekst) {
  return tekst.replaceAll("vanskelig", "gøy").trim();
}

// Eksempler på bruk:
console.log(oppdaterString("  Javascript er vanskelig   "));  
// "Javascript er gøy"

console.log(oppdaterString(" Det er vanskelig å bruke metoder "));  
// "Det er gøy å bruke metoder"

console.log(oppdaterString("   vanskelig        "));  
// "gøy"

console.log(oppdaterString("  Koding er vanskelig men morsomt  "));  
// "Koding er gøy men morsomt"

/******************************************************************************
6.

Fullfør følgende steg for å manipulere "items"-arrayet. Hvert steg skal
fullføres ved å bruke passende array-metoder.

*******************************************************************************/

// const items = ["Bok", "Penn", "Notatbok", "Viskelær", "Blyant", "Markør"];

/*******************************************************************************
Steg 1: Fjern det første elementet ("Bok") fra arrayen ved hjelp av riktig metode.

Steg 2: Finn og erstatt "Viskelær" med "Linjal" i arrayen.

Steg 3: Bruk splice-metoden til å fjerne både "Penn" og "Notatbok", og legg til "Markeringspenn" i deres plass.

Steg 4: Kombiner alle elementene i arrayen til en enkelt string ved å bruke " | " som separator.

Ekstra utfordring: Lag et nytt array som kun inkluderer elementer som inneholder bokstaven "e".

******************************************************************************/

const items = ["Bok", "Penn", "Notatbok", "Viskelær", "Blyant", "Markør"];

// Steg 1: Fjern det første elementet ("Bok") fra arrayen
items.shift();
console.log("Etter steg 1:", items);
// ["Penn", "Notatbok", "Viskelær", "Blyant", "Markør"]

// Steg 2: Finn og erstatt "Viskelær" med "Linjal"
const viskelaerIndeks = items.indexOf("Viskelær");
if (viskelaerIndeks !== -1) {
  items[viskelaerIndeks] = "Linjal";
}
console.log("Etter steg 2:", items);
// ["Penn", "Notatbok", "Linjal", "Blyant", "Markør"]

// Steg 3: Bruk splice til å fjerne "Penn" og "Notatbok", og legg til "Markeringspenn"
items.splice(0, 2, "Markeringspenn");
console.log("Etter steg 3:", items);
// ["Markeringspenn", "Linjal", "Blyant", "Markør"]

// Steg 4: Kombiner alle elementene til en enkelt string med " | " som separator
const resultat = items.join(" | ");
console.log("Etter steg 4:", resultat);
// "Markeringspenn | Linjal | Blyant | Markør"

// Ekstra utfordring: Lag et nytt array med elementer som inneholder bokstaven "e"
const medE = items.filter(item => item.toLowerCase().includes("e"));
console.log("Ekstra utfordring:", medE);
// ["Markeringspenn", "Linjal"]


/******************************************************************************
7.

EKSTRA UTFORDRING #1:

Dette er ikke obligatorisk, kun for de som vil ha en ekstra utfordring.

Lag følgende funksjon:

Funksjonen skal ta inn 2 parametere, en array og en string.

Sjekk om arrayen inneholder stringen. Hvis den gjør det, fjern elementet
fra arrayet og returner den oppdaterte arrayen.

Hvis arrayet ikke inneholder stringen, legg stringen til på slutten
av arrayet og returner det oppdaterte arrayet.

Eksempel 1: (["Rød", "Grønn"], "Blå") --> ["Rød", "Grønn", "Blå"]
Eksempel 2: (["Rød", "Grønn", "Blå"], "Grønn") --> ["Rød", "Blå"]
Eksempel 3: (["En", "To", "Tre"], "Fire") --> ["En", "To", "Tre", "Fire"]
Eksempel 4: (["En", "To", "Tre"], "To") --> ["En", "Tre"]

******************************************************************************/

function toggleElement(array, string) {
  const indeks = array.indexOf(string);
  
  if (indeks !== -1) {
    // Stringen finnes i arrayen - fjern den
    array.splice(indeks, 1);
  } else {
    // Stringen finnes ikke i arrayen - legg den til
    array.push(string);
  }
  
  return array;
}

// Eksempler på bruk:
console.log(toggleElement(["Rød", "Grønn"], "Blå"));  
// ["Rød", "Grønn", "Blå"]

console.log(toggleElement(["Rød", "Grønn", "Blå"], "Grønn"));  
// ["Rød", "Blå"]

console.log(toggleElement(["En", "To", "Tre"], "Fire"));  
// ["En", "To", "Tre", "Fire"]

console.log(toggleElement(["En", "To", "Tre"], "To"));  
// ["En", "Tre"]

console.log(toggleElement(["Apple", "Banana"], "Apple"));  
// ["Banana"]

console.log(toggleElement([], "First"));  
// ["First"]

/******************************************************************************
8.

EKSTRA UTFORDRING #2:

Dette er ikke obligatorisk, kun for de som vil ha en ekstra utfordring.

Lag følgende funksjon:

Funksjonen skal ta inn ett parameter.

Hvis parameteret er en string:
Returner stringen med "😎" lagt til i starten og slutten.

Hvis parameteret er et tall:
Doble verdien, konverter den til en string, og returner den med "😎" lagt til i
starten og slutten.

Hvis parameteret er en boolean:
Returner "😎Ja😎" hvis parameteret er true, eller "😎Slapp av😎" hvis parameteret er false.

Hvis parameteret er en annen datatype:
Returner "😎Kun primitive verdier😎".

******************************************************************************/

function leggTilEmoji(parameter) {
  if (typeof parameter === "string") {
    return "😎" + parameter + "😎";
  } else if (typeof parameter === "number") {
    const doblet = parameter * 2;
    return "😎" + doblet + "😎";
  } else if (typeof parameter === "boolean") {
    if (parameter === true) {
      return "😎Ja😎";
    } else {
      return "😎Slapp av😎";
    }
  } else {
    return "😎Kun primitive verdier😎";
  }
}

// Eksempler på bruk:
console.log(leggTilEmoji("Hei"));           // "😎Hei😎"
console.log(leggTilEmoji("Javascript"));    // "😎Javascript😎"
console.log(leggTilEmoji(5));               // "😎10😎"
console.log(leggTilEmoji(100));             // "😎200😎"
console.log(leggTilEmoji(true));            // "😎Ja😎"
console.log(leggTilEmoji(false));           // "😎Slapp av😎"
console.log(leggTilEmoji([1, 2, 3]));       // "😎Kun primitive verdier😎"
console.log(leggTilEmoji({navn: "Per"}));   // "😎Kun primitive verdier😎"
console.log(leggTilEmoji(null));            // "😎Kun primitive verdier😎"
console.log(leggTilEmoji(undefined));       // "😎Kun primitive verdier😎"


