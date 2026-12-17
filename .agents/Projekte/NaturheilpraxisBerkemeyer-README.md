# Naturheilpraxis Berkemeyer – Premium-Website (Präsentationsentwurf)

Einzeldatei-Pitch-Website für die Naturheilpraxis Berkemeyer (Hertingerstraße 16, 59423 Unna). Aufgebaut wie die übrigen Projekte in diesem Ordner: eine in sich geschlossene HTML-Datei, kein Build-Schritt, kein Framework.

## Lokal starten

```bash
cd .agents/Projekte
python3 -m http.server 8091
```

Dann im Browser öffnen: **http://localhost:8091/NaturheilpraxisBerkemeyer.html**

## Was umgesetzt wurde

- Split-Hero mit Bogen-Bildausschnitt, Headline „Zeit für Sie. Raum für Ihr Wohlbefinden.“, zwei CTAs und einer Live-Karte „Sprechzeiten heute“ (berechnet aus den echten Sprechzeiten)
- Über die Praxis mit dem echten Praxis-Leitsatz „Zuhören – Auffangen – ganzheitlich Therapieren“ und drei Säulen (persönliche Betreuung, ganzheitlicher Blick, Tradition)
- Praxisgeschichte als Zeitstrahl (drei Generationen Wagner → Sabine Berkemeyer → Beate Wink-Urbainczyk) mit einem echten Zitat von Sabine Berkemeyer
- Therapien: acht Karten (die acht Verfahren von der Startseite der Bestandswebsite), jeweils mit der zuständigen Therapeutin laut deren Schwerpunktliste; dazu „Weitere Verfahren“ und ein Hinweistext, wie ihn auch die Bestandsseite verwendet
- Die Therapeutinnen mit den echten Porträts und ausschließlich beruflichen Angaben von der Bestandsseite
- Praxis & Kontakt: echte Praxisfotos, Barrierefreiheit, Parken, Apotheke, Sprechzeiten-Tabelle mit Markierung des heutigen Tages, funktionierende Buttons für Anruf (`tel:`), Route (Google Maps) und E-Mail, Google-Karte erst nach Klick (Zwei-Klick-Lösung)
- Footer mit Navigation, Kontakt, Sprechzeiten, Impressum- und Datenschutz-Dialog
- Mobil: Vollbild-Menü, Aktionsleiste unten mit „Anrufen“ und „Route“
- Datensparsam: Schriften (Newsreader, Figtree) und alle Bilder liegen lokal unter `assets/naturheilpraxis-berkemeyer/`, keine Anfragen an Google Fonts oder CDNs, kein Tracking
- SEO: Title, Description, Open Graph, JSON-LD (`MedicalBusiness`) nur mit bestätigten Angaben

## Bildquellen

**Echte Praxisfotos** (von unna-naturheilpraxis.de, lokal unter `assets/naturheilpraxis-berkemeyer/`): Porträts von Sabine Berkemeyer und Beate Wink-Urbainczyk (600 × 600 px) sowie drei Praxisräume (800 × 533 px). Laut bestehendem Impressum: „Fotos: Mareen Rosenbaum“.

**Naturfotos** (Unsplash, kostenlose Unsplash-Lizenz, unter `assets/naturheilpraxis-berkemeyer/stock/`): Farn im Gegenlicht (Hero), Laubwald im Sonnenlicht, getrocknete Kräuter, Kräutertee, Farn auf Wiese. Sie zeigen nicht die Praxis selbst, sondern dienen als Stimmungsbilder.

## Vor einer echten Veröffentlichung zu klären

