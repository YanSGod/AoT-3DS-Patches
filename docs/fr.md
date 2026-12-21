[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Attack on Titan · Correctifs pour émulateurs 3DS

Graphismes, texte, voix et fluidité. Vérifiez le jeu et sa version.

## Choisissez votre jeu

**Réservé aux émulateurs. Ne pas installer sur une console 3DS.**

- [Attack on Titan : The Last Wings of Mankind ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-3DS.zip) · `00040000000DF800` · Taches lumineuses sur le visage · Traits entre les lettres (Mise à jour) → `Patcher.html`
- [Attack on Titan : The Last Wings of Mankind CHAIN ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Wings-CHAIN-3DS.zip) · `0004000000134500` · Taches lumineuses sur le visage · Traits entre les lettres → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/CHAIN-60FPS.zip)
- [Attack on Titan 2 : Future Coordinates ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Future-Coordinates-3DS.zip) · `00040000001AA200` · Écran noir · Traits entre les lettres → `Patcher.html` · [60 FPS β ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/fps60-beta.1/MNZ-60FPS.zip)
- [Escape from Certain Death ↓ ZIP](https://github.com/YanSGod/AoT-3DS-Rendering-Fix/releases/download/v0.3.1-beta/Escape-from-Certain-Death-3DS.zip) · `00040000001AE100` · Voix et alertes GPU au démarrage → `JFS.html`

**[60 FPS β](../FPS60/README.md)** · Réservé aux versions de test chinoises indiquées, déjà corrigées. Vitesse à 100 %.

[JFS.html · Escape from Certain Death · EN / 中文](../JFS/README.md)

## Graphismes et texte · Patcher.html

[Questions et dépannage](#faq) · [Compatibilité](#compatibility) · [Désinstallation et restauration](#recovery) · [Origine des défauts graphiques](#rendering) · [Problèmes connus et feuille de route](#roadmap)

## 5× · Citra

La correction des traits entre les caractères en haute résolution concerne toutes les langues. Elle couvre CHAIN et Future Coordinates (jeu de base et mise à jour) et le premier jeu (mise à jour uniquement). Utilisez un seul IPS combiné.

![5× · Citra](glyphs.png)

Les deux images utilisent une résolution interne de 5×. Comparez les bords au-dessus des flèches avant (à gauche) et après (à droite). La police et l’espacement restent identiques.

- **Attack on Titan : The Last Wings of Mankind** · `00040000000DF800`
- **Attack on Titan : The Last Wings of Mankind CHAIN** · `0004000000134500`
- **Attack on Titan 2 : Future Coordinates** · `00040000001AA200`

[Patcher.html](../Patcher.html) · Choisissez le jeu, ouvrez un fichier .3ds ou .cci déchiffré et enregistrez la copie corrigée ou code.ips.

## IPS

Fermez l’émulateur et placez un IPS nommé code.ips dans le dossier utilisateur. Ne le combinez pas avec une ROM corrigée.

`load/mods/<Title ID>/code.ips`

- Attack on Titan : The Last Wings of Mankind · [Jeu de base](../patches/The-Last-Wings-of-Mankind-Base.ips) / [Mise à jour](../patches/The-Last-Wings-of-Mankind-Update.ips)
- Attack on Titan : The Last Wings of Mankind CHAIN · [Jeu de base](../patches/The-Last-Wings-of-Mankind-CHAIN-Base.ips) / [Mise à jour](../patches/The-Last-Wings-of-Mankind-CHAIN-Update.ips)
- Attack on Titan 2 : Future Coordinates · [Jeu de base](../patches/Attack-on-Titan-2-Future-Coordinates-Base.ips) / [Mise à jour](../patches/Attack-on-Titan-2-Future-Coordinates-Update.ips)

<a name="faq"></a>

## Questions et dépannage

- Vérifiez le jeu choisi et utilisez un fichier sans correctif.
- Aucun effet ? Gardez une seule méthode. Pour IPS, vérifiez `load/mods/<Title ID>/code.ips` dans le dossier utilisateur et cherchez « patching code.bin » dans le journal. Redémarrez sans charger d’état.
- Android ne nécessite aucune installation CIA. En cas de mémoire insuffisante, créez la copie sur PC. Vérifiez la prise en charge IPS.

<a name="compatibility"></a>

## Compatibilité

- Essais sur le jeu de base japonais et une mise à jour par titre. Les traductions gardant le même programme partagent l’IPS. Une mise à jour séparée peut avoir priorité. Choisissez l’IPS du programme chargé.

| 3DS | Title ID | IPS |
|---|---|---|
| Attack on Titan : The Last Wings of Mankind | 00040000000DF800 | Jeu de base / Mise à jour |
| Attack on Titan : The Last Wings of Mankind CHAIN | 0004000000134500 | Jeu de base / Mise à jour |
| Attack on Titan 2 : Future Coordinates | 00040000001AA200 | Jeu de base / Mise à jour |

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
