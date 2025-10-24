

/******************************************************************************
Demo funksjoner for Javascript Basic Oppgave 2: Funksjoner & Metoder
Brukes kun for å demonstrere funksjonaliteten i en enkel webside.
******************************************************************************/

function sjekkTallDemo() {
    const tall = Number(document.getElementById('tallInput').value);
    const resultat = sjekkTall(tall);
    document.getElementById('tallResultat').textContent = `Resultat: ${resultat}`;
}

function storBokstaverDemo() {
    const tekst = document.getElementById('tekstInput').value;
    const resultat = storBokstaver(tekst);
    document.getElementById('tekstResultat').textContent = `Resultat: ${resultat}`;
}

function hilsenDemo() {
    const navn = document.getElementById('navnInput').value;
    const time = document.getElementById('timeInput').value;
    const resultat = hilsen(navn, time === '' ? undefined : Number(time));
    document.getElementById('hilsenResultat').textContent = `Resultat: ${resultat}`;
}

function fjernFørsteOgSisteDemo() {
    const input = document.getElementById('arrayInput').value;
    const array = input.split(',').map(item => item.trim());
    const resultat = fjernFørsteOgSiste(array);
    document.getElementById('arrayResultat').textContent = `Original: [${array.join(', ')}]\nResultat: [${resultat.join(', ')}]`;
}

function oppdaterStringDemo() {
    const tekst = document.getElementById('oppdaterInput').value;
    const resultat = oppdaterString(tekst);
    document.getElementById('oppdaterResultat').textContent = `Resultat: ${resultat}`;
}

function arrayManipuleringDemo() {
    const items = ["Bok", "Penn", "Notatbok", "Viskelær", "Blyant", "Markør"];
    let output = `Original array:\n[${items.join(', ')}]\n\n`;
    
    // Steg 1
    output += `STEG 1: Fjern første element ("Bok") med shift()\n`;
    items.shift();
    output += `Resultat: [${items.join(', ')}]\n\n`;
    
    // Steg 2
    output += `STEG 2: Finn og erstatt "Viskelær" med "Linjal"\n`;
    const indeks = items.indexOf("Viskelær");
    if (indeks !== -1) items[indeks] = "Linjal";
    output += `Resultat: [${items.join(', ')}]\n\n`;
    
    // Steg 3
    output += `STEG 3: Bruk splice(0, 2, "Markeringspenn")\n`;
    output += `(Fjerner "Penn" og "Notatbok", legger til "Markeringspenn")\n`;
    items.splice(0, 2, "Markeringspenn");
    output += `Resultat: [${items.join(', ')}]\n\n`;
    
    // Steg 4
    output += `STEG 4: Kombiner alle elementer med join(" | ")\n`;
    const resultat = items.join(" | ");
    output += `Resultat: ${resultat}\n\n`;
    
    // Ekstra
    output += `EKSTRA: Filter elementer som inneholder 'e'\n`;
    const medE = items.filter(item => item.toLowerCase().includes("e"));
    output += `Resultat: [${medE.join(', ')}]`;
    
    document.getElementById('manipuleringResultat').textContent = output;
}

function toggleElementDemo() {
    const arrayInput = document.getElementById('toggleArrayInput').value;
    const stringInput = document.getElementById('toggleStringInput').value;
    const array = arrayInput.split(',').map(item => item.trim());
    const resultat = toggleElement(array, stringInput);
    document.getElementById('toggleResultat').textContent = `Resultat: [${resultat.join(', ')}]`;
}

function toggleInputType() {
    const type = document.getElementById('typeSelect').value;
    const input = document.getElementById('emojiInput');
    
    if (type === 'number') {
        input.type = 'number';
        input.placeholder = 'Skriv inn et tall';
    } else {
        input.type = 'text';
        input.placeholder = type === 'boolean' ? 'true eller false' : 
                           type === 'other' ? '[1,2,3] eller {navn: "Per"}' : 
                           'Skriv inn tekst';
    }
}

function leggTilEmojiDemo() {
    const type = document.getElementById('typeSelect').value;
    let input = document.getElementById('emojiInput').value;
    let parameter;
    
    if (type === 'number') {
        parameter = Number(input);
    } else if (type === 'boolean') {
        parameter = input.toLowerCase() === 'true';
    } else if (type === 'other') {
        try {
            parameter = JSON.parse(input);
        } catch {
            parameter = [1, 2, 3];
        }
    } else {
        parameter = input;
    }
    
    const resultat = leggTilEmoji(parameter);
    document.getElementById('emojiResultat').textContent = `Resultat: ${resultat}`;
}

function leggTilEmojiDemo() {
    const type = document.getElementById('typeSelect').value;
    let input = document.getElementById('emojiInput').value;
    let parameter;
    
    if (type === 'number') {
        parameter = Number(input);
    } else if (type === 'boolean') {
        parameter = input.toLowerCase() === 'true';
    } else if (type === 'other') {
        try {
            parameter = JSON.parse(input);
        } catch {
            parameter = [1, 2, 3];
        }
    } else {
        parameter = input;
    }
    
    const resultat = leggTilEmoji(parameter);
    document.getElementById('emojiResultat').textContent = `Resultat: ${resultat}`;
}

// Legg til Enter-funksjonalitet når siden er lastet, så man slipper å tykke på knapper.
document.addEventListener('DOMContentLoaded', function() {
    // Funksjon 1: Sjekk Tall
    document.getElementById('tallInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') sjekkTallDemo();
    });
    
    // Funksjon 2: Store Bokstaver
    document.getElementById('tekstInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') storBokstaverDemo();
    });
    
    // Funksjon 3: Hilsen (begge inputs)
    document.getElementById('navnInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') hilsenDemo();
    });
    document.getElementById('timeInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') hilsenDemo();
    });
    
    // Funksjon 4: Fjern Første og Siste
    document.getElementById('arrayInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') fjernFørsteOgSisteDemo();
    });
    
    // Funksjon 5: Oppdater String
    document.getElementById('oppdaterInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') oppdaterStringDemo();
    });
    
    // Funksjon 7: Toggle Element (begge inputs)
    document.getElementById('toggleArrayInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') toggleElementDemo();
    });
    document.getElementById('toggleStringInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') toggleElementDemo();
    });
    
    // Funksjon 8: Legg til Emoji
    document.getElementById('emojiInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') leggTilEmojiDemo();
    });
});