# Devine le Nombre

> Projet Electron — BAC2 Informatique | IETC  
> Cours : Projet de développement SGBD — Nicolas W.

---

## Contexte

Ce projet combine deux cours :

- **Projet de développement Web (Kamal B.)** — JavaScript, manipulation du DOM, `addEventListener`, `keydown`, `createElement`, `classList`, `Math.random`
- **Projet de développement SGBD (Nicolas W.)** — Architecture Electron, Main / Renderer / Preload, `contextBridge`, IPC, persistance Node.js

L'objectif n'est pas juste de faire tourner une app — c'est de **comprendre pourquoi Electron est structuré ainsi**, et de le démontrer à travers deux versions du même projet.

---

## Les deux versions

| Branche | Description |
|---|---|
| [`v1-renderer`](../../tree/v1-renderer) | Toute la logique dans le renderer — simple, mais le secret est visible dans les DevTools |
| [`v2-ipc`](../../tree/v2-ipc) | Logique dans le main process — IPC, `contextBridge`, persistance JSON |

---

## Le projet

Une application desktop "Devine le Nombre" dans laquelle l'app choisit un nombre mystère et l'utilisateur doit le trouver en un minimum d'essais.

Les deux versions implémentent la même app — ce qui change, c'est **où vit la logique** et ce que ça implique en termes de sécurité et d'architecture.

---

## Lancer le projet

```bash
npm install
npm start
```

Consulte le README de chaque branche pour le détail de son architecture.
