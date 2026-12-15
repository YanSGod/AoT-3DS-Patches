[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Aplicador de patches offline

[Perguntas e soluções](#faq) · [Compatibilidade](#compatibility) · [Remoção e restauração](#recovery) · [Causas das falhas gráficas](#rendering) · [Problemas conhecidos e planos](#roadmap)

**O SHA-256 do arquivo deve corresponder ao indicado. Uso exclusivo em emuladores. Não instale no console 3DS.**

- **Attack on Titan: Last Wings of Humanity** · `00040000000DF800`
- **Attack on Titan: Last Wings of Humanity CHAIN** · `0004000000134500`
- **Attack on Titan 2: Future Coordinates** · `00040000001AA200`

1. [Patcher.html](../Patcher.html) → **Escolher ROM**  (.3ds / .cci)
2. Selecione seu arquivo. O processamento é local. Salve uma cópia separada e mantenha o original.
3. Verificando → **Salvar cópia corrigida**
4. Abra a cópia sem IPS. Para desfazer, abra o original. Testado no Citra para Windows com Vulkan. Android ainda não testado.

## IPS

Outra opção é conferir o SHA-256, fechar o emulador e colocar o IPS correspondente na pasta do usuário. Não combine os métodos.

`load/mods/<Title ID>/code.ips`

- Attack on Titan: Last Wings of Humanity · SHA-256 [7a570039](../patches/The-Last-Wings-of-Mankind.ips)
- Attack on Titan: Last Wings of Humanity CHAIN · SHA-256 [7e3bc306](../patches/The-Last-Wings-of-Mankind-CHAIN.ips)
- Attack on Titan 2: Future Coordinates · SHA-256 [45ed50c9](../patches/Attack-on-Titan-2-Future-Coordinates-45ed50c9.ips) / [e875ec67](../patches/Attack-on-Titan-2-Future-Coordinates-e875ec67.ips)

⚠ Arquivo incompatível, modificado ou já corrigido. Confira a versão. Falha na leitura ou verificação. Tente um navegador atualizado no computador.

[SHA-256](../README.md#sha-256) · [IPS](../README.md#ips)

<a name="faq"></a>

## Perguntas e soluções

- Arquivo recusado? Confira o SHA-256 completo do .3ds ou .cci original. Não reaplique o patch nem troque a extensão de um CIA.
- Nada mudou? Use só um método. Para IPS, confira `load/mods/<Title ID>/code.ips` na pasta do usuário e procure “patching code.bin” no log. Reinicie sem carregar estados.
- O Android dispensa a instalação de CIA. Se faltar memória, crie a cópia no PC. Verifique se o emulador aceita IPS.

<a name="compatibility"></a>

## Compatibilidade

- A tabela mostra os 8 primeiros caracteres do SHA-256 original. Compare os 64. Mesmo Title ID não garante compatibilidade com outros arquivos.

| 3DS | SHA-256 | Patcher.html / IPS |
|---|---|---|
| Attack on Titan: Last Wings of Humanity | 7a570039 | Patcher.html / IPS |
| Attack on Titan: Last Wings of Humanity CHAIN | 7e3bc306 | Patcher.html / IPS |
| Attack on Titan 2: Future Coordinates | 45ed50c9 | Patcher.html / IPS |
| Attack on Titan 2: Future Coordinates | e875ec67 | Somente IPS |

- Início testado no Windows com Citra Nightly 2104 de diagnóstico e Vulkan. Android, MMJ, Azahar e OpenGL ainda sem validação. Não instale no 3DS físico.

[SHA-256](https://github.com/YanSGod/AoT-3DS-Rendering-Fix#sha-256)

<a name="recovery"></a>

## Remoção e restauração

- Feche o emulador e faça backup das partidas. Abra a ROM original e guarde a cópia corrigida até confirmar o funcionamento.
- Para IPS, mova apenas o code.ips adicionado para fora de mods. Restaure o anterior se houver. Reinicie e carregue a partida pelo jogo. Preserve a pasta de saves.

<a name="rendering"></a>

## Causas das falhas gráficas

- No primeiro jogo e em CHAIN, o filtro de redução do brilho cria blocos no rosto de Eren. A filtragem linear mantém o brilho.
- Na sequência, o buffer de profundidade anterior pode ocultar a cena. O patch o desvincula na etapa auxiliar e o restaura na principal.

[research.md](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/blob/main/docs/research.md)

<a name="roadmap"></a>

## Problemas conhecidos e planos

- Pode haver névoa contra a luz. Emuladores não reconhecidos mantêm a renderização original. Missões posteriores ainda sem validação.
- Vamos testar IPS no Android, Azahar no PC, OpenGL e outras missões. Informe cena, versão do emulador, GPU, resolução e método. Não envie jogos nem saves.

[GitHub Issues](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose)
