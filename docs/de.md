[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# ROM offline patchen

[Häufige Fragen und Fehlerbehebung](#faq) · [Kompatibilität](#compatibility) · [Entfernen und Wiederherstellen](#recovery) · [Ursachen der Grafikfehler](#rendering) · [Bekannte Probleme und Ausblick](#roadmap)

**Nur für Emulatoren. Nicht auf einem 3DS installieren.**

- **Attack on Titan: The Last Wings of Mankind** · `00040000000DF800`
- **Attack on Titan: The Last Wings of Mankind CHAIN** · `0004000000134500`
- **Attack on Titan 2: Future Coordinates** · `00040000001AA200`

[Patcher.html](../Patcher.html) · Spiel wählen, ROM öffnen und Kopie speichern.

## IPS

Emulator schließen und eine IPS-Datei als code.ips im Benutzerordner ablegen. Nicht mit einer gepatchten ROM kombinieren.

`load/mods/<Title ID>/code.ips`

- Attack on Titan: The Last Wings of Mankind · [Update](../patches/The-Last-Wings-of-Mankind.ips)
- Attack on Titan: The Last Wings of Mankind CHAIN · [Update](../patches/The-Last-Wings-of-Mankind-CHAIN.ips)
- Attack on Titan 2: Future Coordinates · [Grundspiel](../patches/Attack-on-Titan-2-Future-Coordinates-Base.ips) / [Update](../patches/Attack-on-Titan-2-Future-Coordinates-Update.ips)

<a name="faq"></a>

## Häufige Fragen und Fehlerbehebung

- Spielauswahl prüfen und eine ungepatchte Datei verwenden.
- Keine Änderung? Nur eine Methode verwenden. Für IPS im Benutzerordner `load/mods/<Title ID>/code.ips` prüfen und im Protokoll nach „patching code.bin“ suchen. Ohne Speicherabbild neu starten.
- Android braucht keine CIA-Installation. Bei Speichermangel die Kopie am PC erstellen. IPS-Unterstützung prüfen.

<a name="compatibility"></a>

## Kompatibilität

- Das geladene Programm entscheidet. Reine Text- und Bildübersetzungen können dieselbe IPS nutzen. Nur für Future Coordinates gibt es eine IPS ohne Update. Das ROM-Tool erfordert das getestete Layout mit integriertem Update. Ein separates Update kann die Korrektur verdrängen.

| 3DS | Title ID | IPS |
|---|---|---|
| Attack on Titan: The Last Wings of Mankind | 00040000000DF800 | Update |
| Attack on Titan: The Last Wings of Mankind CHAIN | 0004000000134500 | Update |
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
