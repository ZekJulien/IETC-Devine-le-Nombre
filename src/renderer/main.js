import { getGameTemplate } from './components/game/game.template.js';
import { initGameComponent } from './components/game/game.component.js';

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('app').innerHTML = getGameTemplate();
    initGameComponent();
});
