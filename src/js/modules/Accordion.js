export class Accordion {
    constructor() {
        this.init();
    }

    init() {
        document.addEventListener('click', (e) => {
            const header = e.target.closest('.accordion-ae-header');
            if (header) {
                const item = header.closest('.accordion-ae-item');
                const isAlreadyActive = item.classList.contains('active');
                const parent = item.closest('.accordion-ae');

                parent.querySelectorAll('.accordion-ae-item').forEach(i => i.classList.remove('active'));
                if (!isAlreadyActive) item.classList.add('active');
            }
        });
    }
}
