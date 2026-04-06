const { app, BrowserWindow } = require('electron');
const path = require('path');
const { registerGameHandlers } = require('./handlers/game/game.handler');

function createWindow() {
    const win = new BrowserWindow({
        width: 500,
        height: 750,
        webPreferences: {
            preload: path.join(__dirname, '../preload/index.js'),
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: false
        }
    });

    win.loadFile(path.join(__dirname, '../renderer/index.html'));
}

app.whenReady().then(() => {
    registerGameHandlers();
    createWindow();
});

