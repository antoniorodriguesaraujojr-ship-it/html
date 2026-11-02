/**
 * Ajr Soluções - Scripts Principais
 * Interatividade: Slider, Modais, Menu Mobile, Acessibilidade e Navegação
 */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------------------
    // 1. Menu Mobile (Hamburguer)
    // -------------------------------------------------------------------------
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('header nav');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('nav-open');
            mobileToggle.classList.toggle('active', isOpen);
            mobileToggle.setAttribute('aria-expanded', isOpen);
        });

        // Fechar menu mobile ao clicar em qualquer link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('nav-open');
                mobileToggle.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Fechar menu ao clicar fora
        document.addEventListener('click', (e) => {
            if (!header.contains(e.target) && navMenu.classList.contains('nav-open')) {
                navMenu.classList.remove('nav-open');
                mobileToggle.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    const header = document.querySelector('header');

    // -------------------------------------------------------------------------
    // 2. Carrossel / Slider da Página Inicial (Home)
    // -------------------------------------------------------------------------
    const items = document.querySelectorAll('.item');
    const dots = document.querySelectorAll('.dot');
    const prevButton = document.getElementById('prev');
    const nextButton = document.getElementById('next');
    const numberIndicator = document.querySelector('.numbers');
    const container = document.querySelector('.container');

    // Apenas inicializa o slider se os itens existirem na página
    if (items.length > 0) {
        let activeIndex = 0;
        const totalItems = items.length;
        let autoplayTimer = null;

        const updateSlide = (newIndex) => {
            // Remove classes ativas anteriores
            const currentItem = document.querySelector('.item.active');
            const currentDot = document.querySelector('.dot.active');

            if (currentItem) currentItem.classList.remove('active');
            if (currentDot) currentDot.classList.remove('active');

            // Ajusta o índice circular
            if (newIndex >= totalItems) {
                activeIndex = 0;
            } else if (newIndex < 0) {
                activeIndex = totalItems - 1;
            } else {
                activeIndex = newIndex;
            }

            // Ativa o novo item e dot
            if (items[activeIndex]) items[activeIndex].classList.add('active');
            if (dots[activeIndex]) dots[activeIndex].classList.add('active');

            // Atualiza indicador numérico formatado (ex: 01, 02, 03)
            if (numberIndicator) {
                numberIndicator.textContent = String(activeIndex + 1).padStart(2, '0');
            }
        };

        const startAutoplay = () => {
            stopAutoplay();
            autoplayTimer = setInterval(() => {
                updateSlide(activeIndex + 1);
            }, 6000);
        };

        const stopAutoplay = () => {
            if (autoplayTimer) {
                clearInterval(autoplayTimer);
                autoplayTimer = null;
            }
        };

        // Eventos dos botões Anterior / Próximo
        if (prevButton) {
            prevButton.addEventListener('click', () => {
                updateSlide(activeIndex - 1);
                startAutoplay();
            });
        }

        if (nextButton) {
            nextButton.addEventListener('click', () => {
                updateSlide(activeIndex + 1);
                startAutoplay();
            });
        }

        // Eventos de clique nos Dots (indicadores de barra)
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                updateSlide(index);
                startAutoplay();
            });
        });

        // Suporte a Teclado (Setas Esquerda e Direita)
        window.addEventListener('keydown', (e) => {
            // Evita disparar se algum modal ou formulário estiver em foco
            if (document.querySelector('.modal-overlay.modal-active') || ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
                return;
            }

            if (e.key === 'ArrowLeft') {
                updateSlide(activeIndex - 1);
                startAutoplay();
            } else if (e.key === 'ArrowRight') {
                updateSlide(activeIndex + 1);
                startAutoplay();
            }
        });

        // Suporte a Deslizar com o Dedo no Touchscreen (Swipe Mobile)
        if (container) {
            let touchStartX = 0;
            let touchEndX = 0;

            container.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            container.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe();
            }, { passive: true });

            const handleSwipe = () => {
                const diff = touchEndX - touchStartX;
                if (Math.abs(diff) > 40) {
                    if (diff < 0) {
                        // Swipe para esquerda -> próximo
                        updateSlide(activeIndex + 1);
                    } else {
                        // Swipe para direita -> anterior
                        updateSlide(activeIndex - 1);
                    }
                    startAutoplay();
                }
            };
        }

        // Inicia o carrossel automático
        startAutoplay();

        // Expõe globalmente funções para pausar quando abrir modais
        window.sliderController = {
            pause: stopAutoplay,
            resume: startAutoplay
        };
    }

    // -------------------------------------------------------------------------
    // 3. Modais "Saiba Mais"
    // -------------------------------------------------------------------------
    const modalButtons = document.querySelectorAll('[data-modal]');
    const closeButtons = document.querySelectorAll('.modal-close');
    const modalOverlays = document.querySelectorAll('.modal-overlay');

    const openModal = (modalId) => {
        const targetModal = document.getElementById(modalId);
        if (targetModal) {
            targetModal.classList.add('modal-active');
            document.body.style.overflow = 'hidden';

            if (window.sliderController) {
                window.sliderController.pause();
            }
        }
    };

    const closeModal = (modal) => {
        if (modal) {
            modal.classList.remove('modal-active');
            
            // Restaura overflow dependendo da página
            if (!document.body.classList.contains('home-page') || window.innerWidth <= 768) {
                document.body.style.overflow = 'auto';
            } else {
                document.body.style.overflow = 'hidden';
            }

            if (window.sliderController) {
                window.sliderController.resume();
            }
        }
    };

    modalButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const modalId = btn.getAttribute('data-modal');
            openModal(modalId);
        });
    });

    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal-overlay');
            closeModal(modal);
        });
    });

    modalOverlays.forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeModal(overlay);
            }
        });
    });

    // Fechar modal ao pressionar ESC
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal-overlay.modal-active');
            if (activeModal) {
                closeModal(activeModal);
            }
        }
    });

    // -------------------------------------------------------------------------
    // 4. Tratamento do Formulário de Contato
    // -------------------------------------------------------------------------
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;

            setTimeout(() => {
                alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 800);
        });
    }
});
