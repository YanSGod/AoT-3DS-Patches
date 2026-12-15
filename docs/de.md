[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# ROM offline patchen

[Häufige Fragen und Fehlerbehebung](#faq) · [Kompatibilität](#compatibility) · [Entfernen und Wiederherstellen](#recovery) · [Ursachen der Grafikfehler](#rendering) · [Bekannte Probleme und Ausblick](#roadmap)

**Der SHA-256-Wert der Datei muss übereinstimmen. Nur für Emulatoren. Nicht auf einem 3DS installieren.**

- **Attack on Titan: The Last Wings of Mankind** · `00040000000DF800`
- **Attack on Titan: The Last Wings of Mankind CHAIN** · `0004000000134500`
- **Attack on Titan 2: Future Coordinates** · `00040000001AA200`

1. [Patcher.html](../Patcher.html) → **ROM wählen**  (.3ds / .cci)
2. Wähle deine eigene Datei. Die Verarbeitung erfolgt lokal. Speichere die Kopie separat und behalte das Original.
3. Datei wird geprüft → **Gepatchte Kopie speichern**
4. Starte die Kopie ohne IPS. Öffne zum Zurücksetzen das Original. Unter Windows mit Citra und Vulkan getestet. Android ungeprüft.

## IPS

Alternativ kannst du die SHA-256-Prüfsumme vergleichen, den Emulator schließen und die passende IPS-Datei im Benutzerordner ablegen. Kombiniere die Methoden nicht.

`load/mods/<Title ID>/code.ips`

- Attack on Titan: The Last Wings of Mankind · SHA-256 [7a570039](../patches/The-Last-Wings-of-Mankind.ips)
- Attack on Titan: The Last Wings of Mankind CHAIN · SHA-256 [7e3bc306](../patches/The-Last-Wings-of-Mankind-CHAIN.ips)
- Attack on Titan 2: Future Coordinates · SHA-256 [45ed50c9](../patches/Attack-on-Titan-2-Future-Coordinates-45ed50c9.ips) / [e875ec67](../patches/Attack-on-Titan-2-Future-Coordinates-e875ec67.ips)

⚠ Unbekannte oder bereits geänderte Datei. Prüfe die Version. Lesen oder Prüfen fehlgeschlagen. Versuche einen aktuellen Desktopbrowser.

[SHA-256](../README.md#sha-256) · [IPS](../README.md#ips)

<a name="faq"></a>

## Häufige Fragen und Fehlerbehebung

- Datei abgelehnt? Den vollständigen SHA-256-Wert der ursprünglichen .3ds oder .cci prüfen. Nicht zweimal patchen oder eine CIA umbenennen.
- Keine Änderung? Nur eine Methode verwenden. Für IPS im Benutzerordner `load/mods/<Title ID>/code.ips` prüfen und im Protokoll nach „patching code.bin“ suchen. Ohne Speicherabbild neu starten.
- Android braucht keine CIA-Installation. Bei Speichermangel die Kopie am PC erstellen. IPS-Unterstützung prüfen.

<a name="compatibility"></a>

## Kompatibilität

- Die Tabelle zeigt die ersten 8 Zeichen des ursprünglichen SHA-256-Werts. Alle 64 vergleichen. Gleiche Title ID garantiert keine Unterstützung anderer Dateien.

| 3DS | SHA-256 | Patcher.html / IPS |
|---|---|---|
| Attack on Titan: The Last Wings of Mankind | 7a570039 | Patcher.html / IPS |
| Attack on Titan: The Last Wings of Mankind CHAIN | 7e3bc306 | Patcher.html / IPS |
| Attack on Titan 2: Future Coordinates | 45ed50c9 | Patcher.html / IPS |
| Attack on Titan 2: Future Coordinates | e875ec67 | Nur IPS |

- Spielanfang unter Windows mit Citra Nightly 2104 (Diagnoseversion) und Vulkan getestet. Android, MMJ, Azahar und OpenGL ungeprüft. Nicht auf einem echten 3DS installieren.

[SHA-256](https://github.com/YanSGod/AoT-3DS-Rendering-Fix#sha-256)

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
