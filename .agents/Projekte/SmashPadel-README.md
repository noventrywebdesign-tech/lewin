# Smash Padel Schwerte – Pitch-Website

Datei: `SmashPadel.html` (Single-File, keine Build-Pipeline, keine externen Bibliotheken) · Assets: `assets/smash-padel/`

Lokal starten: `cd .agents/Projekte && python3 -m http.server 8765` → http://localhost:8765/SmashPadel.html
(Nicht per Doppelklick öffnen: Unter `file://` blockiert Chrome die selbst gehosteten Schriften.)

**Technik-Entscheidung:** Das Briefing nennt React/Vite/Tailwind nur für den Fall, dass kein Projekt existiert. Das Repo arbeitet durchgängig mit Single-File-Seiten, deshalb wurde diese Grundlage genutzt. Die Seite ist ohne Build sofort startbar, hat null Abhängigkeiten und lädt beim Aufruf keine Drittanbieter (Schriften, Bilder und Video liegen lokal).

## Verifizierte Fakten
Quellen: Playtomic-Clubdaten, padelinsider.de, SGE-Tennisseite, SPD-Beitrag 19.05.2024, Ruhr Nachrichten, databyte (Handelsregister)
- Smash Padel Schwerte, Elsetalstraße 5, 58239 Schwerte (Villigst) · 0170 8561193
- **2 Outdoor-Courts**, laut Playtomic „Panoramic, Double“: „Mercedes – Jürgens“ Court und „Provinzial-Merken“ Court. Blauer Kunstrasen, keine Halle und kein Dach. Die 4 Courts bei padelcompass sind falsch.
- Spielzeiten Mo–Sa 08–22, So 09–22 Uhr (Playtomic)
- Online-Buchung über Playtomic, auch ohne Mitgliedschaft und stundenweise. Schlägerverleih und Bälle laut Club nur über die App.
- Kostenlose Parkplätze, begrenzt. Nachmittags und abends auch an der Grundschule Villigst.
- Navi-Tipp vom Club: Nur Google Maps nutzen. Alternativ „Schulstraße 15“ eingeben (SGE-Seite).
- Gemeinsames Gelände mit der Tennisanlage der SG Eintracht Ergste, eigener Eingang „Smash Padel“ (Schild auf dem Club-Foto)
- Eröffnet 2024 von Frank Thielmann und Ulf Schröder, laut SPD-Beitrag „die erste Padel-Tennis-Anlage in der Hansestadt“
- Veranstaltungen:
  - Americanos über Playtomic
  - Schwerter Padel-Stadtmeisterschaft (Premiere Juni 2025, 2. Auflage 3.–5. Juli 2026)
  - DPV-Ranglistenturniere (GPS)
- Betreiber: Smash Padel GmbH, AG Hagen HRB 13017, Geschäftsführer Frank Thielmann und Ulf Schröder

## Buchung (Playtomic)
- Alle „Court buchen“-Buttons (Navigation, Hero, Angebote, Buchungs-Section, Tickets, Footer, Mobile-Menü) führen auf **https://playtomic.com/de/clubs/smash-padel-schwerte**. Das ist die deutsche Clubseite mit Buchungskalender im Browser, ohne App-Zwang.
- Der im Briefing genannte Tenant-Link (`playtomic.io/tenant/…`) zeigt im Browser nur „Mach in der App weiter“. Er ist als Zusatzlink „Direkt in der Playtomic-App öffnen“ eingebaut, weil er auf iPhones mit installierter App direkt den Club öffnet.
- **Offizielles Embed:** Playtomic bietet ein iframe an (`/clubs/smash-padel-schwerte/embed`). Dessen CSP erlaubt die Einbettung aber nur auf `https://www.smashpadel-schwerte.de`, lokal und auf Vercel bleibt der Rahmen leer.
  - Die Seite erkennt die Live-Domain und bietet dort einen Zwei-Klick-„Live-Kalender“ an.
  - Überall sonst steht ein dezenter Demo-Hinweis.
  - Beim Livegang muss die Domain mit www laufen, die Apex-Domain also auf www umleiten.
- Es werden keine Preise und keine Verfügbarkeiten angezeigt. QR-Code (offline erzeugt) führt auf die Clubseite.

