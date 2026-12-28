[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Attack on Titan · Parches para emuladores 3DS

Gráficos, texto, voces y fluidez. Comprueba el juego y la versión.

## Elige tu juego · [v1.1.0](https://github.com/YanSGod/AoT-3DS-Patches/releases/tag/v1.1.0)

**Solo para emuladores. No lo instales en una consola 3DS.**

- [Shingeki no Kyojin: Jinrui Saigo no Tsubasa ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Wings-3DS.zip) · `00040000000DF800` · Brillos en la cara · Líneas entre letras (Actualización) — La herramienta comprueba el ID del juego. Los IPS existentes siguen siendo válidos.
- [Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Wings-CHAIN-3DS.zip) · `0004000000134500` · Brillos en la cara · Líneas entre letras · 60 FPS
- [Attack on Titan 2: Future Coordinates ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Future-Coordinates-3DS.zip) · `00040000001AA200` · Pantalla negra · Líneas entre letras · 60 FPS
- [Escape from Certain Death ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Escape-from-Certain-Death-3DS.zip) · `00040000001AE100` · Voces y avisos de GPU al iniciar — Es el mismo ZIP de v1.0.0. No hace falta descargarlo de nuevo.

**60 FPS · Patcher.html** · Los vídeos conservan su ritmo original en el modo de 60 FPS. La nitidez de texturas y la opción de omitir la calibración del botón deslizante Pro están desactivadas por defecto. Ejecuta la copia al 100 % sin actualizaciones externas ni IPS. Los IPS solo corrigen los gráficos.

[Escape from Certain Death · Guía](../AEVJ/README.md)

## Gráficos y texto · Patcher.html

[Preguntas y soluciones](#faq) · [Compatibilidad](#compatibility) · [Desinstalación y recuperación](#recovery) · [Causas gráficas](#rendering) · [Problemas conocidos y próximos pasos](#roadmap)

## 5× · Citra

La corrección de las líneas entre caracteres a alta resolución funciona en todos los idiomas. Cubre CHAIN y Future Coordinates (juego base y actualización) y la primera entrega (solo actualización). Usa un único IPS combinado.

![5× · Citra](glyphs.png)

Ambas capturas usan una resolución interna de 5×. Compara los bordes sobre las flechas antes (izquierda) y después (derecha). La fuente y el espaciado se mantienen.

- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa** · `00040000000DF800`
- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN** · `0004000000134500`
- **Attack on Titan 2: Future Coordinates** · `00040000001AA200`

¿Se desplaza la cara en Future Coordinates? Activa Accurate Multiplication en los ajustes del juego en Azahar. Probado solo en Windows. [Guía para Android](https://yansgod.github.io/AoT-3DS-Patches/azahar.html?lang=es)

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

- Inicio probado en Windows con Citra Nightly 2104 y Vulkan. Con Azahar 2127.1.1 y OpenGL, las versiones actualizadas en chino de CHAIN y Future Coordinates marcaron 30 FPS en la introducción y 60 FPS en los menús. Android y MMJ sin probar. Solo para emuladores.

<a name="recovery"></a>

## Desinstalación y recuperación

- Cierra el emulador y guarda una copia de tus partidas. Abre la ROM original y conserva la modificada hasta confirmar que funciona.
- Para IPS, mueve solo el code.ips añadido fuera de mods. Restaura el anterior si lo había. Reinicia y carga la partida desde el juego. Conserva la carpeta de partidas.

<a name="rendering"></a>

## Causas gráficas

- En el primer juego y CHAIN, el filtro de reducción del resplandor produce bloques en la cara de Eren. El filtrado lineal conserva el brillo.
- En la secuela, el búfer de profundidad anterior puede ocultar la escena. Se desvincula en el pase auxiliar y se restaura en el principal.

[research.md](https://github.com/YanSGod/AoT-3DS-Patches/blob/main/docs/research.md)

<a name="roadmap"></a>

## Problemas conocidos y próximos pasos

- Puede quedar neblina a contraluz. En emuladores no reconocidos se mantiene el renderizado original. Faltan pruebas en misiones posteriores.
- Falta comprobar el combate, la sincronización de audio y la calibración. Indica escena, versión, GPU, resolución y método. No adjuntes juegos ni partidas.

[Informar de un error](https://github.com/YanSGod/AoT-3DS-Patches/issues/new/choose)
