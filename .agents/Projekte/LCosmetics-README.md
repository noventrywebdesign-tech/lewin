# L-Cosmetics Schwerte – Website-Entwurf

**Seiten:** `LCosmetics.html` (Startseite) · `LCosmetics-Lisa.html` (Über Lisa)
**Gemeinsam:** `assets/l-cosmetics/lc.css`, `assets/l-cosmetics/lc.js` · Bilder `img/`, echte Fotos `real/`, Videos `video/`, Schriften `fonts/`

Lokal starten: `cd .agents/Projekte && python3 -m http.server 8765` → http://localhost:8765/LCosmetics.html

Kein Build nötig. Schriften, Bilder und Videos sind selbst gehostet. Beim Seitenaufruf gibt es keine Anfragen an Dritte; Calendly lädt erst nach Klick.

## Quellen (Stand 10.11.2026)
- Bestehende Website https://www.l-cosmetics.de/ (Startseite, /leistungen, /preisliste, /kontaktieren-sie-uns, /impressum)
- NAP laut Impressum: Lisa Rautenberg, Bahnhofstr. 12, 58239 Schwerte, 0176 81 222 688, info@l-cosmetics.de
- Erreichbarkeit laut Kontaktseite: Termine nur nach Vereinbarung, telefonisch Mo–Sa 9–20 Uhr
- **Kostenloses Beratungsgespräch:** Calendly-Event der Bestandsseite `calendly.com/beratung2020/15min`. Laut öffentlicher Event-Info heißt es „Kostenloses Beratungsgespräch“, dauert 15 Min. und ist ein Rückruf (Lisa ruft an).
- **Google-Bewertung 4,8/5 aus 90 Rezensionen:** laut ProvenExpert-Profil, Stand 18.10.2025. **Vor Go-live aktuelle Zahl prüfen.**
- **Presse:** Ruhr Nachrichten, 14.11.2022, „L-Cosmetics von Lisa Rautenberg feiert Geburtstag“. Daraus stammen: Studio an der Bahnhofstraße 12 seit rund einem Jahr (also 2021), davor wenige Meter entfernt selbstständig, Stammkundinnen.
- Leistungsdetails von /leistungen und /preisliste (Techniken, Dauer, PMU-Bereiche, Braut-Make-up inkl. Probeschminken, Einzelschulungen/Intensivkurse). **Keine Preise übernommen.**
- Leitsatz „Mach das, was du bist, zu dem, was du tust.“ steht auf /leistungen. Auf der Lisa-Seite ist er als „Mein Leitsatz“ ausgezeichnet; mit Lisa abstimmen.
- Social: Instagram @lcosmetics__ (Profiltitel „L Cosmetics ® | Ästhetik & Beauty ✨“), Facebook /lcosmeticslisa

## Bilder & Videos
| Slot | Quelle | Status |
|---|---|---|
| Philosophie (Bogen-Porträt), Lisa-Hero, Visitenkarte | **Echte Fotos** der Bestandsseite (`real/`). Visitenkarte ohne Moët-Etikett und „2019“ zugeschnitten. | Freigabe einholen |
| Lisa-Seite „Make-up-Session im Studio“ | Echtes Foto der Bestandsseite (`real/studio-makeup-session`), pinke Produktverpackung weggeschnitten | **Klären, ob die Visagistin darauf Lisa ist.** Deshalb ist es nur neutral beschriftet. |
| **Hero-Mini-Reel** | Echtes Reel „Aqua Facial in Action“ (25.07.2025, `/reel/DMimFXmiCv6/`). Die oben eingeblendete iPhone-Meldung „Nicht stören“ ist per CSS weggeschnitten (`.crop-top`). | echt |
| **Wimpernverlängerung-Karte** | Echtes Ergebnis „3D Volumen“ (28.07.2025, `/p/DMpz2lMiOmt/`) | echt, Kundin abgebildet: Einwilligung prüfen |
| **Vorher/Nachher-Slider** | Echter Beitrag „IT'S ME – Glamour Make up – Vorher/Nachher“ (15.08.2022, `/p/ChRV6wjKLqQ/`). Nachher-Bild auf die Augenposition des Vorher-Bilds ausgerichtet. | echt |
| **Instagram-Wand** | Story-Highlights (Original-Cover), Feature-Post mit @romanweidenfeller (31.01.2026, `/p/DUMRJBnjAow/`), Reels Brautzauber (`/reel/DOv-as7DBGR/`), Me-Time (`/reel/DNEW5UtiJ-m/`), Glow Monday (`/reel/DMqe0AxCLFC/`). Jede Kachel verlinkt auf den Originalbeitrag. | echt |
| Buchungskarte Startseite / Lisa-Seite | Echte Studiofotos vom 01.02.2026 (`/p/DUOKzivjNHQ/`) | echt |
| Lisa-Seite „Das Studio“ | Studio (s. o.) und „Lisa mit Dalton“ (05.08.2025, `/p/DM-j4ZPCijA/`) | echt, Dalton-Vertreterin abgebildet: Einwilligung prüfen |
| Hero-Hauptbild, 5 Behandlungen, Galerie, Lisa-Details | Pexels/Unsplash (freie Lizenz), lokal als WebP mit dezentem Warm-Grading | Demo-Material |

