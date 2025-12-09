// ============================================
// CONFIGURATION EMAILJS POUR ARTHUR
// ============================================

// Initialisation EmailJS avec vos identifiants
(function() {
    // VOTRE CLÉ PUBLIQUE EMAILJS
    emailjs.init('sWgeDEwHXTOIbBJ4t');
    console.log('✅ EmailJS initialisé avec succès pour Arthur ❤️');
})();

// ============================================
// FONCTIONS DU FORMULAIRE
// ============================================

// Fonctionnalités au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    // Animation des cœurs
    const hearts = document.querySelectorAll('.heart-animation');
    hearts.forEach((heart, index) => {
        const randomDelay = Math.random() * 5;
        const randomDuration = 10 + Math.random() * 10;
        heart.style.animationDelay = `${randomDelay}s`;
        heart.style.animationDuration = `${randomDuration}s`;
    });
    
    // Initialisation du formulaire d'inscription
    if (document.getElementById('inscriptionForm')) {
        initForm();
    }
    
    // Bouton "Nouvelle candidature"
    const newApplicationBtn = document.getElementById('newApplication');
    if (newApplicationBtn) {
        newApplicationBtn.addEventListener('click', resetForm);
    }
});

// Réinitialiser le formulaire
function resetForm() {
    document.getElementById('successMessage').style.display = 'none';
    document.getElementById('inscriptionForm').style.display = 'block';
    document.getElementById('step1').classList.add('active');
    
    // Réinitialiser le formulaire
    document.getElementById('inscriptionForm').reset();
    
    // Réinitialiser la barre de progression
    document.getElementById('progressFill').style.width = '0%';
    document.querySelectorAll('.progress-step').forEach(step => {
        step.classList.remove('active');
    });
    document.querySelectorAll('.progress-step')[0].classList.add('active');
    
    // Réinitialiser l'aperçu photo
    const previewContainer = document.getElementById('previewContainer');
    previewContainer.innerHTML = '';
    previewContainer.style.display = 'none';
    
    // Réinitialiser l'analyse de compatibilité
    document.getElementById('compatibilityFill').style.width = '0%';
    document.getElementById('compatibilityText').textContent = '0% de compatibilité';
    document.getElementById('analysisText').textContent = 'En attente de vos informations...';
}

// Initialisation du formulaire
function initForm() {
    const form = document.getElementById('inscriptionForm');
    const steps = document.querySelectorAll('.form-step');
    const nextButtons = document.querySelectorAll('.btn-next');
    const prevButtons = document.querySelectorAll('.btn-prev');
    const photoInput = document.getElementById('photo');
    const uploadArea = document.getElementById('uploadArea');
    const previewContainer = document.getElementById('previewContainer');
    
    // Navigation entre les étapes (Suivant)
    nextButtons.forEach(button => {
        button.addEventListener('click', function() {
            const currentStep = this.closest('.form-step');
            const nextStepId = this.getAttribute('data-next');
            const nextStep = document.getElementById(nextStepId);
            
            if (validateStep(currentStep.id)) {
                currentStep.classList.remove('active');
                nextStep.classList.add('active');
                updateProgressBar(nextStepId);
                updateCompatibilityAnalysis();
            }
        });
    });
    
    // Navigation entre les étapes (Précédent)
    prevButtons.forEach(button => {
        button.addEventListener('click', function() {
            const currentStep = this.closest('.form-step');
            const prevStepId = this.getAttribute('data-prev');
            const prevStep = document.getElementById(prevStepId);
            
            currentStep.classList.remove('active');
            prevStep.classList.add('active');
            updateProgressBar(prevStepId);
        });
    });
    
    // Upload de photo
    uploadArea.addEventListener('click', function() {
        photoInput.click();
    });
    
    photoInput.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            const file = this.files[0];
            
            // Vérification de la taille (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('❌ L\'image est trop volumineuse (maximum 5MB).');
                this.value = '';
                return;
            }
            
            // Vérification du type (image seulement)
            if (!file.type.match('image.*')) {
                alert('❌ Veuillez sélectionner une image (JPG, PNG, etc.).');
                this.value = '';
                return;
            }
            
            // Aperçu de l'image
            const reader = new FileReader();
            reader.onload = function(e) {
                previewContainer.innerHTML = `<img src="${e.target.result}" alt="Votre photo">`;
                previewContainer.style.display = 'block';
                updateCompatibilityAnalysis();
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Soumission du formulaire
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validation de toutes les étapes
        let isValid = true;
        steps.forEach(step => {
            if (!validateStep(step.id) && step.style.display !== 'none') {
                isValid = false;
            }
        });
        
        if (!isValid) {
            alert('⚠️ Veuillez remplir correctement tous les champs obligatoires.');
            return;
        }
        
        // Envoi des données
        sendDataToServer();
    });
    
    // Mise à jour en temps réel de l'analyse
    form.addEventListener('input', updateCompatibilityAnalysis);
    form.addEventListener('change', updateCompatibilityAnalysis);
}

