export class Tabs {
    constructor() {
        this.init();
    }

    init() {
        document.addEventListener('click', (e) => {
            const tabItem = e.target.closest('.tab-ae-item');
            if (tabItem) {
                const parent = tabItem.closest('.tabs-ae');
                const contentId = tabItem.getAttribute('data-ae-tab');

                // Active link
                parent.querySelectorAll('.tab-ae-item').forEach(i => i.classList.remove('active'));
                tabItem.classList.add('active');

                // Toggle content
                if (contentId) {
                    const content = document.getElementById(contentId);
                    if (content) {
                        const contentParent = content.parentElement;
                        Array.from(contentParent.children).forEach(c => {
                            if (c.id) c.style.display = 'none';
                        });
                        content.style.display = 'block';
                    }
                }
            }
        });
    }
}
