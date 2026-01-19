// Données pour "À la une"
const featuredPrograms = [
    {
        id: 1,
        title: "Le Grand Débat",
        category: "politics",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1xqDfW-a6rEDLIjo34TFeO6s4l_eFrMlQsA&s",
        duration: "2h15",
        viewers: "45.2K",
        isPopular: true
    },
    {
        id: 2,
        title: "Documentaire: Histoire du Football",
        category: "football",
        image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        duration: "1h45",
        viewers: "125.8K",
        isPopular: true
    },
    {
        id: 3,
        title: "Concert: Stars ",
        category: "music",
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        duration: "3h",
        viewers: "89.3K",
        isPopular: true
    },
    {
        id: 4,
        title: "Culture et Société",
        category: "culture",
        image: "https://i.ytimg.com/vi/61gz72-Pgag/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGCUgZShyMA8=&rs=AOn4CLCRqKDb2Y5xAwXqSILkeWgRAZ9leA",
        duration: "1h30",
        viewers: "32.1K",
        isPopular: true
    },
    {
        id: 5,
        title: "Documentaire: Les Coulisses du Pouvoir",
        category: "politics",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        duration: "1h15",
        viewers: "28.7K",
        isPopular: false
    },
    {
        id: 6,
        title: "Débat Économique",
        category: "debates",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi6g31psZIdpmTBd1I7AylraWAtVKypKHsCg&s",
        duration: "2h",
        viewers: "41.5K",
        isPopular: true
    }
];

// Variables globales
let currentCategory = 'all';

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser les composants
    renderFeaturedPrograms();
    initCategoryFilters();
    initScrollEffects();
    initEventListeners();
});

// Rendre les programmes "À la une"
function renderFeaturedPrograms(filter = 'all') {
    const container = document.getElementById('featuredContent');
    container.innerHTML = '';
    
    let filteredPrograms = featuredPrograms;
    
    if (filter !== 'all') {
        filteredPrograms = featuredPrograms.filter(program => program.category === filter);
    }
    
    filteredPrograms.forEach(program => {
        const programCard = createProgramCard(program);
        container.appendChild(programCard);
    });
}

// Créer une carte de programme
function createProgramCard(program) {
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6';
    
    col.innerHTML = `
        <div class="program-card" data-category="${program.category}">
            <div class="position-relative">
                <img src="${program.image}" alt="${program.title}" class="program-img">
                ${program.isPopular ? '<div class="program-badge" style="left: auto; right: 15px; background-color: #ffc107; color: #000;">POPULAIRE</div>' : ''}
            </div>
            <div class="program-content">
                <h3 class="program-title">${program.title}</h3>
                <div class="program-meta">
                    <span><i class="fas fa-clock"></i> ${program.duration}</span>
                    <span class="ms-3"><i class="fas fa-eye"></i> ${program.viewers}</span>
                </div>
                <button class="btn btn-watch">
                    <i class="fas fa-play-circle me-2"></i>
                    Voir le programme
                </button>
            </div>
        </div>
    `;
    
    // Ajouter un écouteur d'événement au bouton "Regarder"
    const watchBtn = col.querySelector('.btn-watch');
    watchBtn.addEventListener('click', function() {
        showNotification(`Ouverture du programme: ${program.title}`);
    });
    
    return col;
}

// Initialiser les filtres de catégorie
function initCategoryFilters() {
    const filterButtons = document.querySelectorAll('.btn-filter');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Récupérer la catégorie
            currentCategory = this.getAttribute('data-category');
            
            // Filtrer les programmes
            renderFeaturedPrograms(currentCategory);
        });
    });
}

// Effets de scroll
function initScrollEffects() {
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Afficher/masquer le bouton "Retour en haut"
        const backToTopBtn = document.getElementById('backToTop');
        if (window.scrollY > 300) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
        }
    });
    
    // Animation des sections au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observer les sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    // Bouton "Retour en haut"
    document.getElementById('backToTop').addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialiser les écouteurs d'événements
function initEventListeners() {
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        const newsletterInput = newsletterForm.querySelector('input[type="email"]');
        const newsletterBtn = newsletterForm.querySelector('button');
        
        newsletterBtn.addEventListener('click', function() {
            if (newsletterInput.value && isValidEmail(newsletterInput.value)) {
                showNotification('Merci pour votre inscription à la newsletter!', 'success');
                newsletterInput.value = '';
            } else {
                showNotification('Veuillez entrer une adresse email valide.', 'error');
                newsletterInput.focus();
            }
        });
    }
    
    // Navigation smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;
            
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Carousel auto-play
    const heroCarousel = document.getElementById('heroCarousel');
    if (heroCarousel) {
        const carousel = new bootstrap.Carousel(heroCarousel, {
            interval: 8000,
            ride: 'carousel'
        });
    }
}

// Afficher une notification
function showNotification(message, type = 'info') {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Ajouter au DOM
    document.body.appendChild(notification);
    
    // Afficher avec animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Supprimer après 3 secondes
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Valider l'email
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Ajouter des styles pour les notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #333;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 9999;
        transform: translateX(150%);
        transition: transform 0.3s ease;
        max-width: 350px;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification.success {
        border-left: 4px solid #28a745;
    }
    
    .notification.error {
        border-left: 4px solid #dc3545;
    }
    
    .notification.info {
        border-left: 4px solid #17a2b8;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
    }
    
    .notification-content i {
        margin-right: 10px;
        font-size: 1.2rem;
    }
    
    .notification.success i {
        color: #28a745;
    }
    
    .notification.error i {
        color: #dc3545;
    }
    
    .notification.info i {
        color: #17a2b8;
    }
    
    /* Animation d'entrée pour les sections */
    section {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.5s ease, transform 0.5s ease;
    }
    
    section.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(notificationStyles);