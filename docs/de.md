[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Attack on Titan · Patches für 3DS-Emulatoren

Grafik, Text, Sprachausgabe und Bildrate. Spiel und Version prüfen.

## Spiel auswählen · [v1.1.0](https://github.com/YanSGod/AoT-3DS-Patches/releases/tag/v1.1.0)

**Nur für Emulatoren. Nicht auf einem 3DS installieren.**

- [Attack on Titan: The Last Wings of Mankind ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Wings-3DS.zip) · `00040000000DF800` · Helle Flecken im Gesicht · Linien zwischen Zeichen (Update) — Das Tool prüft jetzt die Spiel-ID. Vorhandene IPS-Dateien bleiben gültig.
- [Attack on Titan: The Last Wings of Mankind CHAIN ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Wings-CHAIN-3DS.zip) · `0004000000134500` · Helle Flecken im Gesicht · Linien zwischen Zeichen · 60 FPS
- [Attack on Titan 2: Future Coordinates ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Future-Coordinates-3DS.zip) · `00040000001AA200` · Schwarzer Bildschirm · Linien zwischen Zeichen · 60 FPS
- [Escape from Certain Death ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Escape-from-Certain-Death-3DS.zip) · `00040000001AE100` · Sprachausgabe und GPU-Warnungen beim Start — Die ZIP-Datei ist identisch mit v1.0.0. Ein erneuter Download ist unnötig.

**60 FPS · Patcher.html** · Videos behalten im 60-FPS-Modus ihre ursprüngliche Bildrate. Texturschärfung und das Überspringen der Schiebepad-Pro-Kalibrierung sind standardmäßig aus. Die Kopie bei 100 % ohne externe Updates oder IPS starten. IPS korrigiert nur die Grafik.

[Escape from Certain Death · Anleitung](../AEVJ/README.md)

## Grafik und Text · Patcher.html

[Häufige Fragen und Fehlerbehebung](#faq) · [Kompatibilität](#compatibility) · [Entfernen und Wiederherstellen](#recovery) · [Ursachen der Grafikfehler](#rendering) · [Bekannte Probleme und Ausblick](#roadmap)

## 5× · Citra

Die Korrektur für Linien zwischen Zeichen bei hoher Auflösung gilt für alle Sprachen. Sie unterstützt CHAIN und Future Coordinates (Grundspiel und Update) sowie den ersten Teil (nur Update). Verwende nur eine kombinierte IPS-Datei.

![5× · Citra](glyphs.png)

Beide Bilder zeigen die fünffache interne Auflösung. Vergleiche die Kanten über den Pfeilen vor der Korrektur (links) und danach (rechts). Schrift und Zeichenabstand bleiben gleich.

- **Attack on Titan: The Last Wings of Mankind** · `00040000000DF800`
- **Attack on Titan: The Last Wings of Mankind CHAIN** · `0004000000134500`
- **Attack on Titan 2: Future Coordinates** · `00040000001AA200`

Gesicht in Future Coordinates verschoben? Aktiviere Accurate Multiplication in den Spieleinstellungen von Azahar. Nur unter Windows getestet. [Android-Anleitung](https://yansgod.github.io/AoT-3DS-Patches/azahar.html?lang=de)

[Patcher.html](../Patcher.html) · Spiel wählen und entschlüsselte .3ds oder .cci öffnen. Korrigierte Kopie oder code.ips speichern.

## IPS

Emulator schließen und eine IPS-Datei als code.ips im Benutzerordner ablegen. Nicht mit einer gepatchten ROM kombinieren.

`load/mods/<Title ID>/code.ips`

- Attack on Titan: The Last Wings of Mankind · [Grundspiel](../patches/The-Last-Wings-of-Mankind-Base.ips) / [Update](../patches/The-Last-Wings-of-Mankind-Update.ips)
- Attack on Titan: The Last Wings of Mankind CHAIN · [Grundspiel](../patches/The-Last-Wings-of-Mankind-CHAIN-Base.ips) / [Update](../patches/The-Last-Wings-of-Mankind-CHAIN-Update.ips)
- Attack on Titan 2: Future Coordinates · [Grundspiel](../patches/Attack-on-Titan-2-Future-Coordinates-Base.ips) / [Update](../patches/Attack-on-Titan-2-Future-Coordinates-Update.ips)

<a name="faq"></a>

## Häufige Fragen und Fehlerbehebung

- Spielauswahl prüfen und eine ungepatchte Datei verwenden.
- Keine Änderung? Nur eine Methode verwenden. Für IPS im Benutzerordner `load/mods/<Title ID>/code.ips` prüfen und im Protokoll nach „patching code.bin“ suchen. Ohne Speicherabbild neu starten.
- Android braucht keine CIA-Installation. Bei Speichermangel die Kopie am PC erstellen. IPS-Unterstützung prüfen.

<a name="compatibility"></a>

## Kompatibilität

- Getestet wurden das japanische Grundspiel und je ein Update pro Titel. Übersetzungen mit identischem Programm nutzen dieselbe IPS. Separate Updates können Vorrang haben. Die IPS muss zum geladenen Programm passen.

| 3DS | Title ID | IPS |
|---|---|---|
| Attack on Titan: The Last Wings of Mankind | 00040000000DF800 | Grundspiel / Update |
| Attack on Titan: The Last Wings of Mankind CHAIN | 0004000000134500 | Grundspiel / Update |
| Attack on Titan 2: Future Coordinates | 00040000001AA200 | Grundspiel / Update |

- Spielstart unter Windows mit Citra Nightly 2104 und Vulkan getestet. Mit Azahar 2127.1.1 und OpenGL zeigten die chinesischen Update-Versionen von CHAIN und Future Coordinates 30 FPS im Intro und 60 FPS im Menü. Android und MMJ sind ungeprüft. Nur für Emulatoren.

<a name="recovery"></a>

## Entfernen und Wiederherstellen

- Emulator schließen und Spielstände sichern. Original-ROM starten und die korrigierte Kopie bis zur erfolgreichen Prüfung behalten.
- Bei IPS nur die hinzugefügte code.ips aus mods verschieben. Vorherige Datei ggf. wiederherstellen. Neu starten und Spielstand im Spiel laden. Speicherordner behalten.

<a name="rendering"></a>

## Ursachen der Grafikfehler

- Im ersten Spiel und in CHAIN erzeugt der falsche Verkleinerungsfilter helle Blöcke auf Erens Gesicht. Lineare Filterung erhält den Leuchteffekt.
- Im Nachfolger kann ein alter Tiefenpuffer die Szene verdecken. Der Patch löst die Bindung im Hilfsdurchlauf und stellt sie im Hauptdurchlauf wieder her.

[research.md](https://github.com/YanSGod/AoT-3DS-Patches/blob/main/docs/research.md)

<a name="roadmap"></a>

## Bekannte Probleme und Ausblick

- Bei Gegenlicht bleibt eventuell ein Schleier. Unbekannte Emulatoren behalten die ursprüngliche Darstellung. Spätere Missionen sind ungeprüft.
- Kampftempo, Tonsynchronität und Kalibrierung sind noch ungeprüft. Bitte Szene, Version, GPU, Auflösung und Methode angeben. Keine Spiele oder Spielstände anhängen.

[Fehler melden](https://github.com/YanSGod/AoT-3DS-Patches/issues/new/choose)
