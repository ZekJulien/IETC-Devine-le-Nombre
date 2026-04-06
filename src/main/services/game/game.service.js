const { app } = require('electron');
const path = require('path');
const fs = require('fs');

const SCORES_PATH = path.join(app.getPath('userData'), 'scores.json');

const DIFFICULTY = {
    facile: { min: 1, max: 50,  maxEssais: 8  },
    normal: { min: 1, max: 100, maxEssais: 10 },
    difficile: { min: 1, max: 500, maxEssais: 15 }
};

let secret   = null;
let essais   = 0;
let maxEssais = 10;
let termine  = false;

function startGame(difficulte = 'normal') {
    const config = DIFFICULTY[difficulte] ?? DIFFICULTY.normal;
    secret    = Math.floor(Math.random() * (config.max - config.min + 1)) + config.min;
    maxEssais = config.maxEssais;
    essais    = 0;
    termine   = false;
    return { max: config.max, maxEssais: config.maxEssais };
}

function checkGuess(nombre) {
    if (termine) return { result: 'termine' };

    essais++;

    if (nombre > secret) {
        if (essais >= maxEssais) {
            termine = true;
            return { result: 'game_over', essais, secret };
        }
        return { result: 'trop_grand', essais, restants: maxEssais - essais };
    }

    if (nombre < secret) {
        if (essais >= maxEssais) {
            termine = true;
            return { result: 'game_over', essais, secret };
        }
        return { result: 'trop_petit', essais, restants: maxEssais - essais };
    }

    termine = true;
    return { result: 'gagne', essais };
}

function saveScore(joueur, nbEssais) {
    let scores = _lireScores();
    scores.push({ joueur, essais: nbEssais, date: new Date().toISOString() });
    scores.sort((a, b) => a.essais - b.essais);
    scores = scores.slice(0, 10);
    fs.writeFileSync(SCORES_PATH, JSON.stringify(scores, null, 2), 'utf-8');
}

function getScores() {
    return _lireScores().slice(0, 5);
}

function _lireScores() {
    try {
        return JSON.parse(fs.readFileSync(SCORES_PATH, 'utf-8'));
    } catch {
        return [];
    }
}

module.exports = { startGame, checkGuess, saveScore, getScores };
