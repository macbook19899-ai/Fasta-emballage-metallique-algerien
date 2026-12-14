// Affichage du catalogue (accueil, page produits, fiche produit)
import { CATEGORIES, PRODUCTS, WHATSAPP } from './products-data.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const catById = (id) => CATEGORIES.find((c) => c.id === id);
const productsOf = (catId) => PRODUCTS.filter((p) => p.cat === catId);
const productUrl = (p) => `./produit.html?id=${encodeURIComponent(p.id)}`;
const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const devisText = (p) => `Bonjour FASTA, je souhaite un devis pour : ${p.name} (réf. ${p.id}). Quantité : `;

function productCard(p) {
    const cat = catById(p.cat);
    const highlights = p.specs.filter(([k]) => /capacit|diam|dimension|format/i.test(k)).slice(0, 2);
    return `
    <a class="product-card" href="${productUrl(p)}">
        <div class="product-card-img"><img src="${esc(p.images[0])}" alt="${esc(p.name)}" loading="lazy"></div>
        <div class="product-card-body">
            <span class="product-card-cat">${esc(cat ? cat.name : '')}</span>
            <h3>${esc(p.name)}</h3>
            ${highlights.map(([k, v]) => `<p><strong>${esc(k)} :</strong> ${esc(v)}</p>`).join('')}
            <span class="product-card-link">Voir le produit <i class="fas fa-arrow-right"></i></span>
        </div>
    </a>`;
}

function emptyCategory(cat) {
    return `
    <div class="catalog-empty">
        <i class="fas ${esc(cat.icon)}"></i>
        <h3>${esc(cat.name)}</h3>
        <p>Les fiches de cette gamme arrivent bientôt sur le site. Contactez-nous pour recevoir les modèles disponibles.</p>
        <a class="btn btn-primary" href="${waLink(`Bonjour FASTA, je souhaite voir vos modèles : ${cat.name}.`)}" target="_blank"><i class="fab fa-whatsapp"></i> Demander les modèles</a>
    </div>`;
}

/* ---------- Accueil : cartes des gammes + nouveautés ---------- */
function renderHome() {
    const cats = document.getElementById('home-categories');
    if (cats) {
        cats.innerHTML = CATEGORIES.map((c) => {
            const n = productsOf(c.id).length;
            return `
            <a class="category-card" href="./products.html?cat=${c.id}">
                <div class="category-card-visual">${c.cover ? `<img src="${esc(c.cover)}" alt="${esc(c.name)}">` : `<i class="fas ${esc(c.icon)}"></i>`}</div>
                <div class="category-card-body">
                    <h3>${esc(c.name)}</h3>
                    <p>${esc(c.short)}</p>
                    <span class="product-card-link">${n ? `${n} produit${n > 1 ? 's' : ''}` : 'Bientôt en ligne'} <i class="fas fa-arrow-right"></i></span>
                </div>
            </a>`;
        }).join('');
    }

    const latest = document.getElementById('home-latest');
    if (latest) {
        const list = [...PRODUCTS].sort((a, b) => (b.added || '').localeCompare(a.added || '')).slice(0, 3);
        latest.innerHTML = list.map(productCard).join('');
        const section = latest.closest('section');
        if (section) section.style.display = list.length ? '' : 'none';
    }
}

