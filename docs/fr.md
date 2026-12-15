[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Correctif de ROM hors ligne

[Questions et dépannage](#faq) · [Compatibilité](#compatibility) · [Désinstallation et restauration](#recovery) · [Origine des défauts graphiques](#rendering) · [Problèmes connus et feuille de route](#roadmap)

**Réservé aux émulateurs. Ne pas installer sur une console 3DS.**

- **Attack on Titan : The Last Wings of Mankind** · `00040000000DF800`
- **Attack on Titan : The Last Wings of Mankind CHAIN** · `0004000000134500`
- **Attack on Titan 2 : Future Coordinates** · `00040000001AA200`

[Patcher.html](../Patcher.html) · Choisissez le jeu, ouvrez la ROM et enregistrez une copie.

## IPS

Fermez l’émulateur et placez un IPS nommé code.ips dans le dossier utilisateur. Ne le combinez pas avec une ROM corrigée.

`load/mods/<Title ID>/code.ips`

- Attack on Titan : The Last Wings of Mankind · [IPS](../patches/The-Last-Wings-of-Mankind.ips)
- Attack on Titan : The Last Wings of Mankind CHAIN · [IPS](../patches/The-Last-Wings-of-Mankind-CHAIN.ips)
- Attack on Titan 2 : Future Coordinates · [Original](../patches/Attack-on-Titan-2-Future-Coordinates-Original.ips) / [Modifié](../patches/Attack-on-Titan-2-Future-Coordinates-Modified.ips)

<a name="faq"></a>

## Questions et dépannage

- Vérifiez le jeu choisi et utilisez un fichier sans correctif.
- Aucun effet ? Gardez une seule méthode. Pour IPS, vérifiez `load/mods/<Title ID>/code.ips` dans le dossier utilisateur et cherchez « patching code.bin » dans le journal. Redémarrez sans charger d’état.
- Android ne nécessite aucune installation CIA. En cas de mémoire insuffisante, créez la copie sur PC. Vérifiez la prise en charge IPS.

<a name="compatibility"></a>

## Compatibilité

- Pour Future Coordinates, utilisez l’IPS Original avec le programme d’origine. L’autre IPS et l’outil ciblent uniquement le programme modifié testé.

| 3DS | Title ID | ROM / IPS |
|---|---|---|
| Attack on Titan : The Last Wings of Mankind | 00040000000DF800 | Patcher.html / IPS |
| Attack on Titan : The Last Wings of Mankind CHAIN | 0004000000134500 | Patcher.html / IPS |
| Attack on Titan 2 : Future Coordinates | 00040000001AA200 | Patcher.html / IPS |

- Début testé sous Windows avec Citra Nightly 2104 de diagnostic et Vulkan. Android, MMJ, Azahar et OpenGL restent à vérifier. Ne pas installer sur une vraie 3DS.

<a name="recovery"></a>

## Désinstallation et restauration

- Fermez l’émulateur et sauvegardez vos parties ailleurs. Lancez la ROM d’origine et gardez la copie corrigée jusqu’à confirmation.
- Pour IPS, sortez de mods uniquement le code.ips ajouté. Restaurez le précédent si nécessaire. Redémarrez et chargez la partie depuis le jeu. Conservez les sauvegardes.

<a name="rendering"></a>

## Origine des défauts graphiques

- Dans le premier jeu et CHAIN, le filtre de réduction du halo crée des blocs sur le visage d’Eren. Le filtrage linéaire préserve le halo.
- Dans la suite, un ancien tampon de profondeur peut masquer la scène. Le correctif le détache pour la passe auxiliaire et le rétablit pour la passe principale.

[research.md](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/blob/main/docs/research.md)

<a name="roadmap"></a>

## Problèmes connus et feuille de route

- Un voile reste possible à contre-jour. Les émulateurs non reconnus conservent le rendu initial. Les missions suivantes restent à vérifier.
- Prochains essais sur Android avec IPS, Azahar sur PC, OpenGL et les missions suivantes. Précisez scène, version, GPU, résolution et méthode sans joindre de jeu ni de sauvegarde.

[GitHub Issues](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/issues/new/choose)
