[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Patcher ROM offline

[Domande e soluzioni](#faq) · [Compatibilità](#compatibility) · [Rimozione e ripristino](#recovery) · [Cause dei difetti grafici](#rendering) · [Problemi noti e prossimi passi](#roadmap)

**Il valore SHA-256 del file deve corrispondere a quello indicato. Solo per emulatori. Non installare sulla console 3DS.**

- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa** · `00040000000DF800`
- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN** · `0004000000134500`
- **Shingeki no Kyojin 2: Future Coordinates** · `00040000001AA200`

1. [Patcher.html](../Patcher.html) → **Scegli ROM**  (.3ds / .cci)
2. Scegli il tuo file. L’elaborazione avviene sul dispositivo. Salva la copia separatamente e conserva l’originale.
3. Verifica in corso → **Salva copia corretta**
4. Avvia la copia senza IPS. Per annullare, apri l’originale. Testato su Citra per Windows con Vulkan. Android non verificato.

## IPS

In alternativa, verifica lo SHA-256, chiudi l’emulatore e inserisci il file IPS corrispondente nella cartella utente. Non combinare i due metodi.

`load/mods/<Title ID>/code.ips`

- Shingeki no Kyojin: Jinrui Saigo no Tsubasa · SHA-256 [7a570039](../patches/The-Last-Wings-of-Mankind.ips)
- Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN · SHA-256 [7e3bc306](../patches/The-Last-Wings-of-Mankind-CHAIN.ips)
- Shingeki no Kyojin 2: Future Coordinates · SHA-256 [45ed50c9](../patches/Attack-on-Titan-2-Future-Coordinates-45ed50c9.ips) / [e875ec67](../patches/Attack-on-Titan-2-Future-Coordinates-e875ec67.ips)

⚠ File incompatibile, modificato o già corretto. Controlla la versione. Lettura o verifica non riuscita. Prova un browser aggiornato su PC.

[SHA-256](../README.md#sha-256) · [IPS](../README.md#ips)

<a name="faq"></a>

## Domande e soluzioni

- File rifiutato? Controlla lo SHA-256 completo del .3ds o .cci originale. Non applicare due volte la patch né rinominare un CIA.
- Nessun effetto? Usa un solo metodo. Per IPS controlla `load/mods/<Title ID>/code.ips` nella cartella utente e cerca “patching code.bin” nel registro. Riavvia senza caricare stati.
- Android non richiede installazioni CIA. Se manca memoria, crea la copia sul PC. Verifica il supporto IPS.

<a name="compatibility"></a>

## Compatibilità

- Sono mostrati i primi 8 caratteri dello SHA-256 originale. Confronta tutti i 64. Lo stesso Title ID non garantisce la compatibilità di altri file.

| 3DS | SHA-256 | Patcher.html / IPS |
|---|---|---|
| Shingeki no Kyojin: Jinrui Saigo no Tsubasa | 7a570039 | Patcher.html / IPS |
| Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN | 7e3bc306 | Patcher.html / IPS |
| Shingeki no Kyojin 2: Future Coordinates | 45ed50c9 | Patcher.html / IPS |
| Shingeki no Kyojin 2: Future Coordinates | e875ec67 | Solo IPS |

- Inizio provato su Windows con Citra Nightly 2104 diagnostico e Vulkan. Android, MMJ, Azahar e OpenGL da verificare. Non installare su 3DS reale.

[SHA-256](https://github.com/YanSGod/AoT-3DS-Rendering-Fix#sha-256)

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
