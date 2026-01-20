export class Modal {
    constructor() {
        this.init();
    }

    init() {
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-ae-modal]');
            if (trigger) {
                const modalId = trigger.getAttribute('data-ae-modal');
                this.open(modalId);
            }

            if (e.target.closest('.btn-modal-close') || e.target.classList.contains('modal-overlay')) {
                const modal = e.target.closest('.modal-overlay');
                if (modal) this.close(modal);
            }
        });
    }

    open(id) {
        const modal = document.getElementById(id);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    close(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}
