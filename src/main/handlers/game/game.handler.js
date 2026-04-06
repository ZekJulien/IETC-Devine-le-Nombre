const { ipcMain } = require('electron');
const { startGame, checkGuess, saveScore, getScores } = require('../../services/game/game.service');

function registerGameHandlers() {
    ipcMain.handle('guess:start',     (_event, difficulte) => startGame(difficulte));
    ipcMain.handle('guess:check',     (_event, nombre)     => checkGuess(nombre));
    ipcMain.handle('score:save',      (_event, joueur, nbEssais) => saveScore(joueur, nbEssais));
    ipcMain.handle('score:getAll',    ()                   => getScores());
}

module.exports = { registerGameHandlers };
