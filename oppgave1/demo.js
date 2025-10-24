/******************************************************************************
Demo funksjoner for Javascript Basic Oppgave 1: Variables & Conditionals
Brukes kun for å demonstrere funksjonaliteten i en enkel webside.
******************************************************************************/

// Oppgave 2: Vis variabler
function visVariablerDemo() {
    // String variabler
    const navn = "Ola Nordmann";
    let by = "Oslo";
    
    // Number variabler
    const alder = 28;
    let temperatur = 15.5;
    
    // Boolean variabler
    const erStudent = true;
    let erLoggetInn = false;
    
    // Array variabler
    const favorittFarger = ["blå", "grønn", "rød"];
    let poengsum = [85, 92, 78, 95];
    
    let output = "=== DEMONSTRASJON AV VARIABLER ===\n\n";
    
    output += "STRING:\n";
    output += `   const navn = "${navn}"\n`;
    output += `   let by = "${by}"\n\n`;
    
    output += "NUMBER:\n";
    output += `   const alder = ${alder}\n`;
    output += `   let temperatur = ${temperatur}\n\n`;
    
    output += "BOOLEAN:\n";
    output += `   const erStudent = ${erStudent}\n`;
    output += `   let erLoggetInn = ${erLoggetInn}\n\n`;
    
    output += "ARRAY:\n";
    output += `   const favorittFarger = [${favorittFarger.map(f => `"${f}"`).join(', ')}]\n`;
    output += `   let poengsum = [${poengsum.join(', ')}]\n\n`;
    
    output += "--- ENDRING AV VARIABLER ---\n\n";
    
    // Vis endring av let variabel
    by = "Bergen";
    output += `✓ let by = "${by}" (endret fra "Oslo")\n`;
    
    temperatur = 18.3;
    output += `✓ let temperatur = ${temperatur} (endret fra 15.5)\n\n`;
    
    // Vis at const ikke kan endres
    output += "✗ const navn kan IKKE endres!\n";
    output += "  (navn = 'Kari' vil gi feil)\n\n";
    
    // Vis endring av array innhold
    favorittFarger.push("gul");
    output += `✓ const array kan endre innhold:\n`;
    output += `  favorittFarger.push("gul")\n`;
    output += `  Resultat: [${favorittFarger.map(f => `"${f}"`).join(', ')}]`;
    
    document.getElementById('variablerResultat').textContent = output;
}

// Oppgave 3: Operatorer demo
function operatorerDemo() {
    let tall1 = Number(document.getElementById('tall1Input').value);
    let tall2 = Number(document.getElementById('tall2Input').value);
    
    let output = "=== MATEMATISKE OPERATORER ===\n\n";
    output += `tall1 = ${tall1}\n`;
    output += `tall2 = ${tall2}\n\n`;
    
    output += `${tall1} + ${tall2} = ${tall1 + tall2}  (addisjon)\n`;
    output += `${tall1} - ${tall2} = ${tall1 - tall2}  (subtraksjon)\n`;
    output += `${tall1} * ${tall2} = ${tall1 * tall2}  (multiplikasjon)\n`;
    output += `${tall1} / ${tall2} = ${tall1 / tall2}  (divisjon)\n\n`;
    
    // Forkortede operatorer
    output += "=== FORKORTEDE OPERATORER ===\n\n";
    
    let poeng = 100;
    output += `Start: poeng = ${poeng}\n\n`;
    
    poeng++;
    output += `poeng++  →  poeng = ${poeng}  (øker med 1)\n`;
    
    poeng--;
    output += `poeng--  →  poeng = ${poeng}  (minker med 1)\n\n`;
    
    poeng += 20;
    output += `poeng += 20  →  poeng = ${poeng}  (samme som poeng = poeng + 20)\n`;
    
    poeng -= 30;
    output += `poeng -= 30  →  poeng = ${poeng}  (samme som poeng = poeng - 30)`;
    
    document.getElementById('operatorerResultat').textContent = output;
}

// Oppgave 4: IF/ELSE Login demo
function loginDemo() {
    const userName = document.getElementById('userNameInput').value;
    const userAge = Number(document.getElementById('userAgeInput').value);
    const userIsBlocked = document.getElementById('userBlockedInput').checked;
    
    let userIsLoggedIn = false;
    let goToPage = "";
    
    let output = "=== LOGIN VALIDERING ===\n\n";
    output += "Brukerinput:\n";
    output += `  userName: "${userName}"\n`;
    output += `  userAge: ${userAge}\n`;
    output += `  userIsBlocked: ${userIsBlocked}\n\n`;
    
    output += "Betingelser som sjekkes:\n";
    output += `  1. userName !== "" → ${userName !== ""} ${userName !== "" ? '✓' : '✗'}\n`;
    output += `  2. userAge >= 18 → ${userAge >= 18} ${userAge >= 18 ? '✓' : '✗'}\n`;
    output += `  3. userIsBlocked === false → ${userIsBlocked === false} ${userIsBlocked === false ? '✓' : '✗'}\n\n`;
    
    // IF/ELSE logikk
    if (userName !== "" && userAge >= 18 && userIsBlocked === false) {
        userIsLoggedIn = true;
        goToPage = "/home";
        output += "RESULTAT: ✓ INNLOGGING GODKJENT\n\n";
        output += `Velkommen, ${userName}! Du er nå logget inn.\n\n`;
    } else {
        output += "RESULTAT: ✗ INNLOGGING NEKTET\n\n";
        output += "Årsaker:\n";
        if (userName === "") output += "  • Brukernavn mangler\n";
        if (userAge < 18) output += "  • Du må være 18 år eller eldre\n";
        if (userIsBlocked) output += "  • Kontoen er blokkert\n";
        output += "\n";
    }
    
    output += `userIsLoggedIn: ${userIsLoggedIn}\n`;
    output += `goToPage: "${goToPage}"`;
    
    document.getElementById('loginResultat').textContent = output;
}

// Oppgave 5: Ternary conditional demo
function ternaryDemo() {
    const userMale = document.getElementById('userMaleInput').checked;
    const userTitle = userMale ? "Mr." : "Mrs.";
    
    let output = "=== TERNARY CONDITIONAL ===\n\n";
    output += `userMale = ${userMale}\n\n`;
    output += `Kode:\n`;
    output += `  const userTitle = userMale ? "Mr." : "Mrs.";\n\n`;
    output += `Forklaring:\n`;
    output += `  Hvis userMale er true → bruk "Mr."\n`;
    output += `  Hvis userMale er false → bruk "Mrs."\n\n`;
    output += `RESULTAT:\n`;
    output += `  userTitle = "${userTitle}" ${userMale ? '(Mann valgt)' : '(Kvinne valgt)'}`;
    
    document.getElementById('ternaryResultat').textContent = output;
}

// Legg til Enter-funksjonalitet
document.addEventListener('DOMContentLoaded', function() {
    // Oppgave 3: Operatorer
    document.getElementById('tall1Input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') operatorerDemo();
    });
    document.getElementById('tall2Input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') operatorerDemo();
    });
    
    // Oppgave 4: Login
    document.getElementById('userNameInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') loginDemo();
    });
    document.getElementById('userAgeInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') loginDemo();
    });
});