import { Theme } from './core/Theme';
import { Modal } from './modules/Modal';
import { Popover } from './modules/Popover';
import { Drawer } from './modules/Drawer';
import { Accordion } from './modules/Accordion';
import { Tabs } from './modules/Tabs';
import { Toast } from './modules/Toast';
import '../scss/main.scss';

class AEUI {
    constructor() {
        this.theme = new Theme();
        this.modal = new Modal();
        this.popover = new Popover();
        this.drawer = new Drawer();
        this.accordion = new Accordion();
        this.tabs = new Tabs();
        this.toast = new Toast();

        this.init();
    }

    init() {
        console.log("AE UI v1.0.0 initialized");
        this.setupDropdowns();
        this.setupSegmentedControls();
        this.setupProgressBars();
        this.setupFloatingLabels();
        this.setupCollapsibles();
        this.setupAlertDismiss();

        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    setupDropdowns() {
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('.dropdown-ae');
            if (!trigger || !trigger.classList.contains('active')) {
                document.querySelectorAll('.dropdown-ae.active').forEach(d => {
                    if (d !== trigger) d.classList.remove('active');
                });
            }

            if (trigger) {
                const isMenu = e.target.closest('.dropdown-ae-menu');
                if (!isMenu) {
                    trigger.classList.toggle('active');
                } else if (e.target.closest('.dropdown-item-ae')) {
                    trigger.classList.remove('active');
                }
            }
        });
    }

    setupSegmentedControls() {
        document.addEventListener('click', (e) => {
            const item = e.target.closest('.segmented-ae-item');
            if (item) {
                const parent = item.closest('.segmented-ae');
                parent.querySelectorAll('.segmented-ae-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
            }
        });
    }

    setupProgressBars() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const val = bar.getAttribute('data-ae-value');
                    bar.style.width = val + '%';
                }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.progress-ae-bar[data-ae-value]').forEach(bar => observer.observe(bar));
    }

    setupFloatingLabels() {
        document.querySelectorAll('.input-ae-floating input').forEach(input => {
            if (!input.placeholder) input.placeholder = " ";
        });
    }

    setupCollapsibles() {
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('.collapsible-trigger-ae');
            if (trigger) {
                const parent = trigger.closest('.collapsible-ae');
                if (parent) parent.classList.toggle('active');
            }
        });
    }

    setupAlertDismiss() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('.alert-ae-dismiss')) {
                const alert = e.target.closest('.alert-ae');
                if (alert) {
                    alert.style.opacity = '0';
                    alert.style.transform = 'scale(0.95)';
                    setTimeout(() => alert.remove(), 300);
                }
            }
        });
    }

    showToast(message, type, icon) {
        this.toast.show(message, type, icon);
    }
}

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
    window.AE = new AEUI();
});
