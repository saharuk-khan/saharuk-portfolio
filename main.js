const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
document.getElementById('current-year').textContent = new Date().getFullYear();
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const header = document.querySelector('.site-header');

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    root.dataset.theme = 'dark';
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    themeToggle.setAttribute('aria-label', 'Switch to light mode');
}

themeToggle.addEventListener('click', () => {
    const isDark = root.dataset.theme !== 'dark';
    if (isDark) {
        root.dataset.theme = 'dark';
        localStorage.setItem('theme', 'dark');
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        themeToggle.setAttribute('aria-label', 'Switch to light mode');
    } else {
        delete root.dataset.theme;
        localStorage.setItem('theme', 'light');
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        themeToggle.setAttribute('aria-label', 'Switch to dark mode');
    }
});

navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navToggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    document.body.classList.toggle('menu-open', open);
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        document.body.classList.remove('menu-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

const typingTitle = document.querySelector('.typing-title');
const titles = [
    'WordPress Developer',
    'Web Designer',
    'Software Engineer ',
    'SaaS Product Builder',
    'Entrepreneur',
    'Digital Solutions Developer'
];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (typingTitle && !reducedMotion) {
    let titleIndex = 0;
    let characterIndex = titles[0].length;
    let deleting = false;

    const typeNextCharacter = () => {
        const currentTitle = titles[titleIndex];
        typingTitle.textContent = currentTitle.slice(0, characterIndex);

        if (!deleting && characterIndex === currentTitle.length) {
            deleting = true;
            window.setTimeout(typeNextCharacter, 1500);
            return;
        }

        if (deleting && characterIndex === 0) {
            deleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
        }

        characterIndex += deleting ? -1 : 1;
        window.setTimeout(typeNextCharacter, deleting ? 45 : 85);
    };

    window.setTimeout(() => {
        deleting = true;
        typeNextCharacter();
    }, 1500);
}

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav-link')];
const activeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
        }
    });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => activeObserver.observe(section));

document.querySelectorAll('.filter-button').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.filter-button').forEach(item => item.classList.remove('active'));
        button.classList.add('active');
        const filter = button.dataset.filter;
        document.querySelectorAll('.project-card').forEach(card => {
            card.classList.toggle('hidden', filter !== 'all' && !card.dataset.category.split(' ').includes(filter));
        });
    });
});

document.getElementById('contact-form').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get('name').trim();
    const email = data.get('email').trim();
    const subject = data.get('subject').trim();
    const message = data.get('message').trim();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    document.getElementById('form-status').textContent = 'Opening your email application...';
    window.location.href = `mailto:justsaharuk@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