Die Instagram-Inhalte liegen lokal in `assets/l-cosmetics/insta/`. Fotos sind in 1440px, Reels als 720×1280-Videospur ohne Ton (laufen stumm im Loop) gespeichert. Abgerufen wurde ausgeloggt über die öffentlichen Beitragsseiten am 10.11.2026.

Pexels-IDs: Hero 7582123 · PMU 8826403 · Lashlift 7479963 · Make-up 35538643 · Brows 14001857 · Microneedling 3762871 · Galerie 34299108, 3762776 · Lisa-Details 5128262, 3373735, 32039798.
Unsplash: 1594465919760, 1713207524097, 1715195060250, 1673945110620.

## Rechte & Einwilligungen (vor Veröffentlichung)
- **Roman Weidenfeller:** Sein Foto und Name stehen prominent in der Instagram-Sektion. Für die werbliche Nutzung auf der Website ist seine **schriftliche Einwilligung** nötig (Recht am eigenen Bild, §§ 22 f. KUG). Bei Prominenten besteht sonst ein hohes Abmahn- und Schadensersatzrisiko, und die Nutzung wirkt wie eine Empfehlung. Ohne Freigabe den Feature-Post gegen einen anderen Beitrag tauschen.
- Weitere abgebildete Personen (Kundinnen in Reels und Ergebnis-Fotos, Dalton-Vertreterin, Brautgesellschaft im Reel) ebenfalls freigeben lassen.
- Nutzungsrechte an allen Instagram-Inhalten liegen bei L-Cosmetics bzw. den Fotografen; Lisa muss der Übernahme auf die Website zustimmen.

## Offene Punkte vor Veröffentlichung
- **Standort klären:** Die Instagram-Bio nennt „📍Dortmund | Palma“. Website, Impressum, Calendly und der Jubiläums-Flyer (Okt. 2025) nennen Bahnhofstraße 12, Schwerte. Die Seite verwendet bewusst weiter Schwerte.
- **Aqua Facial** ist laut Preisliste und Instagram ein zentrales Angebot. Es steht auf der Lisa-Seite und im Hero-Reel, ist aber keine eigene Karte, weil der Brief sechs Leistungen vorgab. Bei Bedarf als siebte Karte ergänzen.
- Impressum und Datenschutz sind Platzhalter-Modals. Die Datenschutzerklärung muss Calendly (USA), WhatsApp und den Hoster vollständig abdecken.
- Calendly-Parameter für Farben und das Ausblenden des Cookie-Banners greifen nur bei bezahlten Calendly-Plänen; sonst erscheint Calendlys eigenes Banner im Kalender.
- „Preisliste“ (Bestandsseite) ist nicht übernommen. Optional als elegantes Modal oder eigene Seite möglich; vorher die Aktualität der Preise klären.
- Microneedling-Text ist bewusst ohne Wirkversprechen formuliert (die Bestandsseite „garantiert“ einen Sofort-Effekt).
