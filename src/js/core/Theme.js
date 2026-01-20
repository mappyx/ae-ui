export class Theme {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.init();
    }

    init() {
        const savedTheme = localStorage.getItem('ae-theme') || 'light';
        document.documentElement.setAttribute('data-ae-theme', savedTheme);
        this.updateToggleIcon(savedTheme);

        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggle());
        }
    }

    toggle() {
        const currentTheme = document.documentElement.getAttribute('data-ae-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        document.documentElement.setAttribute('data-ae-theme', newTheme);
        localStorage.setItem('ae-theme', newTheme);
        this.updateToggleIcon(newTheme);
    }

    updateToggleIcon(theme) {
        if (!this.themeToggle) return;
        const icon = this.themeToggle.querySelector('i');
        if (icon && window.lucide) {
            const iconName = theme === 'light' ? 'moon' : 'sun';
            icon.setAttribute('data-lucide', iconName);
            window.lucide.createIcons();
        }
    }
}
