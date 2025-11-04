// Carrossel Principal com Animação de Frames
class ProductCarousel {
    constructor() {
        this.track = document.getElementById('carousel-track');
        this.prevBtn = document.getElementById('carousel-prev');
        this.nextBtn = document.getElementById('carousel-next');
        this.indicators = document.querySelectorAll('.indicator');
        
        // Todas as imagens do carrossel incluindo frames de animação
        this.slides = [
            {
                image: 'assets/images/01.png',
                badge: '100% Pura',
                badgeClass: 'badge-pure'
            },
            {
                image: 'assets/images/frame_opening_1.png',
                badge: 'Abrindo...',
                badgeClass: 'badge-opening'
            },
            {
                image: 'assets/images/frame_opening_2.png',
                badge: 'Quase lá...',
                badgeClass: 'badge-opening'
            },
            {
                image: 'assets/images/frame_opened.png',
                badge: 'Aberto!',
                badgeClass: 'badge-opened'
            },
            {
                image: 'assets/images/frame_powder_detail.png',
                badge: 'Pó Puro',
                badgeClass: 'badge-powder'
            },
            {
                image: 'assets/images/02.png',
                badge: 'Informações',
                badgeClass: 'badge-info'
            },
            {
                image: 'assets/images/03.png',
                badge: 'Nutricional',
                badgeClass: 'badge-nutrition'
            }
        ];
        
        this.currentSlide = 0;
        this.isAnimating = false;
        this.autoPlayInterval = null;
        this.animationSequenceActive = false;
        
        this.init();
    }
    
    init() {
        this.createSlides();
        this.bindEvents();
        this.startAutoPlay();
        this.updateIndicators();
    }
    
    createSlides() {
        this.track.innerHTML = '';
        
        this.slides.forEach((slide, index) => {
            const slideElement = document.createElement('div');
            slideElement.className = `carousel-slide ${index === 0 ? 'active' : ''}`;
            slideElement.innerHTML = `
                <img src="${slide.image}" alt="Creatina Spartano" class="product-image">
                
            `;
            this.track.appendChild(slideElement); 
            //<div class="floating-badge ${slide.badgeClass}">${slide.badge}</div>
        });
        
        // Atualizar indicadores para corresponder ao número de slides
        this.updateIndicatorsCount();
    }
    
    updateIndicatorsCount() {
        const indicatorsContainer = document.querySelector('.carousel-indicators');
        indicatorsContainer.innerHTML = '';
        
        // Criar apenas 3 indicadores principais (original, animação, informações)
        const mainSlides = ['Produto', 'Animação', 'Informações'];
        mainSlides.forEach((label, index) => {
            const indicator = document.createElement('span');
            indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
            indicator.setAttribute('data-slide', index);
            indicator.title = label;
            indicatorsContainer.appendChild(indicator);
        });
        
        this.indicators = document.querySelectorAll('.indicator');
        this.bindIndicatorEvents();
    }
    
    bindEvents() {
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Touch events para mobile
        let startX = 0;
        let endX = 0;
        
        this.track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        
        this.track.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
            }
        });
        
        // Pausar autoplay ao hover
        this.track.addEventListener('mouseenter', () => this.pauseAutoPlay());
        this.track.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    bindIndicatorEvents() {
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                if (index === 1) {
                    // Indicador de animação - iniciar sequência de abertura
                    this.startOpeningAnimation();
                } else if (index === 0) {
                    // Voltar para o slide principal
                    this.goToSlide(0);
                } else if (index === 2) {
                    // Ir para informações (slide 5 ou 6)
                    this.goToSlide(5);
                }
            });
        });
    }
    
    startOpeningAnimation() {
        if (this.animationSequenceActive) return;
        
        this.animationSequenceActive = true;
        this.pauseAutoPlay();
        
        // Sequência de animação: slides 1, 2, 3, 4
        const animationSlides = [1, 2, 3, 4];
        let currentAnimationIndex = 0;
        
        const playAnimation = () => {
            if (currentAnimationIndex < animationSlides.length) {
                this.goToSlide(animationSlides[currentAnimationIndex], false);
                currentAnimationIndex++;
                setTimeout(playAnimation, 1000); // 1200ms entre cada frame
            } else {
                // Animação completa, voltar ao início após um tempo
                setTimeout(() => {
                    this.goToSlide(0);
                    this.animationSequenceActive = false;
                    this.startAutoPlay();
                }, 8000); // Manter o slide final da animação por 3 segundos antes de voltar ao slide 0
            }
        };
        
        playAnimation();
    }
    
    goToSlide(index, updateIndicators = true) {
    // Se estiver animando ou no mesmo slide, saia.
    // A condição de animação é importante para evitar cliques múltiplos.
    if (this.isAnimating) return;

    this.isAnimating = true;

    const slides = this.track.querySelectorAll('.carousel-slide');

    // Remove a classe active do slide atual
    slides[this.currentSlide].classList.remove('active');

    // Adiciona a classe active ao novo slide
    slides[index].classList.add('active');

    this.currentSlide = index;

    if (updateIndicators) {
        this.updateIndicators();
    }

    // A transição de opacidade leva 0.8s, então defina a flag 'isAnimating' para false
    // somente após a transição terminar. Ajuste o tempo do setTimeout.
    setTimeout(() => {
        this.isAnimating = false;
    }, 400); // tempo da transição em ms
}

    
    nextSlide() {
        if (this.animationSequenceActive) return;
        
        const nextIndex = (this.currentSlide + 1) % this.slides.length;
        this.goToSlide(nextIndex);
    }
    
    prevSlide() {
        if (this.animationSequenceActive) return;
        
        const prevIndex = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1;
        this.goToSlide(prevIndex);
    }
        
    
    updateIndicators() {
        this.indicators.forEach((indicator, index) => {
            indicator.classList.remove('active');
        });
        
        // Mapear slides para indicadores
        if (this.currentSlide === 0) {
            this.indicators[0].classList.add('active'); // Produto
        } else if (this.currentSlide >= 1 && this.currentSlide <= 4) {
            this.indicators[1].classList.add('active'); // Animação
        } else {
            this.indicators[2].classList.add('active'); // Informações
        }
    }
    
    startAutoPlay() {
        this.pauseAutoPlay();
        this.autoPlayInterval = setInterval(() => {
            if (!this.animationSequenceActive) {
                // Auto-play inteligente: às vezes mostrar animação
                if (Math.random() < 0.6 && this.currentSlide === 0) {
                    this.startOpeningAnimation();
                } else {
                    this.nextSlide();
                }
            }
            //tempo de transição de cada Slide
       }, 3000);
    }
    

    pauseAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
}

