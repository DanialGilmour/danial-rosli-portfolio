// Custom Cursor Logic
const dot = document.querySelector('.cursor-dot');
const outline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    dot.style.left = `${posX}px`;
    dot.style.top = `${posY}px`;
    dot.style.opacity = '1';

    outline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
    outline.style.opacity = '1';
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Reveal Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in, .timeline-content, .card-hover').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Hero Parallax
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroBg = document.querySelector('.hero-background');
    if (heroBg) {
        heroBg.style.transform = `scale(1.1) translateY(${scrolled * 0.3}px)`;
    }
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Initial Fade-in for Hero
window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('#hero .fade-in').forEach(el => {
        el.classList.add('active');
    });
});

// Project Detail Views
// Each project has a <dialog id="project-NAME">, and #project-NAME in the URL opens it directly.
const projectDialogs = [...document.querySelectorAll('.project-dialog')];

function openProject(id) {
    const dialog = document.getElementById(`project-${id}`);
    if (!dialog || dialog.open) return;
    const current = projectDialogs.find(d => d.open);
    if (current) {
        // Moving between projects: keep the button that opened the first one, to return focus to it
        dialog.opener = current.opener;
        current.opener = null;
        current.switching = true;
        current.close();
    } else {
        dialog.opener = document.activeElement;
    }
    dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelector('h2').focus({ preventScroll: true });
    document.documentElement.classList.add('dialog-open');
    history.replaceState(null, '', `#project-${id}`);
}

function openProjectFromHash() {
    const match = location.hash.match(/^#project-([a-z]+)$/);
    if (match) openProject(match[1]);
}

document.querySelectorAll('[data-project]').forEach(button => {
    button.addEventListener('click', () => openProject(button.dataset.project));
});

projectDialogs.forEach((dialog, index) => {
    dialog.querySelectorAll('[data-step]').forEach(button => {
        button.addEventListener('click', () => {
            const count = projectDialogs.length;
            const next = projectDialogs[(index + Number(button.dataset.step) + count) % count];
            openProject(next.id.replace('project-', ''));
        });
    });
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    // A click on the dialog element itself is a click on the backdrop
    dialog.addEventListener('click', (e) => {
        if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
        if (dialog.switching) {
            dialog.switching = false;
            return;
        }
        document.documentElement.classList.remove('dialog-open');
        history.replaceState(null, '', location.pathname + location.search);
        if (dialog.opener) dialog.opener.focus({ preventScroll: true });
    });
});

window.addEventListener('hashchange', openProjectFromHash);
openProjectFromHash();
