export class Drawer {
    constructor() {
        this.init();
    }

    init() {
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-ae-drawer]');
            if (trigger) {
                const drawerId = trigger.getAttribute('data-ae-drawer');
                this.open(drawerId);
            }

            if (e.target.closest('.btn-drawer-close') || e.target.classList.contains('drawer-overlay-ae')) {
                this.closeAll();
            }
        });
    }

    open(id) {
        const drawer = document.getElementById(id);
        const overlay = this.getOrCreateOverlay();
        if (drawer) {
            drawer.classList.add('active');
            overlay.classList.add('active');
        }
    }

    closeAll() {
        document.querySelectorAll('.drawer-ae.active, .drawer-overlay-ae.active').forEach(el => {
            el.classList.remove('active');
        });
    }

    getOrCreateOverlay() {
        let overlay = document.querySelector('.drawer-overlay-ae');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'modal-overlay drawer-overlay-ae';
            document.body.appendChild(overlay);
        }
        return overlay;
    }
}