/* ---------- Page produits : onglets + grille ---------- */
function renderCatalog() {
    const grid = document.getElementById('catalog-grid');
    const tabs = document.getElementById('catalog-tabs');
    if (!grid || !tabs) return;

    const params = new URLSearchParams(location.search);
    let current = params.get('cat');
    if (current && !catById(current)) current = null;

    const draw = () => {
        tabs.innerHTML = [
            `<button class="catalog-tab${!current ? ' active' : ''}" data-cat="">Tous <span>${PRODUCTS.length}</span></button>`,
            ...CATEGORIES.map((c) => `<button class="catalog-tab${current === c.id ? ' active' : ''}" data-cat="${c.id}"><i class="fas ${esc(c.icon)}"></i> ${esc(c.name)} <span>${productsOf(c.id).length}</span></button>`)
        ].join('');

        const title = document.getElementById('catalog-title');
        const intro = document.getElementById('catalog-intro');
        const cat = current ? catById(current) : null;
        if (title) title.textContent = cat ? cat.name : 'Nos produits';
        if (intro) intro.textContent = cat ? cat.short : 'Emballages métalliques en fer blanc fabriqués à Constantine. Choisissez une gamme ou ouvrez un produit pour voir sa fiche.';
        document.title = `${cat ? cat.name : 'Nos produits'} — FASTA Emballage`;

        if (cat) {
            const list = productsOf(cat.id);
            grid.innerHTML = list.length ? list.map(productCard).join('') : emptyCategory(cat);
        } else {
            grid.innerHTML = CATEGORIES.map((c) => {
                const list = productsOf(c.id);
                return `
                <div class="catalog-group">
                    <div class="catalog-group-head">
                        <h2><i class="fas ${esc(c.icon)}"></i> ${esc(c.name)}</h2>
                        <p>${esc(c.short)}</p>
                    </div>
                    ${list.length ? `<div class="product-grid">${list.map(productCard).join('')}</div>` : emptyCategory(c)}
                </div>`;
            }).join('');
        }
        grid.classList.toggle('product-grid', !!cat && productsOf(cat.id).length > 0);
    };

    tabs.addEventListener('click', (e) => {
        const b = e.target.closest('.catalog-tab');
        if (!b) return;
        current = b.dataset.cat || null;
        const url = current ? `?cat=${current}` : location.pathname;
        history.replaceState(null, '', url);
        draw();
    });

    draw();
}

