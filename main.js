// ===================================
// Portfolio Rami Lahmer - JavaScript
// ===================================

// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // NAVIGATION MOBILE
    // ===================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animation du burger menu
            const spans = navToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translateY(8px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Fermer le menu mobile quand on clique sur un lien
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
    
    // ===================================
    // NAVBAR SCROLL EFFECT
    // ===================================
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Ajouter ombre quand on scroll
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
    
    // ===================================
    // SMOOTH SCROLL POUR LES ANCRES
    // ===================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignorer si c'est juste "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }
            
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                e.preventDefault();
                
                const offsetTop = targetElement.offsetTop - 80; // 80px pour la navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===================================
    // ANIMATIONS AU SCROLL (Fade in up)
    // ===================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    const animatedElements = document.querySelectorAll(`
        .stat-item,
        .project-card,
        .timeline-item,
        .education-card,
        .skill-category,
        .cert-card
    `);
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // ===================================
    // COMPTEUR ANIMÉ POUR LES STATS
    // ===================================
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16); // 60 FPS
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + (target > 1 ? '+' : '');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + (target > 1 ? '+' : '');
            }
        }, 16);
    }
    
    // Observer pour les compteurs
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target.querySelector('.stat-number');
                if (statNumber && !statNumber.classList.contains('counted')) {
                    statNumber.classList.add('counted');
                    const target = parseInt(statNumber.textContent);
                    animateCounter(statNumber, target);
                }
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.stat-item').forEach(stat => {
        statsObserver.observe(stat);
    });
    
    // ===================================
    // FORMULAIRE DE CONTACT
    // ===================================
    const contactForm = document.getElementById('contactForm');
    const messageTextarea = document.getElementById('message');
    const charCount = document.getElementById('charCount');
    const formMessage = document.getElementById('formMessage');
    
    // Compteur de caractères
    if (messageTextarea && charCount) {
        messageTextarea.addEventListener('input', function() {
            const currentLength = this.value.length;
            charCount.textContent = `${currentLength} / 500`;
            
            if (currentLength > 500) {
                charCount.style.color = '#EF4444';
            } else {
                charCount.style.color = '#6B7280';
            }
        });
    }
    
    // Validation et soumission du formulaire
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupération des valeurs
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value.trim();
            const privacy = document.getElementById('privacy').checked;
            
            // Validation
            if (!name || !email || !subject || !message || !privacy) {
                showFormMessage('Veuillez remplir tous les champs obligatoires.', 'error');
                return;
            }
            
            // Validation email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFormMessage('Veuillez entrer une adresse email valide.', 'error');
                return;
            }
            
            // Validation longueur du message
            if (message.length > 500) {
                showFormMessage('Le message ne doit pas dépasser 500 caractères.', 'error');
                return;
            }
            
            // Simulation d'envoi (en mode démo)
            showFormMessage('Message en cours d\'envoi...', 'info');
            
            setTimeout(() => {
                showFormMessage(
                    'Merci pour votre message ! Cette fonctionnalité est en mode démonstration. ' +
                    'Pour me contacter directement, utilisez : rami_lahmer@yahoo.fr',
                    'success'
                );
                
                // Réinitialiser le formulaire après 3 secondes
                setTimeout(() => {
                    contactForm.reset();
                    charCount.textContent = '0 / 500';
                }, 3000);
            }, 1500);
        });
    }
    
    function showFormMessage(message, type) {
        if (formMessage) {
            formMessage.textContent = message;
            formMessage.className = `form-message ${type}`;
            formMessage.style.display = 'block';
            
            // Auto-hide après 5 secondes pour les erreurs
            if (type === 'error' || type === 'info') {
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            }
        }
    }
    
    // ===================================
    // TÉLÉCHARGEMENT CV (simulation)
    // ===================================
    const cvButtons = [
        document.getElementById('downloadCV'),
        document.getElementById('downloadCVFooter'),
        document.getElementById('downloadCVContact')
    ];
    
    cvButtons.forEach(button => {
        if (button) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Animation du bouton
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Préparation...';
                this.disabled = true;
                
                setTimeout(() => {
                    alert(
                        'Fonctionnalité de téléchargement CV en développement.\n\n' +
                        'Pour obtenir mon CV, veuillez me contacter à :\n' +
                        'rami_lahmer@yahoo.fr\n\n' +
                        'Ou appelez-moi au : 07 66 72 81 73'
                    );
                    
                    this.innerHTML = originalText;
                    this.disabled = false;
                }, 800);
            });
        }
    });
    
    // ===================================
    // BARRES DE PROGRESSION (SKILLS)
    // ===================================
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.skill-progress');
                progressBars.forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 100);
                });
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    document.querySelectorAll('.skill-category').forEach(category => {
        skillsObserver.observe(category);
    });
    
    // ===================================
    // EFFET PARALLAXE LÉGER
    // ===================================
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-image');
        
        parallaxElements.forEach(el => {
            const speed = 0.3;
            el.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
    
    // ===================================
    // DÉTECTION DE LA PAGE ACTIVE
    // ===================================
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || 
            (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
    
    // ===================================
    // COPIER EMAIL AU CLIC
    // ===================================
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    
    emailLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const email = this.getAttribute('href').replace('mailto:', '');
            
            // Copier dans le presse-papier
            if (navigator.clipboard) {
                navigator.clipboard.writeText(email).then(() => {
                    // Feedback visuel
                    const originalText = this.textContent;
                    this.textContent = '✓ Email copié !';
                    this.style.color = '#10B981';
                    
                    setTimeout(() => {
                        this.textContent = originalText;
                        this.style.color = '';
                    }, 2000);
                });
            }
        });
    });
    
    // ===================================
    // TOOLTIP POUR LES TAGS
    // ===================================
    const tags = document.querySelectorAll('.tag, .skill-tag, .tech-tag');
    
    tags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // ===================================
    // LAZY LOADING POUR LES IMAGES (préparation)
    // ===================================
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    } else {
        // Fallback pour les navigateurs qui ne supportent pas le lazy loading natif
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }
    
    // ===================================
    // EASTER EGG : KONAMI CODE
    // ===================================
    let konamiCode = [];
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 
                            'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 
                            'b', 'a'];
    
    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.key);
        konamiCode = konamiCode.slice(-10);
        
        if (konamiCode.join('') === konamiSequence.join('')) {
            activateEasterEgg();
        }
    });
    
    function activateEasterEgg() {
        document.body.style.animation = 'rainbow 2s linear infinite';
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
        
        alert('🎉 Easter Egg activé ! Code Konami détecté !');
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
    
    // ===================================
    // PERFORMANCE : Désactiver animations sur devices lents
    // ===================================
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        document.body.classList.add('reduce-motion');
    }
    
    // ===================================
    // ACCESSIBILITÉ : Focus visible
    // ===================================
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // ===================================
    // CONSOLE MESSAGE
    // ===================================
    console.log(
        '%c👋 Salut ! Bienvenue sur mon portfolio',
        'color: #0052CC; font-size: 20px; font-weight: bold;'
    );
    console.log(
        '%cSi vous êtes intéressé par mon profil, contactez-moi :\nEmail: rami_lahmer@yahoo.fr\nTél: 07 66 72 81 73',
        'color: #6B7280; font-size: 14px;'
    );
    console.log(
        '%c💼 Alternance chez Safran Electrical Power\n🎓 BUT GMP option SNRV - Paris Saclay',
        'color: #3B82F6; font-size: 12px;'
    );
    
});

// ===================================
// FONCTION UTILITAIRE : Debounce
// ===================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===================================
// OPTIMISATION : Throttle pour le scroll
// ===================================
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}