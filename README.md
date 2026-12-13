# Studieapp 3EMT

Oefenapp voor leerlingen van het 3de jaar Elektromechanica (dubbele finaliteit).
Leerlingen openen gewoon de link; er zijn geen accounts en voortgang blijft op hun eigen laptop.

## Inhoud aanpassen
- Alle vragen en flashcards staan in de map `content/`, één bestand per cursus.
- Bovenaan elk bestand staat uitgelegd hoe je een vraag toevoegt (meerkeuze, invul, volgorde, koppel).
- Afbeeldingen staan in `img/`.
- Schema-oefeningen (draden trekken) staan in `content/schema-oefeningen.js`.
- Een nieuwe cursus: maak een nieuw bestand in `content/` en voeg een regel `<script src="content/....js"></script>` toe in `index.html`.

## Lokaal bekijken
Open `index.html` in een browser.

## Eén bestand maken
`python3 tools/build.py` (vanuit deze map) maakt `dist/index.html` met alles erin (afbeeldingen ook).
