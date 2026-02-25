
    const form = document.getElementById('multi-step-form');
    const nextBtn = document.getElementById('next-btn');
    const stepLabel = document.getElementById('step-label');
    const dots = document.querySelectorAll('.dot');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const errorMessage = document.createElement('p');
    errorMessage.style.color = 'red';
    errorMessage.style.marginTop = '10px';

    // Références aux conteneurs d'étapes
    const step1 = document.querySelector('.step1');
    const step2 = document.querySelector('.step2');
    const step3 = document.querySelector('.step3');
    const stepContainers = [step1, step2, step3]; // Assurez-vous que l'ordre correspond aux étapes

    let currentStep = 1;
    const totalSteps = dots.length;

    // Fonction de validation de l'e-mail
    function isValidEmail(email) {
        const re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    // Initialiser l'affichage de la première étape
    updateUI();

    nextBtn.addEventListener('click', () => {
        errorMessage.textContent = '';

        // Validation pour la première étape (où se trouvent le nom et l'e-mail)
        if (currentStep === 1) {
            if (nameInput.value.trim() === '') {
                errorMessage.textContent = 'Veuillez entrer votre nom.';
                return;
            }
            if (emailInput.value.trim() === '') {
                errorMessage.textContent = 'Veuillez entrer votre adresse e-mail.';
                return;
            }
            if (!isValidEmail(emailInput.value.trim())) {
                errorMessage.textContent = 'Veuillez entrer une adresse e-mail valide.';
                return;
            }
        }

        // Incrémenter l'étape ou revenir au début
        if (currentStep < totalSteps) {
            currentStep++;
        } else {
            alert("Succes !!!");
        }

        // Mise à jour de l'affichage (le DOM)
        updateUI();
    });

    function updateUI() {
        // Mettre à jour le texte
        stepLabel.textContent = `Step ${currentStep} of ${totalSteps}`;

        // Mettre à jour les classes des points
        dots.forEach((dot, index) => {
            if (index === currentStep - 1) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });

        // Afficher/Masquer les conteneurs d'étapes
        stepContainers.forEach((container, index) => {
            if (index === currentStep - 1) {
                container.style.display = 'block'; // Afficher l'étape actuelle
            } else {
                container.style.display = 'none';  // Masquer les autres étapes
            }
        });
    }