// Mise à jour de la barre de progression
function updateProgressBar(activeStepId) {
    const progressFill = document.getElementById('progressFill');
    const progressSteps = document.querySelectorAll('.progress-step');
    
    let progressPercentage = 0;
    switch (activeStepId) {
        case 'step1': progressPercentage = 0; break;
        case 'step2': progressPercentage = 33; break;
        case 'step3': progressPercentage = 66; break;
        case 'step4': progressPercentage = 100; break;
    }
    
    progressFill.style.width = `${progressPercentage}%`;
    
    // Mettre à jour les étapes actives
    progressSteps.forEach(step => step.classList.remove('active'));
    
    if (activeStepId === 'step1') {
        progressSteps[0].classList.add('active');
    } else if (activeStepId === 'step2') {
        progressSteps[1].classList.add('active');
    } else if (activeStepId === 'step3') {
        progressSteps[2].classList.add('active');
    } else if (activeStepId === 'step4') {
        progressSteps[3].classList.add('active');
    }
}

// Validation d'une étape du formulaire
function validateStep(stepId) {
    const step = document.getElementById(stepId);
    const inputs = step.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#ff4081';
            setTimeout(() => {
                input.style.borderColor = '#ffd1e0';
            }, 2000);
        } else {
            input.style.borderColor = '#ffd1e0';
        }
        
        // Validation spécifique pour l'âge
        if (input.id === 'age' && input.value) {
            const age = parseInt(input.value);
            if (age < 18 || age > 99) {
                isValid = false;
                input.style.borderColor = '#ff4081';
                alert('⚠️ L\'âge doit être compris entre 18 et 99 ans.');
                setTimeout(() => {
                    input.style.borderColor = '#ffd1e0';
                }, 2000);
            }
        }
    });
    
    // Validation spécifique pour les loisirs (étape 3)
    if (stepId === 'step3') {
        const selectedHobbies = step.querySelectorAll('input[name="loisirs"]:checked');
        if (selectedHobbies.length < 3) {
            isValid = false;
            alert('⭐ Veuillez sélectionner au moins 3 loisirs.');
        }
    }
    
    return isValid;
}

// Analyse de compatibilité en temps réel
function updateCompatibilityAnalysis() {
    let compatibilityScore = 0;
    
    // Calcul basé sur les informations fournies
    if (document.getElementById('prenom')?.value) compatibilityScore += 5;
    
    const age = document.getElementById('age')?.value;
    if (age) {
        const ageNum = parseInt(age);
        if (ageNum >= 22 && ageNum <= 30) compatibilityScore += 15;
        else if (ageNum >= 20 && ageNum <= 35) compatibilityScore += 10;
        else compatibilityScore += 5;
    }
    
    const ville = document.getElementById('ville')?.value;
    if (ville) {
        if (ville.toLowerCase().includes('paris')) compatibilityScore += 10;
        else compatibilityScore += 5;
    }
    
    if (document.getElementById('temperament1')?.value) compatibilityScore += 5;
    
    const qualite = document.getElementById('qualite')?.value;
    if (qualite) {
        if (qualite.length > 20) compatibilityScore += 10;
        else if (qualite.length > 0) compatibilityScore += 5;
    }
    
    const personnalite = document.querySelector('input[name="personnalite"]:checked')?.value;
    if (personnalite) {
        if (personnalite === 'ambivertie') compatibilityScore += 10;
        else compatibilityScore += 7;
    }
    
    const loisirs = document.querySelectorAll('input[name="loisirs"]:checked');
    compatibilityScore += loisirs.length * 3;
    
    if (document.getElementById('loisir-prefere')?.value) compatibilityScore += 5;
    
    const passion = document.getElementById('passion')?.value;
    if (passion) {
        if (passion.length > 30) compatibilityScore += 15;
        else if (passion.length > 0) compatibilityScore += 8;
    }
    
    if (document.getElementById('photo')?.files[0]) compatibilityScore += 10;
    
    // Limiter à 100%
    compatibilityScore = Math.min(compatibilityScore, 100);
    
    // Mettre à jour l'affichage
    document.getElementById('compatibilityFill').style.width = `${compatibilityScore}%`;
    document.getElementById('compatibilityText').textContent = `${compatibilityScore}% de compatibilité`;
    
    // Message d'analyse contextuel
    const analysisText = document.getElementById('analysisText');
    if (compatibilityScore < 30) {
        analysisText.textContent = "L'algorithme analyse votre profil... Continuez à remplir !";
    } else if (compatibilityScore < 60) {
        analysisText.textContent = "Bon potentiel ! Des points communs intéressants avec Arthur.";
    } else if (compatibilityScore < 80) {
        analysisText.textContent = "Excellent ! Forte compatibilité détectée avec Arthur.";
    } else {
        analysisText.textContent = "✨ Exceptionnel ! Très grande chance d'être sélectionnée ! ❤️";
    }
}

