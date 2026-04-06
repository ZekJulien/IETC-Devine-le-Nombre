export function getGameTemplate() {
    return `
        <h1>Devine le Nombre</h1>
        <p class="consigne">J'ai choisi un nombre entre <strong>1</strong> et <strong>100</strong>.</p>

        <div class="input-row">
            <input type="number" id="nombre-input" placeholder="Ton nombre..." min="1" max="100" />
            <button id="btn-valider">Valider</button>
        </div>

        <p id="feedback" class="feedback"></p>
        <p id="compteur" class="compteur">Essais : 0</p>

        <ul id="historique"></ul>

        <button id="btn-nouvelle-partie">Nouvelle partie</button>
    `;
}
