document.addEventListener('DOMContentLoaded', () => {
    const langToggle = document.getElementById('lang-toggle');
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const dot = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');

    // 1. DICCIONARIO DE TRADUCCIONES (Corregido sin errores de sintaxis)
    const translations = {
        es: {
            'nav-stack': 'STACK',
            'nav-projects': 'PROYECTOS',
            'nav-contact': 'CONTACTO',
            'hero-badge': '● Disponible para nuevos retos',
            'hero-title': 'Building <span class="highlight">modern</span> experiences.',
            'hero-desc': 'Software Developer especializado en construir aplicaciones móviles y web con un enfoque en diseño eficiente y código limpio.',
            'btn-projects': 'Ver Proyectos',
            'stack-h2': '🛠 My Tech Stack',
            'stack-lang': '🔧 Languages',
            'stack-frameworks': '💻 Frameworks & Libraries',
            'stack-tools': '⚙️ Tools & Environment',
            'stack-ides': '💻 IDEs',
            'projects-h2': '📂 Proyectos Destacados',
            'project-1-desc': 'Plataforma enfocada en el turismo ecológico y sostenible, permitiendo la gestión y reserva de experiencias naturales.',
            'project-2-desc': 'App de mensajería en tiempo real con Flutter y Firebase para comunicación instantánea y segura.',
            'btn-github': 'Ver en GitHub',
            'contact-comment': '// ¿Listo para llevar tu idea al siguiente nivel?',
            'contact-title': 'Trabajemos en tu <span class="highlight">próximo proyecto</span>',
            'contact-desc': 'Si buscas a alguien que se tome en serio el código y la experiencia de usuario, hablemos. Estoy abierto a propuestas freelance y proyectos de alto impacto.',
            'contact-btn': 'Hablemos de negocios',
            'footer-text': '© 2026 jorge.dev - Built with passion in Medellín'
        },
        en: {
            'nav-stack': 'STACK',
            'nav-projects': 'PROJECTS',
            'nav-contact': 'CONTACT',
            'hero-badge': '● Available for new challenges',
            'hero-title': 'Building <span class="highlight">modern</span> experiences.',
            'hero-desc': 'Software Developer specialized in building mobile and web applications with a focus on efficient design and clean code.',
            'btn-projects': 'View Projects',
            'stack-h2': '🛠 My Tech Stack',
            'stack-lang': '🔧 Languages',
            'stack-frameworks': '💻 Frameworks & Libraries',
            'stack-tools': '⚙️ Tools & Environment',
            'stack-ides': '💻 IDEs',
            'projects-h2': '📂 Featured Projects',
            'project-1-desc': 'Platform focused on ecological and sustainable tourism, allowing the management and booking of natural experiences.',
            'project-2-desc': 'Real-time messaging app with Flutter and Firebase for instant and secure communication.',
            'btn-github': 'View on GitHub',
            'contact-comment': '// Ready to take your idea to the next level?',
            'contact-title': "Let's work on your <span class='highlight'>next project</span>",
            'contact-desc': "If you're looking for someone who takes code and user experience seriously, let's talk. I'm open to freelance proposals and high-impact projects.",
            'contact-btn': "Let's talk business",
            'footer-text': '© 2026 jorge.dev - Built with passion in Medellín'
        }
    };

    // 2. FUNCIÓN IDIOMA
    function updateLanguage(lang) {
        document.querySelectorAll('[data-section]').forEach(el => {
            const key = el.getAttribute('data-section');
            if (translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });
        if (langToggle) langToggle.innerText = lang === 'es' ? 'EN' : 'ES';
        body.setAttribute('data-lang', lang);
        localStorage.setItem('lang', lang);
    }

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const currentLang = body.getAttribute('data-lang') === 'es' ? 'en' : 'es';
            updateLanguage(currentLang);
        });
    }

    const savedLang = localStorage.getItem('lang') || 'es';
    updateLanguage(savedLang);

    // 3. LÓGICA TEMA
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-mode');
            const isLight = body.classList.contains('light-mode');
            themeToggle.innerText = isLight ? '☀️' : '🌙';
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
        });
    }

    if (localStorage.getItem('theme') === 'light') {
        body.classList.add('light-mode');
        if (themeToggle) themeToggle.innerText = '☀️';
    }

    // 4. LÓGICA CURSOR (Blindada para que no falle)
    if (dot && outline) {
        window.addEventListener('mousemove', (e) => {
            // Usamos requestAnimationFrame para que el cursor vaya fluido
            requestAnimationFrame(() => {
                dot.style.left = e.clientX + 'px';
                dot.style.top = e.clientY + 'px';
                outline.style.left = e.clientX + 'px';
                outline.style.top = e.clientY + 'px';
            });
        });

        // Aplicamos el efecto de hover a todos los elementos interactivos
        const refreshHoverListeners = () => {
            document.querySelectorAll('a, button, .project-card, .tag, .contact-terminal').forEach(item => {
                item.addEventListener('mouseenter', () => body.classList.add('hovering'));
                item.addEventListener('mouseleave', () => body.classList.remove('hovering'));
            });
        };

        refreshHoverListeners();
    }
});