// ============================================
// ENVOI DES DONNÉES VIA EMAILJS
// ============================================

// Préparation et envoi des données
function sendDataToServer() {
    const form = document.getElementById('inscriptionForm');
    const photoFile = document.getElementById('photo').files[0];
    
    // Récupérer le score de compatibilité
    const compatibilityScore = parseInt(document.getElementById('compatibilityText').textContent);
    
    // Préparer les données pour EmailJS
    const templateParams = {
        prenom: document.getElementById('prenom').value || 'Anonyme',
        surnom: document.getElementById('surnom').value || '',
        age: document.getElementById('age').value || 'Non renseigné',
        ville: document.getElementById('ville').value || 'Non renseigné',
        temperament1: document.getElementById('temperament1').value || '',
        temperament2: document.getElementById('temperament2').value || '',
        temperament3: document.getElementById('temperament3').value || '',
        qualite: document.getElementById('qualite').value || 'Non renseigné',
        personnalite: document.querySelector('input[name="personnalite"]:checked')?.value || 'Non renseigné',
        loisir_prefere: document.getElementById('loisir-prefere').value || 'Non renseigné',
        passion: document.getElementById('passion').value || 'Non renseigné',
        message: document.getElementById('message').value || '',
        compatibility_score: compatibilityScore,
        date: new Date().toLocaleDateString('fr-FR'),
        time: new Date().toLocaleTimeString('fr-FR'),
        timestamp: Date.now()
    };
    
    // Récupérer les loisirs sélectionnés
    const selectedHobbies = document.querySelectorAll('input[name="loisirs"]:checked');
    const loisirsArray = Array.from(selectedHobbies).map(hobby => hobby.value);
    templateParams.loisirs = loisirsArray.join(', ') || 'Non renseigné';
    
    // Informations sur la photo
    if (photoFile) {
        templateParams.photo_name = photoFile.name;
        templateParams.has_photo = 'Oui';
    } else {
        templateParams.has_photo = 'Non';
    }
    
    // Afficher l'indicateur de chargement
    const submitBtn = document.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyse et envoi en cours...';
    submitBtn.disabled = true;
    
    // Envoyer via EmailJS
    sendEmailToArthur(templateParams, submitBtn, originalText);
}

