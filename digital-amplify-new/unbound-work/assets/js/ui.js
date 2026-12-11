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
