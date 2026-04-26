# Makerspace Inspiration

En professionelt formateret, statisk GitHub Pages-prototype til en dansk inspirationsportal for lærere og undervisere, bygget på baggrund af tre *Meaningful Making*-bind.

## Hvad denne version indeholder

- **Professionelt, responsivt design** med tydelig navigation, hero-sektion, statistik og forbedret typografi
- **Filtrerbart bibliotek** med **403 poster** på tværs af alle tre bind
- **Makerspace-side** med hurtig opstartsguide
- **Didaktik-side** med konstruktionisme, prompts, feedback og vurderingsramme
- **Kilder-side** med kreditering og repo-noter
- **Favicon, 404-side, .nojekyll og NOTICE.md** så projektet er mere “repo-klar” fra start

## Struktur

```text
.
├── index.html
├── projekter.html
├── makerspace.html
├── didaktik.html
├── kilder.html
├── 404.html
├── .nojekyll
├── .gitignore
├── NOTICE.md
├── assets/
│   ├── favicon.svg
│   └── logo.svg
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── data/
    └── library.json
```

## Publicering på GitHub Pages

1. Opret et nyt repository på GitHub.
2. Upload alle filer i denne mappe til repoets rod.
3. Gå til **Settings → Pages**.
4. Under **Build and deployment** vælger du:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`
   - **Folder:** `/root`
5. Gem. GitHub genererer derefter den offentlige URL.

> Hvis du vil bruge en brugerside, kan repoet navngives `brugernavn.github.io`.

## Indholdsmodel

Alt indhold til biblioteket ligger i `data/library.json`.

Hver post har felter som:
- `title`
- `volume`
- `section`
- `type`
- `theme`
- `grade`
- `technology`
- `subjects`
- `summary`
- `source`

Det gør det let at:
- udvide biblioteket med flere poster
- tilføje lokale noter eller materialelister
- eksportere eller migrere indholdet til et senere CMS

## Bemærkning om kildebrug og licens

Dette site er opbygget som en **parafraseret katalog- og navigationsflade** ud fra de tre vedhæftede bøger. Mange poster er struktureret ud fra indholdsfortegnelser, projekttitler, snapshots og cases. Hvis du senere vil genbruge længere tekststykker, billeder eller mere direkte gengivelse af originaltekster, bør du:

1. dobbelttjekke den konkrete licens,
2. kreditere tydeligt,
3. vurdere om din brug er i overensstemmelse med vilkårene.

Læs også `NOTICE.md`.

## Gode næste trin

- Udbyg hver post med kort didaktisk note, materialer og tidsforbrug
- Tilføj egne billeder eller ikoner
- Opret undersider for fx **Inklusion**, **Assessment** eller **Digital fabrikation**
- Tilføj eksportfunktion eller printvenlige visninger
- Overvej senere migration til fx Astro, Eleventy eller Next.js, hvis du får brug for mere avanceret indholdsstyring
