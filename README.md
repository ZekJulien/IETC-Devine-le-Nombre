# Devine le Nombre — v1-renderer

> Projet Electron — BAC2 Informatique | IETC  
> Cours : Projet de développement SGBD — Nicolas W.

---

## Contexte

Ce projet combine deux cours :

- **Projet de développement Web (Kamal B.)** — JavaScript, manipulation du DOM, `addEventListener`, `keydown`, `createElement`, `classList`, `Math.random`
- **Projet de développement SGBD (Nicolas W.)** — Architecture Electron, Main / Renderer / Preload, `contextBridge`, IPC, persistance Node.js

L'objectif n'est pas juste de faire tourner une app — c'est de **comprendre pourquoi Electron est structuré ainsi**, et de le démontrer à travers deux versions du même projet.

---

## L'application

Une application desktop dans laquelle :

1. L'app choisit un nombre mystère entre **1 et 100**
2. L'utilisateur saisit un nombre et appuie sur `Entrée` ou clique sur **Valider**
3. L'app répond : *Trop grand*, *Trop petit* ou *Bravo ! Trouvé en X essais*
4. L'historique des tentatives s'affiche dynamiquement dans le DOM
5. Un bouton **Nouvelle partie** remet tout à zéro

---

## Architecture

```
src/
  main/
    index.js                          ← crée la fenêtre, aucun ipcMain
  preload/
    index.js                          ← vide, n'expose rien
  renderer/
    index.html                        ← un seul <script type="module">
    main.js                           ← point d'entrée, importe et orchestre
    components/game/
      game.template.js                ← export getGameTemplate()
      game.component.js               ← export initGameComponent()
      game.css
```

### Flux de chargement

```
index.html
  └── main.js  (type="module")
        ├── import getGameTemplate    ← injecte le HTML dans le DOM
        └── import initGameComponent  ← branche les event listeners
```

---

## Règles de cette version

| Règle | Détail |
|---|---|
| Nombre mystère | Généré avec `Math.floor(Math.random() * 100) + 1` **dans le renderer** |
| Comparaison | Faite **dans le renderer** |
| `main.js` (Electron) | Crée uniquement la fenêtre — aucun `ipcMain` |
| `preload.js` | N'expose rien — `contextBridge` non utilisé |

---

## Le problème de cette version

Ouvre les DevTools (`F12`) et tape dans la console :

```js
secret
```

Tu vois le nombre mystère. La logique étant dans le renderer, elle est **entièrement accessible** depuis le navigateur. N'importe qui peut tricher.

C'est exactement ce que la **v2-ipc** résout en déplaçant la logique dans le processus `main`.

---

## Lancer le projet

```bash
npm install
npm start
```

---

## Ce que cette version démontre

- Manipulation du DOM avec `createElement`, `appendChild`, `classList`
- Gestion des événements clavier (`keydown`) et clic
- Compteur d'essais et feedback visuel (rouge / vert)
- Architecture ES Modules dans le renderer (`import` / `export`)
- **Limite de sécurité** du renderer-only : toute variable est exposée dans les DevTools
