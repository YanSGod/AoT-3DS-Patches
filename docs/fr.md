[English](en.md) · [简体中文](zh-Hans.md) · [繁體中文](zh-Hant.md) · [日本語](ja.md) · [한국어](ko.md) · [Español](es.md) · [Português (Brasil)](pt-BR.md) · [Français](fr.md) · [Deutsch](de.md) · [Italiano](it.md) · [Bahasa Indonesia](id.md)

# Correctif de ROM hors ligne

[Questions et dépannage](#faq) · [Compatibilité](#compatibility) · [Désinstallation et restauration](#recovery) · [Origine des défauts graphiques](#rendering) · [Problèmes connus et feuille de route](#roadmap)

**Le SHA-256 du fichier doit correspondre à celui indiqué. Réservé aux émulateurs. Ne pas installer sur une console 3DS.**

- **Attack on Titan : The Last Wings of Mankind** · `00040000000DF800`
- **Attack on Titan : The Last Wings of Mankind CHAIN** · `0004000000134500`
- **Attack on Titan 2 : Future Coordinates** · `00040000001AA200`

1. [Patcher.html](../Patcher.html) → **Choisir la ROM**  (.3ds / .cci)
2. Choisissez votre fichier. Le traitement reste local. Enregistrez une copie séparée et gardez l’original.
3. Vérification → **Enregistrer la copie corrigée**
4. Lancez la copie sans IPS. Pour annuler, ouvrez l’original. Testé avec Vulkan sur Citra pour Windows. Android non testé.

## IPS

Vous pouvez aussi vérifier le SHA-256, fermer l’émulateur et placer le fichier IPS correspondant dans son dossier utilisateur. Ne cumulez pas les deux méthodes.

`load/mods/<Title ID>/code.ips`

- Attack on Titan : The Last Wings of Mankind · SHA-256 [7a570039](../patches/The-Last-Wings-of-Mankind.ips)
- Attack on Titan : The Last Wings of Mankind CHAIN · SHA-256 [7e3bc306](../patches/The-Last-Wings-of-Mankind-CHAIN.ips)
- Attack on Titan 2 : Future Coordinates · SHA-256 [45ed50c9](../patches/Attack-on-Titan-2-Future-Coordinates-45ed50c9.ips) / [e875ec67](../patches/Attack-on-Titan-2-Future-Coordinates-e875ec67.ips)

⚠ Fichier incompatible, modifié ou déjà corrigé. Vérifiez l’édition. Échec de lecture ou de vérification. Essayez un navigateur récent sur ordinateur.

[SHA-256](../README.md#sha-256) · [IPS](../README.md#ips)

<a name="faq"></a>

## Questions et dépannage

- Fichier refusé ? Vérifiez le SHA-256 complet du .3ds ou .cci original. Évitez une seconde application ou le renommage d’un CIA.
- Aucun effet ? Gardez une seule méthode. Pour IPS, vérifiez `load/mods/<Title ID>/code.ips` dans le dossier utilisateur et cherchez « patching code.bin » dans le journal. Redémarrez sans charger d’état.
- Android ne nécessite aucune installation CIA. En cas de mémoire insuffisante, créez la copie sur PC. Vérifiez la prise en charge IPS.

<a name="compatibility"></a>

## Compatibilité

- Seuls les 8 premiers caractères du SHA-256 original figurent ici. Comparez les 64. Un Title ID identique ne garantit rien pour les autres fichiers.

| 3DS | SHA-256 | Patcher.html / IPS |
|---|---|---|
| Attack on Titan : The Last Wings of Mankind | 7a570039 | Patcher.html / IPS |
| Attack on Titan : The Last Wings of Mankind CHAIN | 7e3bc306 | Patcher.html / IPS |
| Attack on Titan 2 : Future Coordinates | 45ed50c9 | Patcher.html / IPS |
| Attack on Titan 2 : Future Coordinates | e875ec67 | IPS uniquement |

- Début testé sous Windows avec Citra Nightly 2104 de diagnostic et Vulkan. Android, MMJ, Azahar et OpenGL restent à vérifier. Ne pas installer sur une vraie 3DS.

[SHA-256](https://github.com/YanSGod/AoT-3DS-Rendering-Fix#sha-256)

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