1. **Bildrechte:** Porträts und Praxisfotos stammen von der bestehenden Website (Fotografin laut Impressum: Mareen Rosenbaum). Ob die Nutzungsrechte auch für eine neue Website gelten, mit der Praxis bzw. der Fotografin klären.
2. **Praxisfotos:** nur 800 px breit und erkennbar älter (Deckenleuchten). Für den Livegang sind neue, hochauflösende Aufnahmen empfehlenswert. Der Dateiname eines Raumfotos lautet „Fr. Erbsfeld“. Bitte prüfen, ob dieser Raum in der Form noch genutzt wird.
3. **Zeitpunkt der Umbenennung:** Die Therapeutinnen-Seite nennt „ab 2016 Naturheilpraxis Berkemeyer“, die Praxisgeschichte beschreibt dagegen, dass der Name „Wagner“ zunächst weitergeführt wurde. Der Zeitstrahl formuliert deshalb „Ab 2016 … führt die Praxis weiter – heute unter dem Namen Naturheilpraxis Berkemeyer“. Das genaue Jahr bitte bestätigen lassen.
4. **Texte zu vier Therapien:** Zu Gesprächstherapie, Therapeutischer Frauenmassage, Ernährungsberatung und Schüßlersalz-Therapie gibt es auf der Bestandsseite keine eigenen Unterseiten. Die Kartentexte sind deshalb bewusst neutral und beschreibend gehalten. Schüßlersalz-Therapie steht in keiner der beiden Schwerpunktlisten und ist daher keiner Therapeutin zugeordnet.
5. **Heilmittelwerbegesetz:** Alle Texte sind ohne Heilversprechen formuliert. Formulierungen wie „wunderbare Heilerfolge“ (Homöopathie-Unterseite der Bestandsseite) wurden absichtlich nicht übernommen. Vor dem Livegang sollte jemand die Texte rechtlich prüfen.
6. **Impressum:** Die Angaben wurden aus dem aktuellen Impressum übernommen und im Dialog als Entwurf gekennzeichnet. Auffällig ist: Als Aufsichtsbehörde ist das „Gesundheitsamt des Landkreises in Unna“ genannt, die Erlaubnis kam aber laut Impressum vom Gesundheitsamt Dortmund. Bitte bestätigen. Der Disclaimer der Bestandsseite verweist noch auf das TMG, das seit Mai 2024 durch das DDG ersetzt ist. Er wurde deshalb nicht übernommen.
7. **Datenschutz:** Die bestehende Datenschutzerklärung bezieht sich auf das aktuelle CMS (Netzcocktail, Kontaktformular, Tracker) und wurde deshalb nicht übernommen. Der Dialog enthält einen kurzen Entwurfstext mit Link zur aktuellen Erklärung. Für den Livegang muss eine neue Erklärung passend zu Hosting und Google-Maps-Einbindung erstellt werden.
8. **Bewusst weggelassen:** private Angaben aus den Profilen (Jahrgang, Familie) und das Foto von Dagmar Wagner. Ebenfalls nicht übernommen sind die Seite „Mein Netzwerk“ (Geburtshaus Unna, Dr. Bianca Preuß, Bettina Dohmann – kann bei Bedarf als eigener Abschnitt ergänzt werden).
9. **Blutegel-Tage:** Die Bestandsseite verweist für die Termine auf eine Rubrik „Aktuelles“, die es dort nicht mehr gibt. Die neue Seite verweist deshalb auf eine telefonische Anfrage.
10. **Kein Kontaktformular:** Das ist bei einer Heilpraktikerpraxis bewusst so, weil sonst Gesundheitsdaten über ein Formular übertragen würden. Der Kontakt läuft über Telefon und E-Mail. Ein Formular bräuchte ein Backend und eine Datenschutzprüfung.
11. **og:image:** Damit Vorschaubilder in Messengern funktionieren, braucht es eine absolute URL. Das Tag bitte nach dem Deployment ergänzen.

## Qualitätssicherung

Geprüft mit Playwright (Chromium, headless):
- Desktop (1280/1440 px) und Mobil (320/360/390/430/768/1023 px): kein horizontaler Überlauf, keine Konsolenfehler, keine fehlgeschlagenen Requests
- Hamburger-Menü bei allen Breiten unter 1024 px per Klick getestet; Menü schließt nach Linkklick, Sprungziel landet korrekt unter dem fixierten Header
- Impressum/Datenschutz öffnen und schließen per Button und Escape; die Google-Karte lädt nach Klick
- Zwei Fehler gefunden und behoben: (1) Die Jahreszahl „2009–2015“ brach im Therapeutinnen-Profil mobil in zwei Zeilen um. (2) Die Nummerierung der Karten hatte zu wenig Kontrast (3,2:1) und wurde abgedunkelt (jetzt ≥ 4,5:1). Alle Fließtext-Farbkombinationen erreichen nach WCAG mindestens 4,5:1.
