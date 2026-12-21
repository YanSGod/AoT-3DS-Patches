[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Attack on Titan · Patch per emulatori 3DS

Grafica, testo, voci e frequenza dei fotogrammi. Verifica gioco e versione.

## Scegli il gioco

**Solo per emulatori. Non installare sulla console 3DS.**

- [Shingeki no Kyojin: Jinrui Saigo no Tsubasa ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-3DS.zip) · `00040000000DF800` · Macchie luminose sul volto · Linee tra i caratteri (Aggiornamento) → `Patcher.html`
- [Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-CHAIN-3DS.zip) · `0004000000134500` · Macchie luminose sul volto · Linee tra i caratteri → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/CHAIN-60FPS.zip)
- [Shingeki no Kyojin 2: Future Coordinates ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Future-Coordinates-3DS.zip) · `00040000001AA200` · Schermo nero · Linee tra i caratteri → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/MNZ-60FPS.zip)
- [Escape from Certain Death ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Escape-from-Certain-Death-3DS.zip) · `00040000001AE100` · Voci e avvisi GPU all’avvio → `JFS.html`

**[60 FPS β](../FPS60/README.md)** · Solo per le versioni di prova cinesi indicate con correzioni grafiche incluse. Velocità al 100%.

[JFS.html · Escape from Certain Death · EN / 中文](../JFS/README.md)

## Grafica e testo · Patcher.html

[Domande e soluzioni](#faq) · [Compatibilità](#compatibility) · [Rimozione e ripristino](#recovery) · [Cause dei difetti grafici](#rendering) · [Problemi noti e prossimi passi](#roadmap)

## 5× · Citra

La correzione delle linee tra caratteri ad alta risoluzione vale per tutte le lingue. Copre CHAIN e Future Coordinates (gioco base e aggiornamento) e il primo titolo (solo aggiornamento). Usa un unico IPS combinato.

![5× · Citra](glyphs.png)

Entrambe le immagini usano una risoluzione interna di 5×. Confronta i bordi sopra le frecce prima (a sinistra) e dopo (a destra). Il carattere e la spaziatura restano invariati.

- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa** · `00040000000DF800`
- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN** · `0004000000134500`
- **Shingeki no Kyojin 2: Future Coordinates** · `00040000001AA200`

[Patcher.html](../Patcher.html) · Scegli il gioco e apri un file .3ds o .cci decriptato. Salva la copia corretta o code.ips.

## IPS

Chiudi l’emulatore e salva un IPS come code.ips nella cartella utente. Non combinarlo con una ROM corretta.

`load/mods/<Title ID>/code.ips`

- Shingeki no Kyojin: Jinrui Saigo no Tsubasa · [Gioco base](../patches/The-Last-Wings-of-Mankind-Base.ips) / [Aggiornamento](../patches/The-Last-Wings-of-Mankind-Update.ips)
- Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN · [Gioco base](../patches/The-Last-Wings-of-Mankind-CHAIN-Base.ips) / [Aggiornamento](../patches/The-Last-Wings-of-Mankind-CHAIN-Update.ips)
- Shingeki no Kyojin 2: Future Coordinates · [Gioco base](../patches/Attack-on-Titan-2-Future-Coordinates-Base.ips) / [Aggiornamento](../patches/Attack-on-Titan-2-Future-Coordinates-Update.ips)

<a name="faq"></a>

## Domande e soluzioni

- Controlla il gioco scelto e usa un file senza patch.
- Nessun effetto? Usa un solo metodo. Per IPS controlla `load/mods/<Title ID>/code.ips` nella cartella utente e cerca “patching code.bin” nel registro. Riavvia senza caricare stati.
- Android non richiede installazioni CIA. Se manca memoria, crea la copia sul PC. Verifica il supporto IPS.

<a name="compatibility"></a>

## Compatibilità

- Testati il gioco base giapponese e un aggiornamento per titolo. Le traduzioni con lo stesso eseguibile condividono l’IPS. Un aggiornamento separato può avere priorità. Usa l’IPS del programma caricato.

| 3DS | Title ID | IPS |
|---|---|---|
| Shingeki no Kyojin: Jinrui Saigo no Tsubasa | 00040000000DF800 | Gioco base / Aggiornamento |
| Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN | 0004000000134500 | Gioco base / Aggiornamento |
| Shingeki no Kyojin 2: Future Coordinates | 00040000001AA200 | Gioco base / Aggiornamento |

- Inizio provato su Windows con Citra Nightly 2104 diagnostico e Vulkan. Android, MMJ, Azahar e OpenGL da verificare. Non installare su 3DS reale.

<a name="recovery"></a>

## Rimozione e ripristino

- Chiudi l’emulatore e fai una copia dei salvataggi. Avvia la ROM originale e conserva la copia modificata fino alla verifica.
- Per IPS sposta fuori da mods solo il code.ips aggiunto. Ripristina il precedente se presente. Riavvia e carica la partita dal gioco. Conserva i salvataggi.

<a name="rendering"></a>

## Cause dei difetti grafici

- Nel primo gioco e in CHAIN il filtro di riduzione del bagliore crea blocchi sul volto di Eren. Il filtro lineare preserva il bagliore.
- Nel seguito il vecchio buffer di profondità può nascondere la scena. La patch lo scollega nel passaggio ausiliario e lo ripristina in quello principale.

[research.md](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/blob/main/docs/research.md)

<a name="roadmap"></a>

## Problemi noti e prossimi passi

- Può restare foschia in controluce. Gli emulatori non riconosciuti mantengono la resa originale. Missioni successive da verificare.
- Proveremo IPS su Android, Azahar su PC, OpenGL e altre missioni. Indica scena, versione, GPU, risoluzione e metodo senza allegare giochi o salvataggi.

[GitHub Issues](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose)