/* ---------- Fiche produit ---------- */
function renderProduct() {
    const root = document.getElementById('product-root');
    if (!root) return;

    const id = new URLSearchParams(location.search).get('id');
    const p = PRODUCTS.find((x) => x.id === id);

    if (!p) {
        root.innerHTML = `
        <div class="catalog-empty">
            <i class="fas fa-box-open"></i>
            <h3>Produit introuvable</h3>
            <p>Ce produit n'existe pas ou a été déplacé.</p>
            <a class="btn btn-dark" href="./products.html">Voir tous les produits</a>
        </div>`;
        return;
    }

    const cat = catById(p.cat);
    document.title = `${p.name} — FASTA Emballage`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', `${p.name} : ${p.short} Fabricant d'emballages métalliques en Algérie.`);

    const variants = p.famille ? PRODUCTS.filter((x) => x.famille === p.famille && x.id !== p.id) : [];
    const similar = productsOf(p.cat).filter((x) => x.id !== p.id && !variants.includes(x)).slice(0, 3);
    const fermetures = p.fermetures || [];

    root.innerHTML = `
    <nav class="breadcrumb">
        <a href="./index.html">Accueil</a> <i class="fas fa-chevron-right"></i>
        <a href="./products.html">Produits</a> <i class="fas fa-chevron-right"></i>
        <a href="./products.html?cat=${cat.id}">${esc(cat.name)}</a>
    </nav>

    <div class="product-layout">
        <div class="product-gallery">
            <div class="product-main-img">
                <img id="main-img" src="${esc(p.images[0])}" alt="${esc(p.name)}">
                ${p.images.length > 1 ? `
                <button class="gal-arrow gal-prev" aria-label="Photo précédente"><i class="fas fa-chevron-left"></i></button>
                <button class="gal-arrow gal-next" aria-label="Photo suivante"><i class="fas fa-chevron-right"></i></button>
                <span class="gal-count"><span id="gal-index">1</span> / ${p.images.length}</span>` : ''}
            </div>
            ${p.images.length > 1 ? `<div class="product-thumbs">${p.images.map((src, i) => `<button class="${i === 0 ? 'active' : ''}" data-src="${esc(src)}"><img src="${esc(src)}" alt=""></button>`).join('')}</div>` : ''}
        </div>

        <div class="product-summary">
            <span class="eyebrow">${esc(cat.name)}</span>
            <h1>${esc(p.name)}</h1>
            <p class="product-lead">${esc(p.short)}</p>

            <dl class="spec-list">
                ${p.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
            </dl>

            <div class="product-actions">
                <a class="btn btn-whatsapp" href="${waLink(devisText(p))}" target="_blank"><i class="fab fa-whatsapp"></i> Devis par WhatsApp</a>
                <a class="btn btn-dark" href="./index.html?message=${encodeURIComponent(devisText(p))}#contact"><i class="fas fa-envelope"></i> Devis par e-mail</a>
            </div>
            ${p.fiche ? `<a class="tech-doc" href="${esc(p.fiche)}" target="_blank"><i class="fas fa-file-pdf"></i> Fiche technique (PDF)</a>` : ''}

            <ul class="product-assurances">
                <li><i class="fas fa-industry"></i> Fabriqué à Constantine</li>
                <li><i class="fas fa-print"></i> Impression personnalisée possible</li>
                <li><i class="fas fa-truck"></i> Livraison en Algérie</li>
                <li><i class="fas fa-recycle"></i> Acier 100 % recyclable</li>
            </ul>
        </div>
    </div>

    ${fermetures.length ? `
    <section class="prod-section">
        <h2 class="line-title"><span>Fermetures disponibles</span></h2>
        <div class="closure-grid">
            ${fermetures.map((f) => `
            <div class="closure-card">
                <div class="closure-img">${f.image ? `<img src="${esc(f.image)}" alt="${esc(f.name)}" loading="lazy">` : '<i class="fas fa-circle-notch"></i>'}</div>
                <p>${esc(f.name)}</p>
            </div>`).join('')}
        </div>
    </section>` : ''}

    ${p.plan ? `
    <section class="prod-section">
        <h2 class="line-title"><span>Plan technique</span></h2>
        <div class="plan-box"><img src="${esc(p.plan)}" alt="Plan technique : ${esc(p.name)}" loading="lazy"></div>
    </section>` : ''}

    ${variants.length ? `
    <section class="prod-section">
        <h2 class="line-title"><span>Choisir un autre format</span></h2>
        <div class="product-grid">${variants.map(productCard).join('')}</div>
    </section>` : ''}

    ${similar.length ? `
    <div class="similar">
        <h2>Dans la même gamme</h2>
        <div class="product-grid">${similar.map(productCard).join('')}</div>
    </div>` : ''}`;

    // Galerie : flèches, miniatures, clavier et glissement
    let idx = 0;
    const show = (i) => {
        idx = (i + p.images.length) % p.images.length;
        const img = document.getElementById('main-img');
        img.src = p.images[idx];
        if (img.animate) {
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            img.animate(reduce
                ? [{ opacity: 0.6 }, { opacity: 1 }]
                : [{ opacity: 0.6, filter: 'blur(2px)', transform: 'scale(0.98)' }, { opacity: 1, filter: 'blur(0)', transform: 'scale(1)' }],
                { duration: 220, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
        }
        const counter = document.getElementById('gal-index');
        if (counter) counter.textContent = idx + 1;
        root.querySelectorAll('.product-thumbs button').forEach((x, j) => x.classList.toggle('active', j === idx));
    };
    root.querySelectorAll('.product-thumbs button').forEach((b, j) => b.addEventListener('click', () => show(j)));
    const prev = root.querySelector('.gal-prev');
    const next = root.querySelector('.gal-next');
    if (prev) prev.addEventListener('click', () => show(idx - 1));
    if (next) next.addEventListener('click', () => show(idx + 1));
    if (p.images.length > 1) {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') show(idx - 1);
            if (e.key === 'ArrowRight') show(idx + 1);
        });
        const box = root.querySelector('.product-main-img');
        let startX = null;
        box.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
        box.addEventListener('touchend', (e) => {
            if (startX === null) return;
            const dx = e.changedTouches[0].clientX - startX;
            if (Math.abs(dx) > 40) show(dx < 0 ? idx + 1 : idx - 1);
            startX = null;
        });
    }
}

renderHome();
renderCatalog();
renderProduct();

// Apparition douce des blocs de l'accueil, une seule fois, au défilement
function revealHome() {
    if (!document.getElementById('home-categories') || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = document.querySelectorAll('.section-head, .category-card, #home-latest .product-card, .industry-card, .sustainability-card');
    const io = new IntersectionObserver((entries) => {
        let n = 0;
        entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const el = e.target;
            io.unobserve(el);
            el.classList.remove('rv-wait');
            el.animate(reduce
                ? [{ opacity: 0 }, { opacity: 1 }]
                : [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'translateY(0)' }],
                { duration: reduce ? 200 : 500, delay: Math.min(n, 4) * 60, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'backwards' });
            n++;
        });
    }, { rootMargin: '0px 0px -60px 0px' });
    items.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight) return; // déjà visible : on ne cache rien
        el.classList.add('rv-wait');
        io.observe(el);
    });
}
revealHome();