// Menu Mobile
class MobileMenu {
    constructor() {
        this.toggle = document.querySelector('.mobile-menu-toggle');
        this.nav = document.querySelector('.nav');
        this.isOpen = false;
        
        this.init();
    }
    
    init() {
        this.toggle.addEventListener('click', () => this.toggleMenu());
        
        // Fechar menu ao clicar em links
        const navLinks = document.querySelectorAll('.nav-list a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });
        
        // Fechar menu ao clicar fora
        document.addEventListener('click', (e) => {
            if (this.isOpen && !this.nav.contains(e.target) && !this.toggle.contains(e.target)) {
                this.closeMenu();
            }
        });
    }
    
    toggleMenu() {
        this.isOpen = !this.isOpen;
        this.nav.classList.toggle('active', this.isOpen);
        this.toggle.classList.toggle('active', this.isOpen);
        
        // Animar as barras do hamburguer
        const spans = this.toggle.querySelectorAll('span');
        if (this.isOpen) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    }
    
    closeMenu() {
        this.isOpen = false;
        this.nav.classList.remove('active');
        this.toggle.classList.remove('active');
        
        const spans = this.toggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
}

// Smooth Scroll
class SmoothScroll {
    constructor() {
        this.init();
    }
    
    init() {
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// Animações de Scroll
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('.cert-card, .benefit, .gift-feature, .metric');
        this.init();
    }
    
    init() {
        this.observeElements();
    }
    
    observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        this.elements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    }
}

// Contador Animado
class AnimatedCounter {
    constructor() {
        this.counters = document.querySelectorAll('.metric-number');
        this.init();
    }
    
    init() {
        this.observeCounters();
    }
    
    observeCounters() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        this.counters.forEach(counter => {
            observer.observe(counter);
        });
    }
    
    animateCounter(element) {
        const text = element.textContent;
        const hasPercent = text.includes('%');
        const hasStar = text.includes('★');
        const hasComma = text.includes('.');
        
        let finalNumber;
        if (hasPercent) {
            finalNumber = parseInt(text);
        } else if (hasStar) {
            finalNumber = parseFloat(text);
        } else if (hasComma) {
            finalNumber = parseInt(text.replace('.', ''));
        } else {
            finalNumber = parseInt(text);
        }
        
        let currentNumber = 0;
        const increment = finalNumber / 100;
        const timer = setInterval(() => {
            currentNumber += increment;
            
            if (currentNumber >= finalNumber) {
                currentNumber = finalNumber;
                clearInterval(timer);
            }
            
            if (hasPercent) {
                element.textContent = Math.floor(currentNumber) + '%';
            } else if (hasStar) {
                element.textContent = currentNumber.toFixed(1) + '★';
            } else if (hasComma) {
                element.textContent = Math.floor(currentNumber).toLocaleString('pt-BR');
            } else {
                element.textContent = Math.floor(currentNumber);
            }
        }, 20);
    }
}

// Carrinho de Compras
class ShoppingCart {
    constructor() {
        this.badge = document.querySelector('.cart-badge');
        this.count = 0;
        this.init();
    }
    
    init() {
        const buyButtons = document.querySelectorAll('.btn-primary');
        buyButtons.forEach(button => {
            button.addEventListener('click', () => this.addToCart());
        });
    }
    
    addToCart() {
        this.count++;
        this.badge.textContent = this.count;
        this.badge.style.transform = 'scale(1.3)';
        
        setTimeout(() => {
            this.badge.style.transform = 'scale(1)';
        }, 200);
        
        // Feedback visual
        this.showAddedFeedback();
    }
    
    showAddedFeedback() {
        const feedback = document.createElement('div');
        feedback.textContent = 'Produto adicionado ao carrinho!';
        feedback.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--gradient-primary);
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            font-weight: 600;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(feedback);
        
        setTimeout(() => {
            feedback.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            feedback.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(feedback);
            }, 300);
        }, 3000);
    }
}

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    new ProductCarousel();
    new MobileMenu();
    new SmoothScroll();
    new ScrollAnimations();
    new AnimatedCounter();
    new ShoppingCart();
    
    // Adicionar classe de carregamento
    document.body.classList.add('loaded');
});

// Preloader
window.addEventListener('load', () => {
    document.body.classList.add('fully-loaded');
});

