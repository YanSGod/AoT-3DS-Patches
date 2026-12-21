[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Attack on Titan · Patches für 3DS-Emulatoren

Grafik, Text, Sprachausgabe und Bildrate. Spiel und Version prüfen.

## Spiel auswählen

**Nur für Emulatoren. Nicht auf einem 3DS installieren.**

- [Attack on Titan: The Last Wings of Mankind ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-3DS.zip) · `00040000000DF800` · Helle Flecken im Gesicht · Linien zwischen Zeichen (Update) → `Patcher.html`
- [Attack on Titan: The Last Wings of Mankind CHAIN ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-CHAIN-3DS.zip) · `0004000000134500` · Helle Flecken im Gesicht · Linien zwischen Zeichen → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/CHAIN-60FPS.zip)
- [Attack on Titan 2: Future Coordinates ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Future-Coordinates-3DS.zip) · `00040000001AA200` · Schwarzer Bildschirm · Linien zwischen Zeichen → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/MNZ-60FPS.zip)
- [Escape from Certain Death ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Escape-from-Certain-Death-3DS.zip) · `00040000001AE100` · Sprachausgabe und GPU-Warnungen beim Start → `JFS.html`

**[60 FPS β](../FPS60/README.md)** · Nur für die angegebenen chinesischen Testversionen mit Grafikkorrekturen. Geschwindigkeit auf 100 % stellen.

[JFS.html · Escape from Certain Death · EN / 中文](../JFS/README.md)

## Grafik und Text · Patcher.html

[Häufige Fragen und Fehlerbehebung](#faq) · [Kompatibilität](#compatibility) · [Entfernen und Wiederherstellen](#recovery) · [Ursachen der Grafikfehler](#rendering) · [Bekannte Probleme und Ausblick](#roadmap)

## 5× · Citra

Die Korrektur für Linien zwischen Zeichen bei hoher Auflösung gilt für alle Sprachen. Sie unterstützt CHAIN und Future Coordinates (Grundspiel und Update) sowie den ersten Teil (nur Update). Verwende nur eine kombinierte IPS-Datei.

![5× · Citra](glyphs.png)

Beide Bilder zeigen die fünffache interne Auflösung. Vergleiche die Kanten über den Pfeilen vor der Korrektur (links) und danach (rechts). Schrift und Zeichenabstand bleiben gleich.

- **Attack on Titan: The Last Wings of Mankind** · `00040000000DF800`
- **Attack on Titan: The Last Wings of Mankind CHAIN** · `0004000000134500`
- **Attack on Titan 2: Future Coordinates** · `00040000001AA200`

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

- Spielanfang unter Windows mit Citra Nightly 2104 (Diagnoseversion) und Vulkan getestet. Android, MMJ, Azahar und OpenGL ungeprüft. Nicht auf einem echten 3DS installieren.

<a name="recovery"></a>

## Entfernen und Wiederherstellen

- Emulator schließen und Spielstände sichern. Original-ROM starten und die korrigierte Kopie bis zur erfolgreichen Prüfung behalten.
- Bei IPS nur die hinzugefügte code.ips aus mods verschieben. Vorherige Datei ggf. wiederherstellen. Neu starten und Spielstand im Spiel laden. Speicherordner behalten.

<a name="rendering"></a>

## Ursachen der Grafikfehler

- Im ersten Spiel und in CHAIN erzeugt der falsche Verkleinerungsfilter helle Blöcke auf Erens Gesicht. Lineare Filterung erhält den Leuchteffekt.
- Im Nachfolger kann ein alter Tiefenpuffer die Szene verdecken. Der Patch löst die Bindung im Hilfsdurchlauf und stellt sie im Hauptdurchlauf wieder her.

[research.md](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/blob/main/docs/research.md)

<a name="roadmap"></a>

## Bekannte Probleme und Ausblick

- Bei Gegenlicht bleibt eventuell ein Schleier. Unbekannte Emulatoren behalten die ursprüngliche Darstellung. Spätere Missionen sind ungeprüft.
- Geplant sind Tests mit Android und IPS, Azahar am PC, OpenGL und späteren Missionen. Szene, Version, GPU, Auflösung und Methode melden. Keine Spiele oder Spielstände anhängen.

[GitHub Issues](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose)