## Medien
**Hero-Video:** Pixabay 218091 „Field, Court, Padel“ von akamariposa (Pixabay Content License)
- Zeigt eine Drohnen-Aufsicht auf einen blauen Court.
- Ab Sekunde 5,6 tauchen im Original Sponsorbanner auf, deshalb wurden nur die sauberen ersten 5 s verwendet. Der Ausschnitt ist 1,35× verlangsamt und hat einen nahtlosen Crossfade-Loop.
- Für den Desktop ist das Video echt ins Querformat gedreht.
- Renditions:
  - `hero-1080.mp4` (2,3 MB), für Bildschirme ≥ 1600 px physisch
  - `hero-720.mp4` (0,9 MB)
  - `hero-portrait.mp4` (0,9 MB, Hochformat-Viewports)
- Poster = erster Frame. Kein Autoplay bei „Bewegung reduzieren“ oder Datensparmodus.

**Echte Fotos der Anlage:** vom Club selbst auf Playtomic hochgeladen (Mai 2024)
- Verwendet: `courts-main`, `courts-side`, `contact`. Weitere echte Fotos liegen in `img/playtomic/`.
- → Vor Livegang Nutzungsfreigabe beim Club einholen (Fotograf).

**Stock (freie Lizenzen, keine Namensnennung nötig, im Impressum trotzdem genannt):**
- break: Pexels 37980449 von Iván Hernández-Cuevas. Der Herstellerschriftzug auf dem Schläger wurde wegretuschiert.
- offer-play: Pexels 39073339 von Iván Hernández-Cuevas
- offer-coaching, offer-events, offer-business: Unsplash von Vincenzo Morelli / Ph. Emanuela D’Ambrosi (OHau1zi6oLc, ScuN2Puav48, ZO4pHKtpn4c)
- community: Pexels 39558863 von „l“
- Alternativen ohne Verwendung liegen in `img/stock/` (werden von der Seite nicht geladen).

**Schrift:** Mona Sans (SIL OFL), variable Breitenachse, selbst gehostet (latin, normal und italic)

## Offene Punkte (vor Livegang mit Frank Thielmann klären)
- **Logo:** Das echte Wappen-Logo (gekreuzte Schläger) war nur auf dem Eingangsschild-Foto zu sehen. Im Prototyp steht eine typografische Wortmarke mit Ball-Icon. Das Original-Logo als SVG anfragen und einsetzen.
- **WhatsApp-Community:** Der Link https://chat.whatsapp.com/GMtnJ4WzAIOI1j6O2aZl0o kommt aus dem padelinsider-Eintrag. Er ist live und heißt „Smash Padel Schwerte“. Bestätigen lassen, dass es die offizielle Gruppe ist.
- **E-Mail** smashpadel@schwerte.de steht nur in Verzeichnissen und muss bestätigt werden.
- **Zitat** „Padel hat in Schwerte eine Zukunft.“ (Ulf Schröder) stammt aus der Unterzeile eines RN-Artikels vom 15.06.2026 (Paywall). Freigabe von Ulf Schröder einholen.
- **Impressum** enthält öffentliche Registerdaten. Platzhalter sind noch:
  - Geschäftsanschrift (laut Register Lerchenweg 2, eventuell privat, deshalb nicht eingesetzt)
  - USt-IdNr.
  - V. i. S. d. § 18 MStV
  - Die **Datenschutzerklärung** ist nur ein Gerüst.
- **Coaching und Business & Groups:** Schnupperkurse und Trainerstunden sind nur auf Verzeichnisebene belegt. Ein Firmen- und Gruppenangebot ist laut Briefing gewünscht, aber nicht öffentlich belegt. Konkrete Konditionen und Ansprechpartner ergänzen.
- **Wintersaison:** Die Courts liegen draußen. Die Seite verspricht keine Ganzjahres-Bespielbarkeit und nennt nur die Playtomic-Zeiten.
- Nicht genutzt:
  - Die alte Website (Cloudflare-Bot-Sperre, bewusst nicht umgangen)
  - Instagram (kein automatisierter Zugriff). Echte Instagram-Fotos und -Reels würden die Seite weiter aufwerten, das ist der nächste Schritt mit Freigabe des Clubs.
  - Google-Bewertung (laut Verzeichnissen 5,0, Anzahl nicht verifiziert)
