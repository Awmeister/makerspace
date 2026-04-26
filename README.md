# Makerspace Inspiration – hurtig MVP til GitHub Pages

Denne mappe indeholder en **hurtig, statisk MVP** til en inspirationsportal for lærere og undervisere.

## Hvad er med?

- `index.html` – forside
- `projekter.html` – filtrerbart projektbibliotek
- `makerspace.html` – kort guide til opbygning af makerspace
- `didaktik.html` – kort introduktion til makerdidaktik
- `data/projects.json` – indholdsdata til projektkort
- `css/styles.css` – styling
- `js/app.js` – filtrering og rendering af projekter

## Sådan lægger du den på GitHub Pages

### Mulighed 1 – direkte i et repository
1. Opret et nyt repository på GitHub.
2. Upload alle filer fra denne mappe til roden af repoet.
3. Gå til **Settings → Pages**.
4. Under **Build and deployment** vælger du:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` (eller `master`)
   - **Folder:** `/root`
5. Gem.
6. Efter kort tid får du en live-URL fra GitHub Pages.

### Mulighed 2 – som brugerside
Hvis du vil bruge din brugerside, så navngiv repoet:

`brugernavn.github.io`

og læg filerne i repoets rod.

## Tilpas indhold

### Tilføj nye projekter
Åbn `data/projects.json` og kopier et eksisterende objekt.

Felter i hvert projekt:
- `title`
- `grade`
- `subject`
- `technology`
- `materials`
- `duration`
- `category`
- `budget`
- `makerspace`
- `summary`
- `goals`
- `tags`

### Ændr design
- Farver og spacing ligger i `css/styles.css`
- Tekster og struktur ligger i HTML-filerne

## Vigtigt om indhold og licens
Denne MVP er lavet som en **parafraseret inspirationsportal** baseret på temaer, projekttyper og didaktiske spor fra *Meaningful Making*-bøgerne. Hvis du vil genbruge mere direkte indhold, billeder eller længere tekststykker, så dobbelttjek kreditering og licensvilkår.

## Næste oplagte versioner
- tilføj billeder eller ikoner
- del projekter op i flere kategorisider
- tilføj side for "Inklusion & equity"
- tilføj søgning på fritekst tværs over hele sitet
- tilføj eksport/download af projektskabeloner
