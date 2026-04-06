export function initGameComponent() {
    let difficulte = 'normal';
    let dernierEssais = 0;

    const ecranConfig        = document.getElementById('ecran-config');
    const ecranJeu           = document.getElementById('ecran-jeu');
    const ecranVictoire      = document.getElementById('ecran-victoire');
    const ecranGameOver      = document.getElementById('ecran-game-over');

    const btnsDiff           = document.querySelectorAll('.btn-diff');
    const btnLancer          = document.getElementById('btn-lancer');

    const consigneJeu        = document.getElementById('consigne-jeu');
    const nombreInput        = document.getElementById('nombre-input');
    const btnValider         = document.getElementById('btn-valider');
    const feedback           = document.getElementById('feedback');
    const compteur           = document.getElementById('compteur');
    const historique         = document.getElementById('historique');

    const btnNouvellePartie        = document.getElementById('btn-nouvelle-partie');
    const btnNouvellePartieVictoire = document.getElementById('btn-nouvelle-partie-victoire');
    const btnNouvellePartieGameover = document.getElementById('btn-nouvelle-partie-gameover');

    const msgVictoire        = document.getElementById('msg-victoire');
    const joueurInput        = document.getElementById('joueur-input');
    const btnSaveScore       = document.getElementById('btn-save-score');

    const msgGameOver        = document.getElementById('msg-game-over');
    const listeScores        = document.getElementById('liste-scores');

    function afficherEcran(ecran) {
        [ecranConfig, ecranJeu, ecranVictoire, ecranGameOver].forEach(e => e.classList.add('cache'));
        ecran.classList.remove('cache');
    }

    async function rafraichirScores() {
        const scores = await window.guessService.getAll();
        listeScores.innerHTML = '';

        if (scores.length === 0) {
            const li = document.createElement('li');
            li.classList.add('vide');
            li.textContent = 'Aucun score enregistré';
            listeScores.appendChild(li);
            return;
        }

        scores.forEach((s, i) => {
            const li = document.createElement('li');
            li.textContent = `${s.joueur} — ${s.essais} essai${s.essais > 1 ? 's' : ''}`;
            if (i === 0) li.classList.add('premier');
            listeScores.appendChild(li);
        });
    }

    btnsDiff.forEach(btn => {
        btn.addEventListener('click', () => {
            btnsDiff.forEach(b => b.classList.remove('actif'));
            btn.classList.add('actif');
            difficulte = btn.dataset.diff;
        });
    });

    btnLancer.addEventListener('click', async () => {
        const config = await window.guessService.start(difficulte);
        consigneJeu.textContent = `Devine un nombre entre 1 et ${config.max} — ${config.maxEssais} essais max.`;
        feedback.textContent = '';
        feedback.classList.remove('gagne', 'perdu');
        compteur.textContent = `Essais : 0 / ${config.maxEssais}`;
        historique.innerHTML = '';
        nombreInput.value = '';
        btnValider.disabled = false;
        afficherEcran(ecranJeu);
        nombreInput.focus();
    });

    nombreInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') btnValider.click();
    });

    btnValider.addEventListener('click', async () => {
        const valeur = parseInt(nombreInput.value, 10);

        if (isNaN(valeur)) {
            feedback.textContent = 'Entre un nombre valide.';
            feedback.classList.remove('gagne', 'perdu');
            return;
        }

        const reponse = await window.guessService.check(valeur);
        dernierEssais = reponse.essais;

        const li = document.createElement('li');
        li.textContent = valeur;
        compteur.textContent = `Essais : ${reponse.essais}`;

        if (reponse.result === 'trop_grand') {
            feedback.textContent = `Trop grand ! (${reponse.restants} essai${reponse.restants > 1 ? 's' : ''} restant${reponse.restants > 1 ? 's' : ''})`;
            feedback.classList.add('perdu');
            feedback.classList.remove('gagne');
            li.classList.add('trop-grand');
            historique.appendChild(li);

        } else if (reponse.result === 'trop_petit') {
            feedback.textContent = `Trop petit ! (${reponse.restants} essai${reponse.restants > 1 ? 's' : ''} restant${reponse.restants > 1 ? 's' : ''})`;
            feedback.classList.add('perdu');
            feedback.classList.remove('gagne');
            li.classList.add('trop-petit');
            historique.appendChild(li);

        } else if (reponse.result === 'gagne') {
            li.classList.add('trouve');
            historique.appendChild(li);
            msgVictoire.textContent = `Bravo ! Trouvé en ${reponse.essais} essai${reponse.essais > 1 ? 's' : ''} !`;
            joueurInput.value = '';
            btnSaveScore.disabled = false;
            afficherEcran(ecranVictoire);

        } else if (reponse.result === 'game_over') {
            li.classList.add('trop-grand');
            historique.appendChild(li);
            msgGameOver.textContent = `Game over ! Le nombre était ${reponse.secret}.`;
            afficherEcran(ecranGameOver);
        }

        nombreInput.value = '';
        nombreInput.focus();
    });

    btnSaveScore.addEventListener('click', async () => {
        const joueur = joueurInput.value.trim();
        if (!joueur) {
            joueurInput.focus();
            return;
        }
        await window.guessService.saveScore(joueur, dernierEssais);
        btnSaveScore.disabled = true;
        joueurInput.value = '';
        await rafraichirScores();
    });

    [btnNouvellePartie, btnNouvellePartieVictoire, btnNouvellePartieGameover].forEach(btn => {
        btn.addEventListener('click', () => afficherEcran(ecranConfig));
    });

    rafraichirScores();
}
