export function getGameTemplate() {
    return `
        <h1>Devine le Nombre</h1>

        <div id="ecran-config">
            <p class="consigne">Choisis ta difficulté :</p>
            <div class="difficulte-row">
                <button class="btn-diff" data-diff="facile">Facile (1–50)</button>
                <button class="btn-diff actif" data-diff="normal">Normal (1–100)</button>
                <button class="btn-diff" data-diff="difficile">Difficile (1–500)</button>
            </div>
            <button id="btn-lancer">Lancer la partie</button>
        </div>

        <div id="ecran-jeu" class="cache">
            <p id="consigne-jeu" class="consigne"></p>

            <div class="input-row">
                <input type="number" id="nombre-input" placeholder="Ton nombre..." />
                <button id="btn-valider">Valider</button>
            </div>

            <p id="feedback" class="feedback"></p>
            <p id="compteur" class="compteur"></p>

            <ul id="historique"></ul>

            <button id="btn-nouvelle-partie">Nouvelle partie</button>
        </div>

        <div id="ecran-victoire" class="cache">
            <p id="msg-victoire" class="feedback gagne"></p>
            <div class="save-score-row">
                <input type="text" id="joueur-input" placeholder="Ton prénom..." maxlength="20" />
                <button id="btn-save-score">Sauvegarder</button>
            </div>
            <button id="btn-nouvelle-partie-victoire">Nouvelle partie</button>
        </div>

        <div id="ecran-game-over" class="cache">
            <p id="msg-game-over" class="feedback perdu"></p>
            <button id="btn-nouvelle-partie-gameover">Nouvelle partie</button>
        </div>

        <div id="scoreboard">
            <h2>Meilleurs scores</h2>
            <ol id="liste-scores"><li class="vide">Aucun score enregistré</li></ol>
        </div>
    `;
}
