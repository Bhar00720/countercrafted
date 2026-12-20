document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (toggle && links) {
        toggle.addEventListener('click', () => {
            links.classList.toggle('open');
        });
    }

    // Category filter on blog.html
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.article-card[data-category]');
    if (filterBtns.length && cards.length) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const cat = btn.dataset.filter;
                cards.forEach(card => {
                    card.style.display = (cat === 'all' || card.dataset.category === cat) ? 'flex' : 'none';
                });
            });
        });
    }

    // Reading progress bar on article pages
    const articleBody = document.querySelector('.article-body');
    if (articleBody) {
        const bar = document.createElement('div');
        bar.className = 'read-progress';
        document.body.appendChild(bar);
        window.addEventListener('scroll', () => {
            const rect = articleBody.getBoundingClientRect();
            const total = articleBody.offsetHeight - window.innerHeight * 0.6;
            const scrolled = Math.max(0, -rect.top + 90);
            const pct = total > 0 ? Math.min(100, (scrolled / total) * 100) : 0;
            bar.style.width = pct.toFixed(1) + '%';
        }, { passive: true });
    }

    // Dual-Store Affiliate Geo-Router (US Amazon.com vs India Amazon.in)
    function detectDefaultStore() {
        try {
            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
            if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') return 'in';
        } catch (e) {}
        return 'us';
    }

    function applyStore(store) {
        const target = (store === 'in') ? 'in' : 'us';
        const label = (target === 'in') ? 'Amazon.in' : 'Amazon.com';
        document.querySelectorAll('a[data-us][data-in]').forEach(a => {
            a.href = (target === 'in') ? a.dataset.in : a.dataset.us;
        });
        document.querySelectorAll('.store-label').forEach(el => {
            el.textContent = label;
        });
        document.querySelectorAll('.store-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.store === target);
        });
    }

    const savedStore = localStorage.getItem('countercrafted_store') || detectDefaultStore();
    applyStore(savedStore);

    document.querySelectorAll('.store-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const chosen = btn.dataset.store;
            localStorage.setItem('countercrafted_store', chosen);
            applyStore(chosen);
        });
    });

    // Mobile Sticky Bottom CTA bar visibility
    const stickyCta = document.getElementById('mobileStickyCta');
    if (stickyCta) {
        const toggleSticky = () => {
            stickyCta.classList.toggle('visible', window.scrollY > 220);
        };
        window.addEventListener('scroll', toggleSticky, { passive: true });
        toggleSticky();
    }

    // Subtle Scroll-Reveal Animation
    const revealEls = document.querySelectorAll('.article-card, .gear-card, .panel-calc, .verdict-table-wrap');
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        revealEls.forEach(el => el.classList.add('reveal-init'));
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-in');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
        revealEls.forEach(el => obs.observe(el));
    }
});