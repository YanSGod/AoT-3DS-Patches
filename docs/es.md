[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Attack on Titan · Parches para emuladores 3DS

Gráficos, texto, voces y fluidez. Comprueba el juego y la versión.

## Elige tu juego

**Solo para emuladores. No lo instales en una consola 3DS.**

- [Shingeki no Kyojin: Jinrui Saigo no Tsubasa ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-3DS.zip) · `00040000000DF800` · Brillos en la cara · Líneas entre letras (Actualización) → `Patcher.html`
- [Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-CHAIN-3DS.zip) · `0004000000134500` · Brillos en la cara · Líneas entre letras → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/CHAIN-60FPS.zip)
- [Attack on Titan 2: Future Coordinates ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Future-Coordinates-3DS.zip) · `00040000001AA200` · Pantalla negra · Líneas entre letras → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/MNZ-60FPS.zip)
- [Escape from Certain Death ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Escape-from-Certain-Death-3DS.zip) · `00040000001AE100` · Voces y avisos de GPU al iniciar → `JFS.html`

**[60 FPS β](../FPS60/README.md)** · Solo para las versiones de prueba en chino indicadas. Incluyen los arreglos gráficos. Usa velocidad del 100 %.

[JFS.html · Escape from Certain Death · EN / 中文](../JFS/README.md)

## Gráficos y texto · Patcher.html

[Preguntas y soluciones](#faq) · [Compatibilidad](#compatibility) · [Desinstalación y recuperación](#recovery) · [Causas gráficas](#rendering) · [Problemas conocidos y próximos pasos](#roadmap)

## 5× · Citra

La corrección de las líneas entre caracteres a alta resolución funciona en todos los idiomas. Cubre CHAIN y Future Coordinates (juego base y actualización) y la primera entrega (solo actualización). Usa un único IPS combinado.

![5× · Citra](glyphs.png)

Ambas capturas usan una resolución interna de 5×. Compara los bordes sobre las flechas antes (izquierda) y después (derecha). La fuente y el espaciado se mantienen.

- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa** · `00040000000DF800`
- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN** · `0004000000134500`
- **Attack on Titan 2: Future Coordinates** · `00040000001AA200`

[Patcher.html](../Patcher.html) · Elige el juego y abre un .3ds o .cci descifrado. Guarda una copia corregida o code.ips.

## IPS

Cierra el emulador y coloca un IPS como code.ips en la carpeta de usuario. No lo combines con una ROM parcheada.

`load/mods/<Title ID>/code.ips`

- Shingeki no Kyojin: Jinrui Saigo no Tsubasa · [Juego base](../patches/The-Last-Wings-of-Mankind-Base.ips) / [Actualización](../patches/The-Last-Wings-of-Mankind-Update.ips)
- Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN · [Juego base](../patches/The-Last-Wings-of-Mankind-CHAIN-Base.ips) / [Actualización](../patches/The-Last-Wings-of-Mankind-CHAIN-Update.ips)
- Attack on Titan 2: Future Coordinates · [Juego base](../patches/Attack-on-Titan-2-Future-Coordinates-Base.ips) / [Actualización](../patches/Attack-on-Titan-2-Future-Coordinates-Update.ips)

<a name="faq"></a>

## Preguntas y soluciones

- No se puede aplicar. Revisa el juego elegido y usa un archivo sin parchear.
- ¿Sin cambios? Usa un solo método. Para IPS, revisa `load/mods/<Title ID>/code.ips` en la carpeta de usuario y busca «patching code.bin» en el registro. Reinicia sin cargar estados.
- Android no requiere instalar un CIA. Si falta memoria, crea la copia en un PC. Comprueba que el emulador admita IPS.

<a name="compatibility"></a>

## Compatibilidad

- Probamos el juego base japonés y una actualización de cada título. Las traducciones con el mismo ejecutable comparten IPS. Una actualización aparte puede tener prioridad. Usa el IPS del programa activo.

| 3DS | Title ID | IPS |
|---|---|---|
| Shingeki no Kyojin: Jinrui Saigo no Tsubasa | 00040000000DF800 | Juego base / Actualización |
| Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN | 0004000000134500 | Juego base / Actualización |
| Attack on Titan 2: Future Coordinates | 00040000001AA200 | Juego base / Actualización |

- Inicio probado en Windows con Citra Nightly 2104 de diagnóstico y Vulkan. Android, MMJ, Azahar y OpenGL sin verificar. No instalar en una 3DS real.

<a name="recovery"></a>

## Desinstalación y recuperación

- Cierra el emulador y guarda una copia de tus partidas. Abre la ROM original y conserva la modificada hasta confirmar que funciona.
- Para IPS, mueve solo el code.ips añadido fuera de mods. Restaura el anterior si lo había. Reinicia y carga la partida desde el juego. Conserva la carpeta de partidas.

<a name="rendering"></a>

## Causas gráficas

- En el primer juego y CHAIN, el filtro de reducción del resplandor produce bloques en la cara de Eren. El filtrado lineal conserva el brillo.
- En la secuela, el búfer de profundidad anterior puede ocultar la escena. Se desvincula en el pase auxiliar y se restaura en el principal.

[research.md](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/blob/main/docs/research.md)

<a name="roadmap"></a>

## Problemas conocidos y próximos pasos

- Puede quedar neblina a contraluz. En emuladores no reconocidos se mantiene el renderizado original. Faltan pruebas en misiones posteriores.
- Probaremos IPS en Android, Azahar para PC, OpenGL y más misiones. Indica escena, versión del emulador, GPU, resolución y método. No adjuntes juegos ni partidas.

[GitHub Issues](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose)
