const root = document.documentElement;
const preferred = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
root.dataset.theme = preferred;
try {
    root.dataset.theme = localStorage.getItem('theme') || preferred;
} catch {
    // Storage may be disabled in private browsing.
}

document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('theme-toggle');
    toggle.addEventListener('click', () => {
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        try {
            localStorage.setItem('theme', root.dataset.theme);
        } catch {
            // The selection still applies to this page.
        }
    });

    const items = document.querySelectorAll('.timeline-item');
    function expand(selected) {
        items.forEach(item => {
            const open = item === selected;
            item.classList.toggle('active', open);
            item.querySelector('button').setAttribute('aria-expanded', open);
            item.querySelector('.timeline-content-expand').inert = !open;
        });
    }

    items.forEach(item => {
        const header = item.querySelector('.timeline-header');
        header.querySelector('button').setAttribute('aria-label', header.querySelector('h3').textContent + ' details');
        header.addEventListener('click', () => expand(item.classList.contains('active') ? null : item));
    });
    expand(items[0]);

    const links = [...document.querySelectorAll('.internal-link')];
    const targets = links.map(link => document.querySelector(link.hash));
    function highlight() {
        const bottom = window.scrollY + innerHeight >= root.scrollHeight - 2;
        const index = bottom ? links.length - 1 : targets.findLastIndex(el => el.getBoundingClientRect().top <= 140);
        links.forEach((link, i) => {
            link.classList.toggle('active', i === index);
            if (i === index) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }
    highlight();
    window.addEventListener('scroll', highlight, { passive: true });
    window.addEventListener('resize', highlight);
});
