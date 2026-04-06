const { ipcRenderer } = require('electron');

const guessService = {
    start:     (difficulte)        => ipcRenderer.invoke('guess:start', difficulte),
    check:     (nombre)            => ipcRenderer.invoke('guess:check', nombre),
    saveScore: (joueur, nbEssais)  => ipcRenderer.invoke('score:save', joueur, nbEssais),
    getAll:    ()                  => ipcRenderer.invoke('score:getAll')
};

module.exports = { guessService };
