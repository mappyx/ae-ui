export class Toast {
    constructor() {
        this.container = this.getOrCreateContainer();
    }

    getOrCreateContainer() {
        let container = document.querySelector('.toast-ae-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-ae-container';
            document.body.appendChild(container);
        }
        return container;
    }

    show(message, type = 'success', iconName = 'check-circle') {
        const toast = document.createElement('div');
        toast.className = `toast-ae toast-ae-${type}`;
        toast.innerHTML = `<i data-lucide="${iconName}"></i><span>${message}</span>`;
        this.container.appendChild(toast);

        if (window.lucide) window.lucide.createIcons();

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            setTimeout(() => toast.remove(), 400);
        }, 3500);
    }
}
