(() => {
    const trigger = document.querySelector('[data-showreel]');
    const dialog = document.querySelector('.showreel');
    if (!trigger || !dialog || typeof dialog.showModal !== 'function') return;

    const video = dialog.querySelector('video');
    trigger.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (!video.src) video.src = trigger.href;
        dialog.showModal();
        video.play().catch(() => {});
    });
    dialog.addEventListener('close', () => video.pause());
})();

(() => {
    const button = document.querySelector('.nav-toggle');
    const nav = document.getElementById('primary-navigation');
    if (!button || !nav) return;
    const mobile = matchMedia('(max-width: 850px)');
    function setOpen(open) {
        button.hidden = !mobile.matches;
        button.setAttribute('aria-expanded', String(open && mobile.matches));
        button.textContent = open && mobile.matches ? 'Close menu' : 'Menu';
        nav.classList.toggle('is-collapsed', mobile.matches && !open);
    }
    button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || button.getAttribute('aria-expanded') !== 'true') return;
        setOpen(false);
        button.focus();
    });
    nav.addEventListener('click', event => {
        if (event.target.closest('a') && mobile.matches) setOpen(false);
    });
    mobile.addEventListener('change', () => setOpen(false));
    setOpen(false);
})();