[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Parcheador de ROM sin conexión

[Preguntas y soluciones](#faq) · [Compatibilidad](#compatibility) · [Desinstalación y recuperación](#recovery) · [Causas gráficas](#rendering) · [Problemas conocidos y próximos pasos](#roadmap)

**El SHA-256 del archivo debe coincidir. Solo para emuladores. No lo instales en una consola 3DS.**

- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa** · `00040000000DF800`
- **Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN** · `0004000000134500`
- **Attack on Titan 2: Future Coordinates** · `00040000001AA200`

1. [Patcher.html](../Patcher.html) → **Elegir ROM**  (.3ds / .cci)
2. Elige tu archivo. Se procesa en este dispositivo. Guarda la copia por separado y conserva el original.
3. Verificando → **Guardar copia parcheada**
4. Abre la copia sin IPS. Para deshacer los cambios, vuelve al original. Probado en Citra para Windows con Vulkan. Android sin verificar.

## IPS

Otra opción es verificar el SHA-256, cerrar el emulador y colocar el IPS correspondiente en su carpeta de usuario. No combines ambos métodos.

`load/mods/<Title ID>/code.ips`

- Shingeki no Kyojin: Jinrui Saigo no Tsubasa · SHA-256 [7a570039](../patches/The-Last-Wings-of-Mankind.ips)
- Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN · SHA-256 [7e3bc306](../patches/The-Last-Wings-of-Mankind-CHAIN.ips)
- Attack on Titan 2: Future Coordinates · SHA-256 [45ed50c9](../patches/Attack-on-Titan-2-Future-Coordinates-45ed50c9.ips) / [e875ec67](../patches/Attack-on-Titan-2-Future-Coordinates-e875ec67.ips)

⚠ Archivo incompatible, modificado o ya parcheado. Comprueba la edición. Error de lectura o verificación. Prueba con un navegador de escritorio actualizado.

[SHA-256](../README.md#sha-256) · [IPS](../README.md#ips)

<a name="faq"></a>

## Preguntas y soluciones

- ¿Archivo rechazado? Comprueba el SHA-256 completo del .3ds o .cci original. No apliques el parche dos veces ni cambies la extensión de un CIA.
- ¿Sin cambios? Usa un solo método. Para IPS, revisa `load/mods/<Title ID>/code.ips` en la carpeta de usuario y busca «patching code.bin» en el registro. Reinicia sin cargar estados.
- Android no requiere instalar un CIA. Si falta memoria, crea la copia en un PC. Comprueba que el emulador admita IPS.

<a name="compatibility"></a>

## Compatibilidad

- Se muestran los primeros 8 caracteres del SHA-256 original. Compara los 64. Un Title ID idéntico no garantiza compatibilidad con otros archivos.

| 3DS | SHA-256 | Patcher.html / IPS |
|---|---|---|
| Shingeki no Kyojin: Jinrui Saigo no Tsubasa | 7a570039 | Patcher.html / IPS |
| Shingeki no Kyojin: Jinrui Saigo no Tsubasa CHAIN | 7e3bc306 | Patcher.html / IPS |
| Attack on Titan 2: Future Coordinates | 45ed50c9 | Patcher.html / IPS |
| Attack on Titan 2: Future Coordinates | e875ec67 | Solo IPS |

- Inicio probado en Windows con Citra Nightly 2104 de diagnóstico y Vulkan. Android, MMJ, Azahar y OpenGL sin verificar. No instalar en una 3DS real.

[SHA-256](https://github.com/YanSGod/AoT-3DS-Rendering-Fix#sha-256)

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
