# Intercoiffure Regina Winkler – Pitch-Website

Datei: `ReginaWinkler.html` (Single-File, keine Build-Pipeline) · Assets: `assets/regina-winkler/`

Lokal starten: `cd .agents/Projekte && python3 -m http.server 8765` → http://localhost:8765/ReginaWinkler.html

## Verifizierte Fakten (Quelle: reginawinkler.de, WP-REST-API, Impressum)
- Regina Winkler Friseurunternehmen, Bahnhofstraße 4, 58239 Schwerte · 02304 238780 · info@reginawinkler.de
- USt-ID DE 210939093 · Handwerkskammer Dortmund
- Öffnungszeiten: Di–Mi 9–18, Do–Fr 9–20, Sa 8–13 (Mo geschlossen)
- Leitbild „W wie Wir und einfach exzellent.“ (Werte: Menschlichkeit, Freundlichkeit, Respekt, Liebe)
- Zweithaarinstitut: „Für uns eine Herzensangelegenheit“, Präqualifizierung mit allen gesetzlichen Krankenkassen, Zusammenarbeit mit Arztpraxen/Krankenhäusern, Perücken/Haarteile/Microlines
- **Echte Online-Buchung:** Phorest – https://phorest.com/book/salons/reginawinkler (eingebunden als Link + Buchungs-Modal)
- Eigene Produktserie (Phorest-Shop), Preisliste-PDF – verlinkt
- **360°-Rundgang** (3DVista, http://winkler.vr360tour.de) – im Kontaktbereich per Klick eingebettet (Poster: Startbild03 der alten Seite, „360°“-Grafik weggeschnitten → `salon-360.jpg`)
- Instagram @intercoiffure_regina_winkler · Facebook /IntercoiffureReginaWinkler
- „Hairdreams Competence Center“ bestätigt durch eigenes Instagram-Kampagnenmotiv + Listing auf hairdreams.com

## Bilder
**Echt (von reginawinkler.de, lokal optimiert):** salon-waschplatz (TDS_1038), team (03), zweithaar-atelier (01), zweithaar-raum (00), salon-eingang (salon), salon-lounge (TDS_1097, Kartenhintergrund), hairdreams-kampagne (IMG_2531).
→ Nutzungsrechte des Fotografen/der Models vor Veröffentlichung klären.

**Unsplash (freie Lizenz, nur Demo-Material – vor Livegang ersetzen):**
- Hero: photo-1633381521050-26bb467d9d5a
- Hair & Styling: photo-1678567535515-e23d231697a1
- Hair Extensions: photo-1793328556262-79fab6efd759
- Calligraphy Cut: photo-1652204234951-17c05a05bb94
- Hairdreams: photo-1785456283212-338f5bc44d50, photo-1785456439444-5132a64f0dd7

## Offene Punkte
- **360°-Tour nur über HTTP:** Der Tour-Server hat kein funktionierendes SSL-Zertifikat. Auf einer HTTPS-Seite (z. B. Vercel) würde der Browser das iframe blockieren – die Seite erkennt das und öffnet die Tour dann automatisch in einem neuen Tab. Für echte Einbettung live: SSL beim Tour-Anbieter (aroundimage) aktivieren lassen oder die Tour-Dateien selbst hosten.
- Google-Bewertung 4,8 / 121 Rezensionen und die drei Zitate stammen aus dem Briefing – vor Livegang gegen Google prüfen.
- Keine Vorher-Nachher-Bilder auf der Seite: Die echten Instagram-Reels sind Handy-Aufnahmen. Stattdessen ein Link „Echte Verwandlungen ansehen“. Ideal wäre ein Shooting von freigegebenen Hairdreams-Ergebnissen.
- Datenschutzerklärung ist nur eine Kurzfassung (gekennzeichnet).
- Google Fonts wird per CDN geladen. Für eine DSGVO-strikte Version die Schriften selbst hosten.
- Kein eigenes Calligraphy-Cut-Foto vorhanden. Das B&W-Detail ist ein Platzhalter.
