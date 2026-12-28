[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Attack on Titan · Patches para emuladores de 3DS

Gráficos, texto, vozes e taxa de quadros. Confira o jogo e a versão.

## Escolha o jogo · [v1.1.0](https://github.com/YanSGod/AoT-3DS-Patches/releases/tag/v1.1.0)

**Uso exclusivo em emuladores. Não instale no console 3DS.**

- [Attack on Titan: Last Wings of Humanity ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Wings-3DS.zip) · `00040000000DF800` · Manchas no rosto · Linhas entre letras (Atualização) — A ferramenta confere o ID do jogo. Os arquivos IPS existentes continuam válidos.
- [Attack on Titan: Last Wings of Humanity CHAIN ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Wings-CHAIN-3DS.zip) · `0004000000134500` · Manchas no rosto · Linhas entre letras · 60 FPS
- [Attack on Titan 2: Future Coordinates ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Future-Coordinates-3DS.zip) · `00040000001AA200` · Tela preta · Linhas entre letras · 60 FPS
- [Escape from Certain Death ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Patches/releases/download/v1.1.0/Escape-from-Certain-Death-3DS.zip) · `00040000001AE100` · Vozes e avisos de GPU ao iniciar — O ZIP é o mesmo da v1.0.0. Não é necessário baixar de novo.

**60 FPS · Patcher.html** · Os vídeos mantêm o ritmo original no modo de 60 FPS. A nitidez das texturas e a opção de pular a calibração do Circle Pad Pro vêm desativadas. Execute a cópia a 100% sem atualizações externas nem IPS. O IPS só corrige os gráficos.

[Escape from Certain Death · Guia](../AEVJ/README.md)

## Gráficos e texto · Patcher.html

[Perguntas e soluções](#faq) · [Compatibilidade](#compatibility) · [Remoção e restauração](#recovery) · [Causas das falhas gráficas](#rendering) · [Problemas conhecidos e planos](#roadmap)

## 5× · Citra

A correção das linhas entre caracteres em alta resolução vale para todos os idiomas. Abrange CHAIN e Future Coordinates (jogo base e atualização) e o primeiro jogo (somente atualização). Use um único IPS combinado.

![5× · Citra](glyphs.png)

As duas imagens usam resolução interna de 5×. Compare as bordas acima das setas antes (esquerda) e depois (direita). A fonte e o espaçamento permanecem iguais.

- **Attack on Titan: Last Wings of Humanity** · `00040000000DF800`
- **Attack on Titan: Last Wings of Humanity CHAIN** · `0004000000134500`
- **Attack on Titan 2: Future Coordinates** · `00040000001AA200`

Rosto desalinhado em Future Coordinates? Ative Accurate Multiplication nas configurações do jogo no Azahar. Testado apenas no Windows. [Guia para Android](https://yansgod.github.io/AoT-3DS-Patches/azahar.html?lang=pt-BR)

[Patcher.html](../Patcher.html) · Escolha o jogo e abra um .3ds ou .cci descriptografado. Salve a cópia corrigida ou code.ips.

## IPS

Feche o emulador e coloque um IPS como code.ips na pasta do usuário. Não combine com uma ROM corrigida.

`load/mods/<Title ID>/code.ips`

- Attack on Titan: Last Wings of Humanity · [Jogo base](../patches/The-Last-Wings-of-Mankind-Base.ips) / [Atualização](../patches/The-Last-Wings-of-Mankind-Update.ips)
- Attack on Titan: Last Wings of Humanity CHAIN · [Jogo base](../patches/The-Last-Wings-of-Mankind-CHAIN-Base.ips) / [Atualização](../patches/The-Last-Wings-of-Mankind-CHAIN-Update.ips)
- Attack on Titan 2: Future Coordinates · [Jogo base](../patches/Attack-on-Titan-2-Future-Coordinates-Base.ips) / [Atualização](../patches/Attack-on-Titan-2-Future-Coordinates-Update.ips)

<a name="faq"></a>

## Perguntas e soluções

- Confira o jogo selecionado e use um arquivo sem patch.
- Nada mudou? Use só um método. Para IPS, confira `load/mods/<Title ID>/code.ips` na pasta do usuário e procure “patching code.bin” no log. Reinicie sem carregar estados.
- O Android dispensa a instalação de CIA. Se faltar memória, crie a cópia no PC. Verifique se o emulador aceita IPS.

<a name="compatibility"></a>

## Compatibilidade

- Testamos o jogo base japonês e uma atualização de cada título. Traduções com o mesmo executável podem usar o mesmo IPS. Uma atualização separada pode ter prioridade. Use o IPS do programa ativo.

| 3DS | Title ID | IPS |
|---|---|---|
| Attack on Titan: Last Wings of Humanity | 00040000000DF800 | Jogo base / Atualização |
| Attack on Titan: Last Wings of Humanity CHAIN | 0004000000134500 | Jogo base / Atualização |
| Attack on Titan 2: Future Coordinates | 00040000001AA200 | Jogo base / Atualização |

- Início testado no Windows com Citra Nightly 2104 e Vulkan. No Azahar 2127.1.1 com OpenGL, as versões atualizadas em chinês de CHAIN e Future Coordinates marcaram 30 FPS na abertura e 60 FPS nos menus. Android e MMJ ainda sem testes. Só para emuladores.

<a name="recovery"></a>

## Remoção e restauração

- Feche o emulador e faça backup das partidas. Abra a ROM original e guarde a cópia corrigida até confirmar o funcionamento.
- Para IPS, mova apenas o code.ips adicionado para fora de mods. Restaure o anterior se houver. Reinicie e carregue a partida pelo jogo. Preserve a pasta de saves.

<a name="rendering"></a>

## Causas das falhas gráficas

- No primeiro jogo e em CHAIN, o filtro de redução do brilho cria blocos no rosto de Eren. A filtragem linear mantém o brilho.
- Na sequência, o buffer de profundidade anterior pode ocultar a cena. O patch o desvincula na etapa auxiliar e o restaura na principal.

[research.md](https://github.com/YanSGod/AoT-3DS-Patches/blob/main/docs/research.md)

<a name="roadmap"></a>

## Problemas conhecidos e planos

- Pode haver névoa contra a luz. Emuladores não reconhecidos mantêm a renderização original. Missões posteriores ainda sem validação.
- Falta verificar o combate, a sincronização do áudio e a calibração. Informe cena, versão, GPU, resolução e método. Não envie jogos nem saves.

[Relatar erro](https://github.com/YanSGod/AoT-3DS-Patches/issues/new/choose)
