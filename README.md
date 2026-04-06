# Devine le Nombre — v2-ipc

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

1. L'app choisit un nombre mystère (selon la difficulté choisie)
2. L'utilisateur saisit un nombre et appuie sur `Entrée` ou clique sur **Valider**
3. L'app répond : *Trop grand*, *Trop petit* ou *Bravo ! Trouvé en X essais*
4. L'historique des tentatives s'affiche dynamiquement dans le DOM
5. En cas de victoire, le joueur peut sauvegarder son score
6. Un scoreboard affiche les 5 meilleurs scores (persistés en JSON)
7. Un bouton **Nouvelle partie** remet tout à zéro

### Bonus implémentés

- **Limite d'essais** — game over si dépassée
- **Difficulté sélectionnable** — Facile (1–50 / 8 essais), Normal (1–100 / 10 essais), Difficile (1–500 / 15 essais)

---

## Architecture

```
src/
  main/
    index.js                          ← BrowserWindow + registerGameHandlers()
    handlers/game/
      game.handler.js                 ← ipcMain.handle() pour les 4 canaux
    services/game/
      game.service.js                 ← logique pure (secret, check, scores JSON)
  preload/
    index.js                          ← contextBridge.exposeInMainWorld('guessService')
    apis/
      game.api.js                     ← ipcRenderer.invoke() pour les 4 canaux
  renderer/
    index.html                        ← un seul <script type="module">
    main.js                           ← point d'entrée, importe et orchestre
    components/game/
      game.template.js                ← export getGameTemplate()
      game.component.js               ← export initGameComponent()
      game.css
```

### Flux d'un appel IPC

```
renderer (game.component.js)
  └── window.guessService.check(nombre)
        └── preload (game.api.js)
              └── ipcRenderer.invoke('guess:check', nombre)
                    └── main (game.handler.js)
                          └── checkGuess(nombre)  ← game.service.js
                                └── { result, essais, restants }
```

---

## Canaux IPC

| Canal | Sens | Description |
|---|---|---|
| `guess:start` | renderer → main | Démarre une partie, retourne `{ max, maxEssais }` |
| `guess:check` | renderer → main | Envoie un nombre, reçoit `trop_grand`, `trop_petit`, `gagne` ou `game_over` |
| `score:save` | renderer → main | Sauvegarde `{ joueur, essais }` dans le fichier JSON |
| `score:getAll` | renderer → main | Retourne les 5 meilleurs scores |

---

## Ce que cette version prouve

Ouvre les DevTools (`F12`) et tape dans la console :

```js
window.guessService        // l'objet exposé — start, check, saveScore, getAll
window.guessService.secret // undefined — le secret n'est PAS accessible
```

Le nombre secret est une variable dans `game.service.js` (processus `main`). Le renderer n'y a **aucun accès**. C'est le principe du Main process comme backend sécurisé.

---

## Note sur le sandbox

Electron v20+ active le sandbox preload par défaut, ce qui bloque les `require` de fichiers locaux. `sandbox: false` est défini dans les `webPreferences` pour permettre l'architecture multi-fichiers du preload, tout en conservant `contextIsolation: true` pour protéger le renderer.

> En production avec Angular + Electron, le preload est bundlé (Vite / Webpack) en un seul fichier — `sandbox: true` peut alors être conservé sans compromis architectural.

---

## Lancer le projet

```bash
npm install
npm start
```

---

## Ce que cette version démontre

- Séparation stricte Main / Preload / Renderer
- Communication IPC via `ipcMain.handle` / `ipcRenderer.invoke`
- `contextBridge` comme seul pont sécurisé entre les couches
- Persistance fichier avec `fs` et `app.getPath('userData')`
- Le renderer ne connaît **rien** de la logique métier — il envoie et affiche
