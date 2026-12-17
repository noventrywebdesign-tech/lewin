# Casa Villani — Premium-Website (Präsentationsentwurf)

Einzeldatei-Pitch-Website für Casa Villani (Mendener Straße 22, 59755 Arnsberg-Neheim), erstellt nach dem gleichen Prinzip wie die übrigen Projekte in diesem Ordner: ein in sich geschlossenes HTML-File, keine Build-Tools, keine Frameworks.

## Lokal starten

Kein Build-Schritt nötig. Einfach im Ordner `.agents/Projekte/` einen lokalen Server starten (direktes Öffnen per `file://` funktioniert grundsätzlich auch, aber ein Server vermeidet Lazy-Loading-/CORS-Eigenheiten des Browsers):

```bash
cd .agents/Projekte
python3 -m http.server 8080
```

Danach im Browser öffnen: **http://localhost:8080/CasaVillani.html**

## Was umgesetzt wurde

- Editorial Split-Hero (Text links, echtes Restaurantfoto rechts) statt Standard-Vollbild-Overlay
- „Unsere Küche" — asymmetrisches Kategorien-Raster (Antipasti, Pizza, Pasta, Fleisch & Fisch, Dolci)
- „Ausgewählte Spezialitäten" — typografische Gerichteliste mit Großbild, 6 Gerichte aus der echten Restaurantkarte
- „Unsere Geschichte" — Angelo Villani, ca. 30 Jahre Pizzabäcker-Leidenschaft, historisches Strohdorf
- „Das Ambiente" — sechsteilige Bildcollage aus echten Innenraumfotos
- „Der Biergarten" — eigener Farbbereich (Messing/Brass), 3 echte Biergarten-Fotos
- „Wein & Olivenöl" — Hausweine (Fiano, Greco, Aglianico) und Olivenöl aus Salerno
- „Speisekarten" — drei Zugänge: Restaurantkarte, Lieferkarte, Mittagstisch
- Vertrauens-Leiste (familiengeführt, ~30 Jahre, Neheim …) ohne erfundene Bewertungen
- Kontakt & Anfahrt mit Telefon-, Maps- und Reservierungslink
- Footer mit echten Links zu Impressum/Datenschutz der bestehenden Seite
- Mobile: eigenes Hero-Layout, Fullscreen-Menü, dezente Sticky-CTA-Leiste unten
- Dezente Scroll-Reveal-Animationen (IntersectionObserver), `prefers-reduced-motion` wird respektiert
- JSON-LD (Schema.org Restaurant) mit ausschließlich bestätigten Angaben

## Bildquellen

**Echte Casa-Villani-Fotos** (lokal unter `assets/casa-villani/`, extrahiert aus dem virtuellen Rundgang und der Bildergalerie der bestehenden Website casa-villani.de): Hero-Bild, Theke/Mosaikboden, Fassade, sechs Innenraum-Aufnahmen, drei Biergarten-Aufnahmen, Weinflasche in der Holztruhe. Diese Bilder zeigen den tatsächlichen Betrieb.

**Illustrative Stock-Fotografie** (unter `assets/casa-villani/stock/`, von Unsplash, kostenlose Lizenz, einzeln geprüft — keine fremden Marken/Logos sichtbar): Pizza, Pasta, Bruschetta, Lachs, Tiramisù, Olivenöl, Weinglas. Diese Bilder zeigen **nicht** tatsächliche Gerichte von Casa Villani, sondern dienen als hochwertige, thematisch passende Platzhalter und sollten vor einer echten Veröffentlichung durch eigene Food-Fotografie ersetzt werden.

## Vor einer echten Veröffentlichung zu prüfen

1. **Öffnungszeiten widersprüchlich:** Die Seite `/oeffnungszeiten/` nennt Di–Sa 11:30–14:00 & 17:30–22:00, So 17:00–22:00. Das am Eingang fotografierte Hinweisschild zeigt jedoch Di–So 12:00–14:00 & 17:00–22:30. Diese Website verwendet die Angabe der Website-Unterseite — bitte vor Veröffentlichung mit dem Restaurant verifizieren.
2. **Mittagstisch-Preis:** 10,50 € laut aktuell online verfügbarem PDF (`casavillani-mittagstisch.pdf`) — ein älteres Werbebanner auf der bestehenden Seite nennt noch 12,50 €. Die Website hier verwendet den aktuelleren PDF-Preis; bitte vor Launch gegenprüfen.
3. **Lieferservice-Status:** `casavillani-liefert.de` leitet auf einen Liefersoft-Shop weiter, der beim Abruf „Wir haben gerade eine Pause!" anzeigte. Vor Veröffentlichung klären, ob Online-Bestellung aktuell läuft oder ob ausschließlich telefonisch bestellt werden soll.
4. **Parkhaus Möhnepforte:** Die in der Aufgabenstellung genannte Erstattung von einer Stunde Parkzeit für Restaurantgäste konnte durch Recherche nicht bestätigt werden. Die Website erwähnt das Parkhaus nur als Parkmöglichkeit in der Nähe, ohne eine Erstattung zu versprechen — bitte vor Veröffentlichung mit dem Restaurant klären und ggf. ergänzen.
5. **Online-Reservierung:** Im Quelltext der bestehenden Website findet sich ein Link zu einem Vectron-Reservierungsportal. Da nicht sicher verifiziert werden konnte, ob dieses aktuell aktiv und mit dem Restaurant verknüpft ist, verwendet dieser Entwurf ausschließlich die telefonische Reservierung (so wie es die Kontaktseite der bestehenden Website explizit angibt).
6. **Bildrechte Stock-Fotos:** Alle verwendeten Unsplash-Bilder sind einzeln auf die kostenlose Standardlizenz geprüft worden (keine „Unsplash+"-Bilder). Für eine dauerhafte Veröffentlichung dennoch die aktuellen Lizenzbedingungen erneut prüfen.
7. **Impressum/Datenschutz:** Es wurden bewusst keine eigenen Rechtstexte verfasst, sondern direkt auf die bestehenden, aktuellen Seiten von casa-villani.de verlinkt.
8. **Google-Maps-Link:** Verlinkt aktuell auf eine Textsuche (`maps.google.com/?q=...`), keine eingebettete Karte mit API-Key — damit entsteht keine Abhängigkeit von Drittanbieter-Tracking ohne Zustimmung.

## Qualitätssicherung

Die Seite wurde mit Playwright (Chromium, headless) geprüft:
- Desktop (1440px) und Mobile (320/375/430px), keine Konsolenfehler
- Mobile-Menü per Klick getestet (kein Viewport-Overflow bei 320px)
- Ein echter Bug beim Laden gefunden und behoben: Der „Tisch reservieren"-Button im mobilen Vollbildmenü lief bei schmalen Displays über den Bildschirmrand hinaus (zu breiter Letter-Spacing/Padding bei `white-space:nowrap`) — behoben durch Zeilenumbruch-fähigen, schmaleren Button.
- Farbkontraste rechnerisch geprüft (WCAG-Kontrastformel); zwei Stellen mit zu geringem Kontrast gefunden und korrigiert (Terrakotta-Ton auf Creme vertieft, Fließtext im Biergarten-Bereich auf dem messingfarbenen Hintergrund abgedunkelt).
- Alle Bildpfade, Anker-Links, `tel:`/`mailto:`-Links und das JSON-LD wurden automatisiert gegengeprüft (keine toten Links, gültiges JSON).
