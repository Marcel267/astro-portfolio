# Fix: kaputtes CSS auf GitHub Pages (Wechsel auf github.io-Domain)

**Datum:** 2026-06-19

## Problem

Die Live-Seite hatte kaputtes CSS (und tote Bilder/Navigation). Die alte
Custom-Domain `mmotano.de` existiert nicht mehr, daher wurde auf die
GitHub-eigene Domain umgestellt.

Ursache: `astro.config.mjs` zeigte noch auf `mmotano.de` mit `base: '/'`.
Das Repo `Marcel267/astro-portfolio` ist eine **Projekt-Page** und wird unter
dem Unterpfad `https://marcel267.github.io/astro-portfolio/` ausgeliefert.
Mit `base: '/'` zeigten alle generierten Pfade auf die Wurzel
(`/_astro/*.css`, `/me.png`, …) → unter dem Unterpfad 404 → kein CSS, keine
Bilder, kaputte Navigation.

## Änderungen

1. **`astro.config.mjs`**
   - `site: 'https://marcel267.github.io'`
   - `base: '/astro-portfolio'`
2. **`CNAME` gelöscht** – Custom-Domain `mmotano.de` entfernt.
3. **Neuer Helper `src/lib/url.ts`** mit `withBase()` – prefixt root-relative
   Pfade base-sicher (verträgt sich mit/ohne trailing slash).
4. Alle hartkodierten `/`-Pfade auf `withBase(...)` umgestellt:
   - Favicon – `src/components/BaseHead.astro`
   - Navigation Home/Projekte/Lebenslauf – `src/components/SideBarMenu.astro`
   - Profilbild `/me.png` – `src/components/SideBar.astro`
   - Projekt-/Carousel-Bilder – `MoroseumCard`, `NextTodoCard`, `FriendCard`,
     `SymfonyCard`

Verifiziert per `npm run build`: CSS, JS, Favicon, alle Bilder und Nav-Links
liegen im generierten HTML korrekt unter `/astro-portfolio/`.

## Noch manuell nötig (außerhalb des Repos)

Auf GitHub unter **Settings → Pages**:
- **Custom domain** `mmotano.de` entfernen (sonst nutzt Pages weiter die tote
  Domain).
- Source muss auf **„GitHub Actions"** stehen (siehe `.github/workflows/deploy.yml`).

Danach deployt jeder Push auf `main` automatisch.

## Hinweis für späteren Domain-Wechsel

Falls wieder eine Custom-Domain (Root-Domain) genutzt wird:
- `base` zurück auf `/` setzen, `site` auf die Domain,
- `CNAME` mit der Domain wieder anlegen,
- `withBase()` funktioniert dann weiterhin (no-op bei `base: '/'`).
