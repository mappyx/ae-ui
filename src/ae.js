/**
 * AE UI Core v1.8.0
 * Ultimate Expansion: Tabs, Floating Labels, and more.
 */

const AeUI = {
    theme: 'light',

    init: function () {
        console.log("AE UI v1.8.0 (Ultimate Expansion) initialized");
        this.loadTheme();
        this.setupAlertDismiss();
        this.setupModals();
        this.setupAccordions();
        this.setupProgressBars();
        this.setupToasts();
        this.setupTabs();
        this.setupSegmentedControls();
        this.setupDropdowns();
        this.setupCollapsibles();
        this.setupDrawers();
        this.setupPopovers();
        this.setupFloatingLabels();

        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    },

    loadTheme: function () {
        const savedTheme = localStorage.getItem('ae-theme') || 'light';
        this.setTheme(savedTheme);
    },

    setTheme: function (theme) {
        document.documentElement.setAttribute('data-ae-theme', theme);
        this.theme = theme;
        localStorage.setItem('ae-theme', theme);
    },

    toggleTheme: function () {
        const next = this.theme === 'light' ? 'dark' : 'light';
        this.setTheme(next);
        this.showToast(`Mode switched to ${next}`, 'info', 'sun');
    },

    setupTabs: function () {
        document.addEventListener('click', (e) => {
            const tabItem = e.target.closest('.tab-ae-item');
            if (tabItem) {
                const parent = tabItem.closest('.tabs-ae');
                const contentId = tabItem.getAttribute('data-ae-tab');

                // Active link
                parent.querySelectorAll('.tab-ae-item').forEach(i => i.classList.remove('active'));
                tabItem.classList.add('active');

                // Show content if any link exists by convention
                if (contentId) {
                    const content = document.getElementById(contentId);
                    if (content) {
                        const contentParent = content.parentElement;
                        // Only hide children that are direct siblings of the content
                        Array.from(contentParent.children).forEach(c => {
                            if (c.id) c.style.display = 'none';
                        });
                        content.style.display = 'block';
                    }
                }
            }
        });
    },

    setupSegmentedControls: function () {
        document.addEventListener('click', (e) => {
            const item = e.target.closest('.segmented-ae-item');
            if (item) {
                const parent = item.closest('.segmented-ae');
                parent.querySelectorAll('.segmented-ae-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
            }
        });
    },

    setupFloatingLabels: function () {
        // Minimal logic for polyfilling placeholder-shown if needed, 
        // though CSS :placeholder-shown handles most cases.
        document.querySelectorAll('.input-ae-floating input').forEach(input => {
            if (!input.placeholder) input.placeholder = " "; // Required for :placeholder-shown
        });
    },

    setupAlertDismiss: function () {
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
    },

    setupModals: function () {
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-ae-modal]')) {
                const modalId = e.target.getAttribute('data-ae-modal');
                const modal = document.getElementById(modalId);
                if (modal) modal.classList.add('active');
            }
            if (e.target.matches('.modal-overlay') || e.target.closest('.btn-modal-close')) {
                const modal = e.target.closest('.modal-overlay');
                if (modal) modal.classList.remove('active');
            }
        });
    },

    setupAccordions: function () {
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
    },

    setupProgressBars: function () {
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
    },

    setupToasts: function () {
        if (!document.querySelector('.toast-ae-container')) {
            const container = document.createElement('div');
            container.className = 'toast-ae-container';
            document.body.appendChild(container);
        }
    },

    showToast: function (message, type = 'success', iconName = 'check-circle') {
        const container = document.querySelector('.toast-ae-container');
        const toast = document.createElement('div');
        toast.className = `toast-ae toast-ae-${type}`;
        toast.innerHTML = `<i data-lucide="${iconName}" class="lucide-ae"></i><span>${message}</span>`;
        container.appendChild(toast);
        if (typeof lucide !== 'undefined') lucide.createIcons();
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            setTimeout(() => toast.remove(), 400);
        }, 3500);
    },

    setupDropdowns: function () {
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('.dropdown-ae');

            // Close other dropdowns
            if (!trigger || !trigger.classList.contains('active')) {
                document.querySelectorAll('.dropdown-ae.active').forEach(d => {
                    if (d !== trigger) d.classList.remove('active');
                });
            }

            if (trigger) {
                // Toggle current if clicking the trigger area (not the menu itself, unless it's an item)
                const isMenu = e.target.closest('.dropdown-ae-menu');
                if (!isMenu) {
                    trigger.classList.toggle('active');
                } else if (e.target.closest('.dropdown-item-ae')) {
                    trigger.classList.remove('active');
                }
            }
        });
    },

    setupCollapsibles: function () {
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('.collapsible-trigger-ae');
            if (trigger) {
                const parent = trigger.closest('.collapsible-ae');
                if (parent) {
                    parent.classList.toggle('active');
                }
            }
        });
    },

    setupDrawers: function () {
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-ae-drawer]');
            if (trigger) {
                const drawerId = trigger.getAttribute('data-ae-drawer');
                const drawer = document.getElementById(drawerId);
                // Create overlay if not exists
                let overlay = document.querySelector('.drawer-overlay-ae');
                if (!overlay) {
                    overlay = document.createElement('div');
                    overlay.className = 'modal-overlay drawer-overlay-ae';
                    document.body.appendChild(overlay);
                }
                if (drawer) {
                    drawer.classList.add('active');
                    overlay.classList.add('active');
                }
            }
            if (e.target.closest('.drawer-overlay-ae') || e.target.closest('.btn-drawer-close')) {
                document.querySelectorAll('.drawer-ae.active, .drawer-overlay-ae.active').forEach(el => {
                    el.classList.remove('active');
                });
            }
        });
    },

    setupPopovers: function () {
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('[data-ae-popover]');
            const popoverContainer = e.target.closest('.popover-ae');

            if (trigger) {
                const popoverId = trigger.getAttribute('data-ae-popover');
                const popover = document.getElementById(popoverId);
                if (popover) {
                    const isActive = popover.classList.contains('active');
                    // Close all others first
                    document.querySelectorAll('.popover-ae.active').forEach(p => p.classList.remove('active'));
                    // Toggle current
                    if (!isActive) popover.classList.add('active');
                }
            } else if (!popoverContainer) {
                // Clicking outside any popover and not on a trigger
                document.querySelectorAll('.popover-ae.active').forEach(p => p.classList.remove('active'));
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => AeUI.init());
