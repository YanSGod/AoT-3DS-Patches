[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Attack on Titan · Patch per emulatori 3DS

Grafica, testo, voci e frequenza dei fotogrammi. Verifica gioco e versione.

## Scegli il gioco · [v1.1.0](https://github.com/YanSGod/AoT-3DS-Patches/releases/tag/v1.1.0)

**Solo per emulatori. Non installare sulla console 3DS.**

- [Shingeki no Kyojin: Jinrui Saigo no Tsubasa ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Wings-3DS.zip) · `00040000000DF800` · Macchie luminose sul volto · Linee tra i caratteri (Aggiornamento) — Lo strumento verifica ora l’ID del gioco. I file IPS esistenti restano validi.
- [Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Wings-CHAIN-3DS.zip) · `0004000000134500` · Macchie luminose sul volto · Linee tra i caratteri · 60 FPS
- [Shingeki no Kyojin 2: Future Coordinates ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Future-Coordinates-3DS.zip) · `00040000001AA200` · Schermo nero · Linee tra i caratteri · 60 FPS
- [Escape from Certain Death ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Escape-from-Certain-Death-3DS.zip) · `00040000001AE100` · Voci e avvisi GPU all’avvio — Lo ZIP è identico a quello della v1.0.0. Non occorre scaricarlo di nuovo.

**60 FPS · Patcher.html** · I filmati mantengono la frequenza originale anche a 60 FPS. La nitidezza delle texture e il salto della calibrazione del Pad scorrevole Pro sono disattivati di default. Avvia la copia al 100% senza aggiornamenti esterni o IPS. I file IPS correggono solo la grafica.

[Escape from Certain Death · Guida](../AEVJ/README.md)

## Grafica e testo · Patcher.html

[Domande e soluzioni](#faq) · [Compatibilità](#compatibility) · [Rimozione e ripristino](#recovery) · [Cause dei difetti grafici](#rendering) · [Problemi noti e prossimi passi](#roadmap)

## 5× · Citra

La correzione delle linee tra caratteri ad alta risoluzione vale per tutte le lingue. Copre CHAIN e Future Coordinates (gioco base e aggiornamento) e il primo titolo (solo aggiornamento). Usa un unico IPS combinato.

![5× · Citra](glyphs.png)

Entrambe le immagini usano una risoluzione interna di 5×. Confronta i bordi sopra le frecce prima (a sinistra) e dopo (a destra). Il carattere e la spaziatura restano invariati.

- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa** · `00040000000DF800`
- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN** · `0004000000134500`
- **Shingeki no Kyojin 2: Future Coordinates** · `00040000001AA200`

Viso disallineato in Future Coordinates? Attiva Accurate Multiplication nelle impostazioni di Azahar per questo gioco. Testato solo su Windows. [Guida per Android](https://yansgod.github.io/AoT-3DS-Patches/azahar.html?lang=it)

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

- Avvio provato su Windows con Citra Nightly 2104 e Vulkan. Con Azahar 2127.1.1 e OpenGL le versioni aggiornate in cinese di CHAIN e Future Coordinates hanno mostrato 30 FPS nel filmato iniziale e 60 FPS nei menu. Android e MMJ da verificare. Solo per emulatori.

<a name="recovery"></a>

## Rimozione e ripristino

- Chiudi l’emulatore e fai una copia dei salvataggi. Avvia la ROM originale e conserva la copia modificata fino alla verifica.
- Per IPS sposta fuori da mods solo il code.ips aggiunto. Ripristina il precedente se presente. Riavvia e carica la partita dal gioco. Conserva i salvataggi.

<a name="rendering"></a>

## Cause dei difetti grafici

- Nel primo gioco e in CHAIN il filtro di riduzione del bagliore crea blocchi sul volto di Eren. Il filtro lineare preserva il bagliore.
- Nel seguito il vecchio buffer di profondità può nascondere la scena. La patch lo scollega nel passaggio ausiliario e lo ripristina in quello principale.

[research.md](https://github.com/YanSGod/AoT-3DS-Patches/blob/main/docs/research.md)

<a name="roadmap"></a>

## Problemi noti e prossimi passi

- Può restare foschia in controluce. Gli emulatori non riconosciuti mantengono la resa originale. Missioni successive da verificare.
- Restano da controllare il ritmo dei combattimenti, la sincronizzazione audio e la calibrazione. Indica scena, versione, GPU, risoluzione e metodo senza allegare giochi o salvataggi.

[Segnala un errore](https://github.com/YanSGod/AoT-3DS-Patches/issues/new/choose)
