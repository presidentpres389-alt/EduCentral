// ============ CODE JAVASCRIPT ============
document.addEventListener('DOMContentLoaded', function() {
    // Éléments DOM
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    const imageModal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalClose = document.getElementById('modalClose');
    const downloadButtons = document.querySelectorAll('.btn-download');
    const cardImages = document.querySelectorAll('.card-img');
    
    // ============ GESTION DU MENU MOBILE ============
    mobileMenuBtn.addEventListener('click', function() {
        mainNav.classList.toggle('active');
    });
    
    // ============ NAVIGATION ENTRE SECTIONS ============
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Fermer le menu mobile si ouvert
            if (window.innerWidth <= 576) {
                mainNav.classList.remove('active');
            }
            
            // Récupérer la section cible
            const targetSection = this.getAttribute('data-section');
            
            // Mettre à jour les liens actifs
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');
            
            // Afficher la section cible
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetSection) {
                    section.classList.add('active');
                    // Faire défiler vers le haut de la section
                    window.scrollTo({top: 80, behavior: 'smooth'});
                }
            });
        });
    });
    
    // ============ MODAL POUR APERÇU DES IMAGES ============
    cardImages.forEach(img => {
        img.addEventListener('click', function() {
            // Récupérer l'URL de l'image cliquée
            const imgSrc = this.getAttribute('src');
            modalImage.setAttribute('src', imgSrc);
            imageModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Empêcher le défilement
        });
    });
    
    // Fermer le modal
    modalClose.addEventListener('click', function() {
        imageModal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Réactiver le défilement
    });
    
    // Fermer le modal en cliquant en dehors de l'image
    imageModal.addEventListener('click', function(e) {
        if (e.target === imageModal) {
            imageModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // ============ TÉLÉCHARGEMENT DES FICHIERS ============
    downloadButtons.forEach(button => {
        button.addEventListener('click', function() {
            const fileName = this.getAttribute('data-download');
            
            // Récupérer l'URL de l'image ou du PDF
            let fileUrl = '#';
            
            // Pour les images dans les cartes
            const card = this.closest('.card');
            if (card) {
                fileUrl = card.querySelector('.card-img').src;
            }
            
            // Pour les PDF dans les cartes PDF
            const pdfCard = this.closest('.pdf-card');
            if (pdfCard && fileName.includes('.pdf')) {
                // Utiliser le chemin relatif vers le dossier pdfs/
                fileUrl = 'pdfs/' + fileName;
            }
            
            // Créer un élément <a> temporaire pour le téléchargement
            const link = document.createElement('a');
            link.href = fileUrl;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Animation de confirmation
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Téléchargement réussi!';
            this.style.backgroundColor = '#27ae60';
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.backgroundColor = '';
            }, 2000);
            
            // Notification
            alert(`Le fichier "${fileName}" a été téléchargé avec succès!`);
        });
    });
    
    // ============ INDICATEURS DE DATE POUR LES DEVOIRS ============
    const today = new Date();
    const dueDateElements = document.querySelectorAll('.date');
    
    dueDateElements.forEach(element => {
        const dateText = element.textContent;
        // Extraire le jour du texte (ex: "Pour le 18 octobre" -> 18)
        const dayMatch = dateText.match(/\d+/);
        
        if (dayMatch) {
            const day = parseInt(dayMatch[0]);
            // Supposons que tous les devoirs sont pour octobre
            const dueDate = new Date(today.getFullYear(), 9, day); // Octobre = mois 9
            
            // Calculer le nombre de jours restants
            const timeDiff = dueDate.getTime() - today.getTime();
            const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
            
            // Ajouter un indicateur visuel si la date est proche
            if (daysDiff <= 2 && daysDiff >= 0) {
                element.style.color = '#e74c3c';
                element.style.fontWeight = 'bold';
                element.innerHTML = `${dateText} <span style="color:#e74c3c; font-size:0.8em;">(URGENT)</span>`;
            } else if (daysDiff <= 4 && daysDiff >= 0) {
                element.style.color = '#f39c12';
                element.style.fontWeight = 'bold';
            }
        }
    });
});