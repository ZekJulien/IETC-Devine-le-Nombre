export function initGameComponent() {
    // v1 : le nombre secret est dans le renderer — visible via DevTools (secret)
    let secret = Math.floor(Math.random() * 100) + 1;
    let essais = 0;
    let gagne = false;

    const input      = document.getElementById('nombre-input');
    const btnValider = document.getElementById('btn-valider');
    const feedback   = document.getElementById('feedback');
    const compteur   = document.getElementById('compteur');
    const historique = document.getElementById('historique');
    const btnNouvelle = document.getElementById('btn-nouvelle-partie');

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') btnValider.click();
    });

    btnValider.addEventListener('click', () => {
        if (gagne) return;

        const valeur = parseInt(input.value, 10);

        if (isNaN(valeur) || valeur < 1 || valeur > 100) {
            feedback.textContent = 'Entre un nombre valide entre 1 et 100.';
            feedback.classList.remove('gagne', 'perdu');
            return;
        }

        essais++;
        compteur.textContent = `Essais : ${essais}`;

        const li = document.createElement('li');
        li.textContent = valeur;

        if (valeur > secret) {
            feedback.textContent = 'Trop grand !';
            feedback.classList.remove('gagne');
            feedback.classList.add('perdu');
            li.classList.add('trop-grand');
        } else if (valeur < secret) {
            feedback.textContent = 'Trop petit !';
            feedback.classList.remove('gagne');
            feedback.classList.add('perdu');
            li.classList.add('trop-petit');
        } else {
            feedback.textContent = `Bravo ! Trouvé en ${essais} essai${essais > 1 ? 's' : ''} !`;
            feedback.classList.remove('perdu');
            feedback.classList.add('gagne');
            li.classList.add('trouve');
            gagne = true;
            btnValider.disabled = true;
        }

        historique.appendChild(li);
        input.value = '';
        input.focus();
    });

    btnNouvelle.addEventListener('click', () => {
        secret = Math.floor(Math.random() * 100) + 1;
        essais = 0;
        gagne = false;

        feedback.textContent = '';
        feedback.classList.remove('gagne', 'perdu');
        compteur.textContent = 'Essais : 0';
        historique.innerHTML = '';
        input.value = '';
        btnValider.disabled = false;
        input.focus();
    });
}
