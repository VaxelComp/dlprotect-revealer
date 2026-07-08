# 🔗 dlprotect-revealer

> Récupère automatiquement le lien caché derrière les pages **dl-protect.link / dl-protect.net** et collecte les liens dans une liste copiable.

Disponible en **deux formats** : un script Tampermonkey (userscript) et une **extension Chrome** avec liste persistante.

---

## ✨ Fonctionnalités

- 🔎 **Détection automatique** du lien final dès qu'il apparaît dans la page (via `MutationObserver`).
- 🖱️ **Auto-clic** sur les boutons de vérification (« Continuer », « Débloquer », « Accéder »…).
- 🧹 **Filtrage intelligent** des faux positifs (liens DNS / anti-adblock / captcha / bannières d'avertissement).
- 📋 **Liste persistante** (extension) : chaque lien récupéré s'ajoute à une liste, 1 lien par ligne, prête à copier-coller.
- 🗑️ **Bouton « Vider la liste »** et copie en un clic.
- ♻️ **Déduplication** : pas de doublon dans la liste.

> ⚠️ Le captcha éventuel reste à valider manuellement — l'outil prend le relais juste après.

---

## 📦 Extension Chrome (recommandé)

Le dossier [`chrome-extension/`](chrome-extension) contient une extension **Manifest V3**.

### Installation

1. Ouvre `chrome://extensions`
2. Active le **Mode développeur** (en haut à droite)
3. Clique **« Charger l'extension non empaquetée »**
4. Sélectionne le dossier `chrome-extension/`

### Utilisation

- Ouvre une page dl-protect → le lien est capturé (bandeau vert) et **ajouté à la liste**.
- Clique l'icône de l'extension → popup avec la liste (1 lien / ligne).
- **Copier tout** → tout le presse-papier. **Vider la liste** → remise à zéro.
- La liste survit à la fermeture du navigateur et se met à jour en direct.

---

## 🐒 Userscript Tampermonkey

Alternative légère sans installation d'extension : [`userscript/dlprotect.user.js`](userscript/dlprotect.user.js).

1. Installe [Tampermonkey](https://www.tampermonkey.net/).
2. Ouvre le fichier `dlprotect.user.js` → Tampermonkey propose l'installation.
3. Sur une page dl-protect, un bandeau affiche le lien récupéré avec un bouton **Copier**.

---

## 🗂️ Structure

```
dlprotect-revealer/
├── chrome-extension/
│   ├── manifest.json     # Déclaration MV3
│   ├── content.js        # Capture du lien sur la page
│   ├── popup.html        # Interface (liste + boutons)
│   └── popup.js          # Logique du popup
└── userscript/
    └── dlprotect.user.js # Version Tampermonkey
```

---

## ⚙️ Comment ça marche

dl-protect ne stocke pas le lien final en clair dans l'URL : il est résolu côté serveur **après** la vérification (captcha). L'outil ne « devine » donc rien — il observe la page et récupère le lien **au moment où dl-protect l'affiche**, en ignorant les liens parasites (avertissements DNS, boutons de captcha, etc.).

---

## 📝 Licence

[MIT](LICENSE)

---

## ⚠️ Avertissement

Cet outil est fourni à des fins pédagogiques et de confort personnel (éviter les pages de redirection publicitaires). Respecte les conditions d'utilisation des sites que tu visites ainsi que les droits d'auteur applicables au contenu auquel tu accèdes.
