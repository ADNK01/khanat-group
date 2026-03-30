/* ============================================
   KHANAT GROUP — Premium Corporate Website
   JavaScript — Interactions & Language Toggle
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ————————————————————————————————————
    // Navigation Scroll Effect
    // ————————————————————————————————————
    const nav = document.getElementById('nav');
    let lastScroll = 0;

    const handleScroll = () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 60) {
            nav.classList.add('nav--scrolled');
        } else {
            nav.classList.remove('nav--scrolled');
        }
        lastScroll = currentScroll;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();


    // ————————————————————————————————————
    // Mobile Menu
    // ————————————————————————————————————
    const burger = document.getElementById('navBurger');
    const mobileMenu = document.getElementById('mobileMenu');

    burger.addEventListener('click', () => {
        burger.classList.toggle('nav__burger--active');
        mobileMenu.classList.toggle('mobile-menu--active');
        document.body.style.overflow = mobileMenu.classList.contains('mobile-menu--active') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('nav__burger--active');
            mobileMenu.classList.remove('mobile-menu--active');
            document.body.style.overflow = '';
        });
    });


    // ————————————————————————————————————
    // Theme Toggle (Dark / Light)
    // ————————————————————————————————————
    const themeToggle = document.getElementById('themeToggle');
    let currentTheme = localStorage.getItem('khanat-theme') || 'dark';

    // Apply saved theme on load
    document.documentElement.setAttribute('data-theme', currentTheme);

    themeToggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
        localStorage.setItem('khanat-theme', currentTheme);
    });


    // ————————————————————————————————————
    // Smooth scroll for anchor links
    // ————————————————————————————————————
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });


    // ————————————————————————————————————
    // Language Toggle (FR / EN)
    // ————————————————————————————————————
    const langToggle = document.getElementById('langToggle');
    let currentLang = 'fr';

    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'fr' ? 'en' : 'fr';
        document.documentElement.setAttribute('data-lang', currentLang);
        document.documentElement.setAttribute('lang', currentLang);
        updateLanguage();
    });

    function updateLanguage() {
        const active = langToggle.querySelector('.lang-toggle__active');
        const inactive = langToggle.querySelector('.lang-toggle__inactive');

        if (currentLang === 'fr') {
            active.textContent = 'FR';
            inactive.textContent = 'EN';
        } else {
            active.textContent = 'EN';
            inactive.textContent = 'FR';
        }

        // Update all elements with data-fr / data-en attributes
        document.querySelectorAll('[data-fr][data-en]').forEach(el => {
            const text = el.getAttribute(`data-${currentLang}`);
            if (text) {
                // For elements with child nodes (like buttons with icons), only update text content
                if (el.tagName === 'BUTTON' && el.querySelector('span')) {
                    // Skip — the span inside will handle it
                } else if (el.tagName === 'OPTION') {
                    el.textContent = text;
                } else {
                    el.innerHTML = text;
                }
            }
        });

        // Update placeholders
        document.querySelectorAll(`[data-placeholder-${currentLang}]`).forEach(el => {
            el.placeholder = el.getAttribute(`data-placeholder-${currentLang}`);
        });

        // Update page title
        if (currentLang === 'fr') {
            document.title = 'KHANAT Group — Import-Export Chine & Mali';
        } else {
            document.title = 'KHANAT Group — Import-Export China & Mali';
        }
    }


    // ————————————————————————————————————
    // FAQ Accordion
    // ————————————————————————————————————
    document.querySelectorAll('.faq__question').forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const isActive = item.classList.contains('faq__item--active');

            // Close all
            document.querySelectorAll('.faq__item').forEach(faqItem => {
                faqItem.classList.remove('faq__item--active');
            });

            // Open clicked if it wasn't active
            if (!isActive) {
                item.classList.add('faq__item--active');
            }
        });
    });


    // ————————————————————————————————————
    // Scroll Animations (Intersection Observer)
    // ————————————————————————————————————
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.anim-up').forEach(el => {
        observer.observe(el);
    });


    // ————————————————————————————————————
    // Active Navigation Link
    // ————————————————————————————————————
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');

    const updateActiveLink = () => {
        const scrollPos = window.scrollY + 150;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('nav__link--active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('nav__link--active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', updateActiveLink, { passive: true });


    // ————————————————————————————————————
    // Contact Form (Basic Handler)
    // ————————————————————————————————————
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());

        // Visual feedback
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.textContent;

        btn.textContent = currentLang === 'fr' ? 'Envoi en cours...' : 'Sending...';
        btn.disabled = true;
        btn.style.opacity = '0.7';

        // Simulate submission (replace with actual API call)
        setTimeout(() => {
            btn.textContent = currentLang === 'fr' ? 'Message envoyé !' : 'Message sent!';
            btn.style.background = '#25D366';
            btn.style.borderColor = '#25D366';
            btn.style.color = '#fff';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
                btn.style.opacity = '';
                btn.style.background = '';
                btn.style.borderColor = '';
                btn.style.color = '';
                contactForm.reset();
            }, 3000);
        }, 1500);
    });

});
