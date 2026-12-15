[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Parcheador de ROM sin conexión

[Preguntas y soluciones](#faq) · [Compatibilidad](#compatibility) · [Desinstalación y recuperación](#recovery) · [Causas gráficas](#rendering) · [Problemas conocidos y próximos pasos](#roadmap)

**Solo para emuladores. No lo instales en una consola 3DS.**

- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa** · `00040000000DF800`
- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN** · `0004000000134500`
- **Attack on Titan 2: Future Coordinates** · `00040000001AA200`

[Patcher.html](../Patcher.html) · Elige el juego, abre la ROM y guarda una copia.

## IPS

Cierra el emulador y coloca un IPS como code.ips en la carpeta de usuario. No lo combines con una ROM parcheada.

`load/mods/<Title ID>/code.ips`

- Shingeki no Kyojin: Jinrui Saigo no Tsubasa · [Actualización](../patches/The-Last-Wings-of-Mankind.ips)
- Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN · [Actualización](../patches/The-Last-Wings-of-Mankind-CHAIN.ips)
- Attack on Titan 2: Future Coordinates · [Juego base](../patches/Attack-on-Titan-2-Future-Coordinates-Base.ips) / [Actualización](../patches/Attack-on-Titan-2-Future-Coordinates-Update.ips)

<a name="faq"></a>

## Preguntas y soluciones

- No se puede aplicar. Revisa el juego elegido y usa un archivo sin parchear.
- ¿Sin cambios? Usa un solo método. Para IPS, revisa `load/mods/<Title ID>/code.ips` en la carpeta de usuario y busca «patching code.bin» en el registro. Reinicia sin cargar estados.
- Android no requiere instalar un CIA. Si falta memoria, crea la copia en un PC. Comprueba que el emulador admita IPS.

<a name="compatibility"></a>

## Compatibilidad

- Elige según el ejecutable cargado. Si solo cambian textos o imágenes, sirve el mismo IPS. Solo Future Coordinates tiene IPS para el juego base. La herramienta requiere la estructura probada con actualización integrada. Una actualización aparte puede anular el cambio.

| 3DS | Title ID | IPS |
|---|---|---|
| Shingeki no Kyojin: Jinrui Saigo no Tsubasa | 00040000000DF800 | Actualización |
| Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN | 0004000000134500 | Actualización |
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
