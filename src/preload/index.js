const { contextBridge } = require('electron');
const { guessService } = require('./apis/game.api');

contextBridge.exposeInMainWorld('guessService', guessService);
