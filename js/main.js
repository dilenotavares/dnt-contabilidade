/**
 * DNT Contabilidade - Arquivo JavaScript principal
 * Funcionalidades: Menu Mobile, Animações ao rolar, Header fixo, Banner LGPD
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Menu Mobile
       ========================================================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('navbar').querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Alternar menu ao clicar no ícone de hambúrguer
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Alternar ícone (menu <-> X)
            const icon = mobileMenuBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.replace('bx-menu', 'bx-x');
            } else {
                icon.classList.replace('bx-x', 'bx-menu');
            }
        });
    }

    // Fechar menu mobile ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileMenuBtn.querySelector('i').classList.replace('bx-x', 'bx-menu');
            }
        });
    });


    /* ==========================================================================
       2. Sticky Header e Atualização de Link Ativo
       ========================================================================== */
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Destaque de Link Ativo durante o Scroll
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });


    /* ==========================================================================
       3. Animações de Scroll (Intersection Observer)
       ========================================================================== */
    const animatedElements = document.querySelectorAll('.fade-up, .fade-left, .fade-right');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Dispara quando 15% do elemento estiver visível
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                // Parar de observar após animar uma vez (melhor performance)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        scrollObserver.observe(el);
    });


    /* ==========================================================================
       4. Banner de Cookies (LGPD)
       ========================================================================== */
    const cookieBanner = document.getElementById('cookieConsent');
    const acceptCookiesBtn = document.getElementById('acceptCookies');

    // Verificar se o usuário já aceitou
    if (!localStorage.getItem('cookiesAccepted')) {
        // Mostrar o banner com um pequeno atraso para não ser invasivo no load imediato
        setTimeout(() => {
            cookieBanner.classList.add('show');
        }, 2000);
    }

    // Salvar aceitação e esconder
    if (acceptCookiesBtn) {
        acceptCookiesBtn.addEventListener('click', () => {
            localStorage.setItem('cookiesAccepted', 'true');
            cookieBanner.classList.remove('show');
        });
    }

    /* ==========================================================================
       5. Prevenção padrão de formulário (Lead) - Exemplo
       ========================================================================== */
    const leadForm = document.getElementById('leadForm');
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Aqui entraria a lógica de envio para API, EmailMarketing, etc.
            alert('Obrigado! Sua solicitação foi recebida. Entraremos em contato em breve.');
            leadForm.reset();
        });
    }

});
