export class Popover {
    constructor() {
        this.init();
    }

    init() {
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-ae-popover]');
            if (trigger) {
                const popoverId = trigger.getAttribute('data-ae-popover');
                this.toggle(popoverId, trigger);
                return;
            }

            // Close if clicking outside
            if (!e.target.closest('.popover-ae')) {
                document.querySelectorAll('.popover-ae.active').forEach(p => {
                    p.classList.remove('active');
                });
            }
        });
    }

    toggle(id, trigger) {
        const popover = document.getElementById(id);
        if (popover) {
            const isActive = popover.classList.contains('active');

            // Close others
            document.querySelectorAll('.popover-ae.active').forEach(p => p.classList.remove('active'));

            if (!isActive) {
                popover.classList.add('active');
            }
        }
    }
}