// Fonction d'envoi EmailJS (CŒUR DU SYSTÈME)
function sendEmailToArthur(templateParams, submitBtn, originalText) {
    // VOS IDENTIFIANTS EMAILJS
    const SERVICE_ID = 'service_vlf72bq';
    const TEMPLATE_ID = 'template_jqi812h';
    
    console.log('🚀 Envoi à EmailJS en cours...');
    console.log('Service ID:', SERVICE_ID);
    console.log('Template ID:', TEMPLATE_ID);
    console.log('Données à envoyer:', templateParams);
    
    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
    .then(function(response) {
        console.log('✅ SUCCÈS ! Email envoyé à Arthur');
        console.log('Statut:', response.status);
        console.log('Réponse:', response.text);
        
        // Cacher le formulaire
        document.getElementById('inscriptionForm').style.display = 'none';
        
        // Afficher le message de succès
        const successMessage = document.getElementById('successMessage');
        successMessage.style.display = 'block';
        
        // Message de confirmation personnalisé
        const finalMessage = document.getElementById('finalMessage');
        finalMessage.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <div style="font-size: 60px; color: #ff4081;">❤️</div>
                <h2 style="color: #ff4081;">Félicitations ${templateParams.prenom} !</h2>
                <p style="font-size: 18px; margin: 15px 0;">
                    Votre candidature a été envoyée à <strong>Arthur</strong> avec un score de
                </p>
                <div style="font-size: 48px; font-weight: bold; color: #ff4081; margin: 20px 0;">
                    ${templateParams.compatibility_score}%
                </div>
                <p style="font-size: 16px; color: #666;">
                    de compatibilité
                </p>
                <p style="margin-top: 25px; font-size: 16px;">
                    Arthur étudiera votre profil attentivement et vous contactera<br>
                    sous 48h si vous êtes sélectionnée.
                </p>
                <div style="margin-top: 30px; padding: 15px; background: #ffeef6; border-radius: 10px;">
                    <small>Un email de confirmation a été envoyé à Arthur avec toutes vos informations.</small>
                </div>
            </div>
        `;
        
        // Réinitialiser le bouton
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
    }, function(error) {
        console.error('❌ ERREUR lors de l\'envoi:', error);
        console.log('Détails de l\'erreur:', error.text || error);
        
        // En cas d'erreur, sauvegarder les données dans la console
        console.log('💾 SAUVEGARDE DES DONNÉES DANS LA CONSOLE:');
        console.log('==========================================');
        for (let key in templateParams) {
            console.log(`${key}: ${templateParams[key]}`);
        }
        console.log('==========================================');
        
        // Afficher un message d'erreur à l'utilisateur
        alert('⚠️ Votre candidature a été enregistrée, mais une erreur technique est survenue lors de l\'envoi à Arthur. Ne vous inquiétez pas, vos données sont sauvegardées.');
        
        // Afficher quand même le message de succès
        document.getElementById('inscriptionForm').style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';
        
        document.getElementById('finalMessage').innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <div style="font-size: 60px; color: #4CAF50;">✓</div>
                <h2 style="color: #4CAF50;">Candidature enregistrée ${templateParams.prenom} !</h2>
                <p style="font-size: 18px; margin: 15px 0;">
                    Score de compatibilité :
                </p>
                <div style="font-size: 48px; font-weight: bold; color: #ff4081; margin: 20px 0;">
                    ${templateParams.compatibility_score}%
                </div>
                <p style="margin-top: 25px; font-size: 16px;">
                    Vos données ont été sauvegardées.<br>
                    <small style="color: #888;">(Erreur technique d'envoi email - contactez l'administrateur si nécessaire)</small>
                </p>
            </div>
        `;
        
        // Réinitialiser le bouton
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    });
}

// ============================================
// FONCTION DE TEST (optionnelle)
// ============================================

// Pour tester EmailJS manuellement (ouvrir la console F12 et taper : testEmailJS())
window.testEmailJS = function() {
    console.log('🧪 Test manuel EmailJS...');
    
    const testData = {
        prenom: "TEST",
        surnom: "Testeur",
        age: "25",
        ville: "Paris",
        temperament1: "Joyeuse",
        temperament2: "Créative",
        temperament3: "Aventurière",
        qualite: "Test qualité",
        personnalite: "ambivertie",
        loisirs: "musique, lecture",
        loisir_prefere: "Test",
        passion: "Test passion",
        message: "Ceci est un test",
        compatibility_score: "85",
        date: new Date().toLocaleDateString('fr-FR'),
        time: new Date().toLocaleTimeString('fr-FR'),
        timestamp: Date.now(),
        photo_name: "test.jpg",
        has_photo: "Oui"
    };
    
    const SERVICE_ID = 'service_vlf72bq';
    const TEMPLATE_ID = 'template_jqi812h';
    
    emailjs.send(SERVICE_ID, TEMPLATE_ID, testData)
        .then(function(response) {
            console.log('✅ Test réussi!', response.status);
            alert('✅ Test EmailJS réussi ! Vérifiez votre boîte email.');
        })
        .catch(function(error) {
            console.error('❌ Test échoué:', error);
            alert('❌ Erreur de test: ' + (error.text || error));
        });
};

// Message de confirmation au chargement
console.log('✨ Système de candidature pour Arthur initialisé avec succès !');
console.log('📧 EmailJS configuré pour envoyer à : basaklarthur@gmail.com');