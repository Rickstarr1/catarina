/* =========================================================
   CATARINA — shared script
   Edit PRODUCTS (clothes) and OPTIONS (custom-order swatches)
   below. All images live in the /images folder.
   ========================================================= */

const P = 'images/productos/';

const PRODUCTS = [
    {
        id: 'sueter-waffle-verde',
        name: 'Suéter Waffle Verde Bosque',
        cat: 'Suéteres',
        price: 890,
        tag: 'Nuevo',
        desc: 'Suéter de punto waffle con cuello redondo y vivo rosa en el interior. Corte holgado de hombro caído, puños y bajo en resorte.',
        details: ['Punto waffle tejido en México', 'Vivo rosa en el cuello', 'Corte relajado'],
        gallery: [P + 'detalle-waffle-verde.jpg'],
        variants: [{ color: 'Verde bosque', hex: '#2f4130', img: P + 'sueter-waffle-verde.jpg' }]
    },
    {
        id: 'sueter-rayas-marfil',
        name: 'Suéter Rayas Marfil',
        cat: 'Suéteres',
        price: 890,
        tag: 'Más vendido',
        desc: 'Suéter de punto waffle color marfil con rayas negras en el cuerpo y las mangas. Un clásico que combina con todo.',
        details: ['Punto waffle tejido en México', 'Rayas tejidas, no impresas', 'Corte relajado'],
        gallery: [P + 'detalle-rayas-marfil.jpg'],
        variants: [{ color: 'Marfil con negro', hex: '#efe9d8', img: P + 'sueter-rayas-marfil.jpg' }]
    },
    {
        id: 'pantalon-cable',
        name: 'Pantalón Tejido Cable',
        cat: 'Pantalones',
        price: 750,
        tag: 'Nuevo',
        expand: true,   // show one card per color on the Ropa page
        desc: 'Pantalón de pierna amplia en punto de trenza, con pretina de resorte tejido. Suave, cómodo y con mucha caída.',
        details: ['Punto de trenza (cable)', 'Pretina elástica tejida', 'Pierna amplia'],
        gallery: [P + 'detalle-cable.jpg'],
        variants: [
            { color: 'Arena',     hex: '#d6c4a6', img: P + 'pantalon-cable-arena.jpg' },
            { color: 'Rosa palo', hex: '#dcb2a8', img: P + 'pantalon-cable-rosa-palo.jpg' },
            { color: 'Terracota', hex: '#b0533c', img: P + 'pantalon-cable-terracota.jpg' },
            { color: 'Vino',      hex: '#621a25', img: P + 'pantalon-cable-vino.jpg' },
            { color: 'Camel',     hex: '#a67853', img: P + 'pantalon-cable-camel.jpg' },
            { color: 'Mostaza',   hex: '#c79530', img: P + 'pantalon-cable-mostaza.jpg' },
            { color: 'Orquídea',  hex: '#9c4c8c', img: P + 'pantalon-cable-orquidea.jpg' },
            { color: 'Olivo',     hex: '#5d6136', img: P + 'pantalon-cable-olivo.jpg' }
        ]
    }
];

/* Yarn & thread catalog (upright cone photos in images/catalogo) */
const CATALOG = {
    estambre: [
        { name: 'Amarillo', hex: '#f4b90e', img: 'images/catalogo/estambre-amarillo.jpg' },
        { name: 'Mostaza', hex: '#c0902b', img: 'images/catalogo/estambre-mostaza.jpg' },
        { name: 'Terracota', hex: '#e45d4a', img: 'images/catalogo/estambre-terracota.jpg' },
        { name: 'Rojo cardenal', hex: '#a71e3c', img: 'images/catalogo/estambre-rojo-cardenal.jpg' },
        { name: 'Camel', hex: '#be9671', img: 'images/catalogo/estambre-camel.jpg' },
        { name: 'Arena', hex: '#e0c29a', img: 'images/catalogo/estambre-arena.jpg' },
        { name: 'Crema', hex: '#e8dec6', img: 'images/catalogo/estambre-crema.jpg' },
        { name: 'Rosa palo', hex: '#f0cbbb', img: 'images/catalogo/estambre-rosa-palo.jpg' },
        { name: 'Gris perla', hex: '#d3dadd', img: 'images/catalogo/estambre-gris-perla.jpg' }
    ],
    hilo: [
        { name: 'Blanco', hex: '#f6f6f1', img: 'images/catalogo/hilo-blanco.jpg' },
        { name: 'Crema', hex: '#ece2c6', img: 'images/catalogo/hilo-crema.jpg' },
        { name: 'Amarillo', hex: '#e4aa01', img: 'images/catalogo/hilo-amarillo.jpg' },
        { name: 'Naranja', hex: '#ff7e20', img: 'images/catalogo/hilo-naranja.jpg' },
        { name: 'Rosa', hex: '#d6879f', img: 'images/catalogo/hilo-rosa.jpg' },
        { name: 'Lila', hex: '#c4a3e2', img: 'images/catalogo/hilo-lila.jpg' },
        { name: 'Vino', hex: '#56051e', img: 'images/catalogo/hilo-vino.jpg' },
        { name: 'Verde salvia', hex: '#7a8960', img: 'images/catalogo/hilo-verde-salvia.jpg' },
        { name: 'Olivo', hex: '#5b5537', img: 'images/catalogo/hilo-olivo.jpg' }
    ],
};

/* Custom-order options shown on the Consulta Personal page */
const S = 'images/swatches/';
const OPTIONS = [
    {
        key: 'cordon', title: 'Color de cordón', note: 'Para pretinas y cordones de ajuste.',
        items: [
            ['Camel', 'cordon-camel'], ['Rosa palo', 'cordon-rosa-palo'], ['Naranja', 'cordon-naranja'],
            ['Rosa mexicano', 'cordon-rosa-mexicano'], ['Frambuesa', 'cordon-frambuesa'], ['Vino', 'cordon-vino'], ['Lila', 'cordon-lila']
        ]
    },
    {
        key: 'estambre', title: 'Color de estambre', note: 'El color principal de tu prenda tejida.',
        items: [
            ['Amarillo', 'estambre-amarillo'], ['Mostaza', 'estambre-mostaza'], ['Terracota', 'estambre-terracota'],
            ['Rojo cardenal', 'estambre-rojo-cardenal'], ['Camel', 'estambre-camel'], ['Arena', 'estambre-arena'],
            ['Crema', 'estambre-crema'], ['Rosa palo', 'estambre-rosa-palo'], ['Gris perla', 'estambre-gris-perla']
        ]
    },
    {
        key: 'hilo', title: 'Hilo para detalles', note: 'Para vivos, bordados y costuras visibles.',
        items: [
            ['Blanco', 'hilo-blanco'], ['Crema', 'hilo-crema'], ['Amarillo', 'hilo-amarillo'], ['Naranja', 'hilo-naranja'],
            ['Rosa', 'hilo-rosa'], ['Lila', 'hilo-lila'], ['Vino', 'hilo-vino'], ['Verde salvia', 'hilo-verde-salvia'], ['Olivo', 'hilo-olivo']
        ]
    }
];

/* WhatsApp: country code + number, digits only (US +1 312-978-1993).
   To switch to the business number later, change only this line. */
const WHATSAPP_NUMBER = '13129781993';
const waLink = text => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

/* Puesto físico. Pon el horario cuando lo tengas, por ejemplo: open: '09:00', close: '15:00'
   (déjalo en null para que solo diga "Todos los domingos"). */
const LOCATION = {
    place: 'Plaza Textil Metropolitana',
    city: 'Moroleón',
    day: 0,            // 0 = domingo
    open: null,
    close: null,
    mapEmbed: 'https://www.google.com/maps?q=Plaza+Textil+Metropolitana,+Morole%C3%B3n,+Guanajuato&output=embed'
};

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const money = n => '$' + n.toLocaleString('es-MX') + ' MXN';
const findProduct = id => PRODUCTS.find(p => p.id === id);

/* One card per product, or one per color when product.expand is set */
function cardList(products, colorFilter) {
    const out = [];
    products.forEach(p => {
        if (p.expand) {
            p.variants.forEach((v, i) => {
                if (!colorFilter || colorFilter === v.color) out.push({ p, i });
            });
        } else if (!colorFilter || p.variants.some(v => v.color === colorFilter)) {
            out.push({ p, i: 0 });
        }
    });
    return out;
}

function cardHTML({ p, i }) {
    const v = p.variants[i];
    const tagClass = p.tag === 'Nuevo' ? 'card-tag red' : 'card-tag';
    const title = p.expand ? `${p.name} — ${v.color}` : p.name;
    const n = p.variants.length;
    const dots = n > 1
        ? `<div class="dots">${p.variants.map((x, j) => `<span style="background:${x.hex}" class="${j === i ? 'on' : ''}" title="${x.color}"></span>`).join('')}</div>`
        : '';
    return `
        <article class="card reveal" data-id="${p.id}" data-v="${i}" tabindex="0" aria-label="${title}">
            <div class="card-media">
                <img src="${v.img}" alt="${title}" loading="lazy">
                ${p.tag ? `<span class="${tagClass}">${p.tag}</span>` : ''}
            </div>
            <div class="card-body">
                <div class="card-name">${title}</div>
                <div class="card-cat">${p.cat}</div>
                ${dots}
                <div class="card-colors">${n} ${n === 1 ? 'color' : 'colores'}</div>
                <div class="card-price">${money(p.price)}</div>
            </div>
        </article>`;
}

/* ---------- Quick view modal ---------- */
function setupModal() {
    const modal = document.getElementById('quickview');
    if (!modal) return;
    const $ = s => modal.querySelector(s);
    const mainImg = $('.qv-main');
    const thumbs = $('.qv-thumbs');
    const sizes = $('.sizes');
    const colorsWrap = $('.qv-colors');
    const ask = $('.ask');
    let cur = null, vi = 0, size = '';

    sizes.innerHTML = SIZES.map(s => `<button type="button">${s}</button>`).join('');
    sizes.addEventListener('click', e => {
        if (e.target.tagName !== 'BUTTON') return;
        sizes.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        size = e.target.textContent;
        updateAsk();
    });

    function updateAsk() {
        const q = new URLSearchParams({ producto: cur.name, color: cur.variants[vi].color });
        if (size) q.set('talla', size);
        ask.href = 'inquiry.html?' + q.toString();
        const wa = $('.qv-whatsapp');
        if (wa) {
            const color = cur.variants.length > 1 ? ` en color ${cur.variants[vi].color}` : '';
            const talla = size ? `, talla ${size}` : '';
            wa.href = waLink(`Hola Catarina, me interesa el ${cur.name}${color}${talla}. ¿Está disponible?`);
        }
    }

    function showVariant(i) {
        vi = i;
        const v = cur.variants[i];
        const imgs = [v.img, ...cur.gallery];
        mainImg.src = v.img;
        mainImg.alt = `${cur.name} — ${v.color}`;
        thumbs.innerHTML = imgs.map((src, j) => `<button type="button" class="${j === 0 ? 'on' : ''}" data-src="${src}"><img src="${src}" alt=""></button>`).join('');
        $('.qv-color-name').textContent = v.color;
        colorsWrap.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === i));
        updateAsk();
    }

    thumbs.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        thumbs.querySelectorAll('button').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        mainImg.src = b.dataset.src;
    });
    colorsWrap.addEventListener('click', e => {
        const b = e.target.closest('button'); if (b) showVariant(+b.dataset.i);
    });

    function open(id, i) {
        cur = findProduct(id); if (!cur) return;
        size = '';
        sizes.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        $('h2').textContent = cur.name;
        $('.card-cat').textContent = cur.cat;
        $('.card-price').textContent = money(cur.price);
        $('.desc').textContent = cur.desc;
        $('.qv-details').innerHTML = cur.details.map(d => `<li>${d}</li>`).join('');
        colorsWrap.innerHTML = cur.variants.map((v, j) =>
            `<button type="button" data-i="${j}" title="${v.color}" aria-label="${v.color}"><img src="${v.img}" alt=""></button>`).join('');
        $('.qv-color-block').style.display = cur.variants.length > 1 ? '' : 'none';
        showVariant(i || 0);
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
        $('.modal-close').focus();
    }
    function close() {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }
    window.openProduct = open;

    document.addEventListener('click', e => {
        const card = e.target.closest('.card');
        if (card) open(card.dataset.id, +card.dataset.v);
    });
    document.addEventListener('keydown', e => {
        const a = document.activeElement;
        if (e.key === 'Enter' && a.classList.contains('card')) open(a.dataset.id, +a.dataset.v);
        if (e.key === 'Escape') close();
    });
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    $('.modal-close').addEventListener('click', close);
}

/* ---------- Scroll reveal ---------- */
function setupReveal() {
    const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
            if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));
}

/* ---------- Header + mobile menu ---------- */
function setupHeader() {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');
    window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 10));
    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('open');
            toggle.classList.toggle('open', isOpen);
            toggle.setAttribute('aria-expanded', isOpen);
        });
    }
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
}

/* ---------- Home page ---------- */
function setupHome() {
    const rail = document.getElementById('new-rail');
    if (rail) rail.innerHTML = cardList(PRODUCTS).map(cardHTML).join('');

    const showcase = document.getElementById('showcase');
    if (showcase) showcase.innerHTML = PRODUCTS.map(p => cardHTML({ p, i: p.expand ? 2 : 0 })).join('');

    const catGrid = document.getElementById('catalog-grid');
    const catTabs = document.getElementById('catalog-tabs');
    if (catGrid && catTabs) {
        const drawCat = key => {
            catTabs.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.k === key));
            const banner = document.getElementById('catalog-banner-img');
            if (banner) banner.src = `images/catalogo/linea-${key}.jpg`;
            catGrid.innerHTML = CATALOG[key].map(x => `
                <a class="cone-card reveal" href="inquiry.html?${key}=${encodeURIComponent(x.name)}">
                    <div class="cone-media"><img src="${x.img}" alt="${key === 'hilo' ? 'Hilo' : 'Estambre'} ${x.name}" loading="lazy"></div>
                    <div class="cone-body"><span class="cone-dot" style="background:${x.hex}"></span>${x.name}</div>
                    <div class="cone-sub">${key === 'hilo' ? 'Hilo para detalles' : 'Estambre'} · Elegir</div>
                </a>`).join('');
            setupReveal();
        };
        catTabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) drawCat(b.dataset.k); });
        drawCat('estambre');
    }

    const picker = document.getElementById('home-colors');
    if (picker) {
        const pants = findProduct('pantalon-cable');
        picker.innerHTML = pants.variants.map((v, i) =>
            `<button type="button" data-i="${i}"><span style="background:${v.hex}"></span>${v.color}</button>`).join('');
        picker.addEventListener('click', e => {
            const b = e.target.closest('button');
            if (b && window.openProduct) window.openProduct('pantalon-cable', +b.dataset.i);
        });
    }
}

/* ---------- Clothes page ---------- */
function setupShop() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    const count = document.getElementById('count');
    const sort = document.getElementById('sort');
    const catList = document.getElementById('cats');
    const colorBox = document.getElementById('color-filter');
    const params = new URLSearchParams(location.search);
    const cats = ['Todo', ...new Set(PRODUCTS.map(p => p.cat))];
    let activeCat = params.get('cat') || 'Todo';
    let activeColor = params.get('color') || '';

    catList.innerHTML = cats.map(c => `<li><button type="button" data-cat="${c}">${c}</button></li>`).join('');
    const allColors = [];
    PRODUCTS.forEach(p => p.variants.forEach(v => { if (!allColors.some(c => c.color === v.color)) allColors.push(v); }));
    colorBox.innerHTML = allColors.map(v =>
        `<button type="button" data-color="${v.color}"><span style="background:${v.hex}"></span>${v.color}</button>`).join('');

    function render() {
        catList.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.cat === activeCat));
        colorBox.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.color === activeColor));
        let list = cardList(PRODUCTS.filter(p => activeCat === 'Todo' || p.cat === activeCat), activeColor);
        if (sort.value === 'low') list.sort((a, b) => a.p.price - b.p.price);
        if (sort.value === 'high') list.sort((a, b) => b.p.price - a.p.price);
        if (sort.value === 'new') list.sort((a, b) => (b.p.tag === 'Nuevo') - (a.p.tag === 'Nuevo'));
        grid.innerHTML = list.length ? list.map(cardHTML).join('') : '<p class="empty">No hay productos con estos filtros.</p>';
        count.textContent = `(${list.length})`;
        setupReveal();
    }

    catList.addEventListener('click', e => {
        if (e.target.dataset.cat) { activeCat = e.target.dataset.cat; render(); }
    });
    colorBox.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        activeColor = activeColor === b.dataset.color ? '' : b.dataset.color;
        render();
    });
    sort.addEventListener('change', render);
    render();
}

/* ---------- Scrolling showcase strip (Consulta Personal) ---------- */
function setupStrip() {
    const track = document.getElementById('strip-track');
    if (!track) return;
    // clothes: every product color
    const clothes = [];
    PRODUCTS.forEach(p => p.variants.forEach(v => clothes.push({ img: v.img, alt: `${p.name} ${v.color}` })));
    // rolls: alternate estambre and hilo
    const rolls = [];
    const n = Math.max(CATALOG.estambre.length, CATALOG.hilo.length);
    for (let i = 0; i < n; i++) {
        if (CATALOG.estambre[i]) rolls.push({ img: CATALOG.estambre[i].img, alt: `Estambre ${CATALOG.estambre[i].name}` });
        if (CATALOG.hilo[i]) rolls.push({ img: CATALOG.hilo[i].img, alt: `Hilo ${CATALOG.hilo[i].name}` });
    }
    // alternate: clothing, roll, clothing, roll...
    const items = [];
    const len = Math.max(clothes.length, rolls.length);
    for (let i = 0; i < len; i++) {
        items.push({ ...clothes[i % clothes.length], kind: 'ropa' });
        items.push({ ...rolls[i % rolls.length], kind: 'rollo' });
    }
    const html = items.map(x => `<div class="strip-item ${x.kind}"><img src="${x.img}" alt="${x.alt}" loading="lazy"></div>`).join('');
    // two identical copies so the loop is seamless
    track.innerHTML = html + html;
    // keep the speed gentle regardless of how many items there are (~40px per second)
    requestAnimationFrame(() => {
        const half = track.scrollWidth / 2;
        track.style.animationDuration = Math.max(40, half / 40) + 's';
    });
}

/* ---------- Inquiry page ---------- */
// Web3Forms access key: messages are delivered to the email registered with Web3Forms.
const WEB3FORMS_KEY = '47d883de-e8ee-4241-ae40-14d8a534fc75';

function setupInquiry() {
    const form = document.getElementById('inquiry-form');
    if (!form) return;
    const params = new URLSearchParams(location.search);

    // product select (each color listed)
    const productSel = form.querySelector('#producto');
    productSel.innerHTML = '<option value="">Ninguno / pieza a la medida</option>' +
        PRODUCTS.map(p => p.variants.length > 1
            ? `<optgroup label="${p.name}">${p.variants.map(v => `<option>${p.name} — ${v.color}</option>`).join('')}</optgroup>`
            : `<option>${p.name}</option>`).join('');
    if (params.get('producto')) {
        const p = PRODUCTS.find(x => x.name === params.get('producto'));
        productSel.value = p && p.variants.length > 1 && params.get('color') ? `${p.name} — ${params.get('color')}` : params.get('producto');
    }
    if (params.get('talla')) form.querySelector('#talla').value = params.get('talla');

    // swatch pickers
    const wrap = document.getElementById('options');
    wrap.innerHTML = OPTIONS.map(g => `
        <fieldset class="swatch-group">
            <legend>${g.title} <span class="picked" data-for="${g.key}">Sin elegir</span></legend>
            <p class="form-note">${g.note}</p>
            <div class="swatches${CATALOG[g.key] ? ' cones' : ''}">
                ${g.items.map(([name, file], i) => {
                    const cone = CATALOG[g.key] && CATALOG[g.key].find(x => x.name === name);
                    return `
                    <input type="radio" name="${g.key}" id="${g.key}-${i}" value="${name}">
                    <label for="${g.key}-${i}" title="${name}" class="${cone ? 'is-cone' : ''}">
                        <img src="${cone ? cone.img : S + file + '.png'}" alt="${name}" loading="lazy">
                        <span>${name}</span>
                    </label>`;
                }).join('')}
            </div>
        </fieldset>`).join('');
    OPTIONS.forEach(g => {
        const want = params.get(g.key);
        const inp = want && [...wrap.querySelectorAll(`input[name="${g.key}"]`)].find(i => i.value === want);
        if (inp) { inp.checked = true; wrap.querySelector(`.picked[data-for="${g.key}"]`).textContent = want; }
    });
    if (params.get('estambre') || params.get('hilo')) {
        const t = form.querySelector('#t1'); if (t) t.checked = true;
    }
    wrap.addEventListener('change', e => {
        const tag = wrap.querySelector(`.picked[data-for="${e.target.name}"]`);
        if (tag) tag.textContent = e.target.value;
    });

    const btn = form.querySelector('button[type="submit"]');
    const ok = document.getElementById('form-success');
    const err = document.getElementById('form-error');

    form.addEventListener('submit', async e => {
        e.preventDefault();
        ok.classList.remove('show'); err.classList.remove('show');
        if (!form.reportValidity()) return;
        const d = new FormData(form);
        if (d.get('botcheck')) return;   // spam bot filled the hidden field
        const payload = {
            access_key: WEB3FORMS_KEY,
            subject: `Consulta personal — ${d.get('tipo')} — ${d.get('nombre')}`,
            from_name: 'Catarina — sitio web',
            replyto: d.get('correo'),
            'Nombre': d.get('nombre'),
            'Correo': d.get('correo'),
            'Teléfono': d.get('telefono') || '—',
            'Contacto preferido': d.get('contacto'),
            'Tipo de consulta': d.get('tipo'),
            'Producto': d.get('producto') || '—',
            'Talla': d.get('talla') || '—'
        };
        OPTIONS.forEach(g => { payload[g.title] = d.get(g.key) || '—'; });
        payload['Mensaje'] = d.get('mensaje');

        const label = btn.textContent;
        btn.disabled = true; btn.textContent = 'Enviando…';
        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify(payload)
            });
            const json = await res.json();
            if (!json.success) throw new Error(json.message || 'Error');
            form.reset();
            wrap.querySelectorAll('.picked').forEach(p => { p.textContent = 'Sin elegir'; });
            ok.classList.add('show');
            ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } catch (ex) {
            err.classList.add('show');
        } finally {
            btn.disabled = false; btn.textContent = label;
        }
    });
}

/* ---------- Puesto físico: estado según el día (hora de México) ---------- */
function setupLocation() {
    const params = new URLSearchParams(location.search);
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Mexico_City', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
        .formatToParts(now).reduce((o, p) => (o[p.type] = p.value, o), {});
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    let dow = days.indexOf(parts.weekday);
    let mins = (+parts.hour) * 60 + (+parts.minute);
    if (params.get('dia') === 'domingo') { dow = LOCATION.day; mins = 11 * 60; }   // vista previa
    if (params.get('dia') === 'sabado') { dow = (LOCATION.day + 6) % 7; }

    const toMin = t => t ? (+t.split(':')[0]) * 60 + (+t.split(':')[1]) : null;
    const o = toMin(LOCATION.open), c = toMin(LOCATION.close);
    const hasHours = o !== null && c !== null;
    const hoursText = hasHours ? `Domingos · ${LOCATION.open} – ${LOCATION.close}` : 'Todos los domingos';
    const isDay = dow === LOCATION.day;
    const openNow = isDay && (!hasHours || (mins >= o && mins < c));
    const before = isDay && hasHours && mins < o;
    const after = isDay && hasHours && mins >= c;

    let status, live = false;
    if (openNow) { status = hasHours ? `Hoy estamos aquí hasta las ${LOCATION.close}` : 'Hoy domingo estamos aquí'; live = true; }
    else if (before) status = `Hoy abrimos a las ${LOCATION.open}`;
    else if (after) status = 'Te esperamos el próximo domingo';
    else if (dow === (LOCATION.day + 6) % 7) status = 'Mañana domingo te esperamos';
    else status = 'Te esperamos este domingo';

    document.querySelectorAll('[data-visit-status-text]').forEach(el => el.textContent = status);
    document.querySelectorAll('[data-visit-status]').forEach(el => el.classList.toggle('live', live));
    document.querySelectorAll('[data-visit-hours]').forEach(el => el.textContent = hoursText);
    document.querySelectorAll('[data-visit-bar]').forEach(el => {
        el.innerHTML = (openNow ? '<strong>Hoy</strong> estamos en ' : 'Cada domingo en ') +
            `<strong>${LOCATION.place}</strong><span class="announce-city">, ${LOCATION.city}</span>` + (hasHours ? ` · ${LOCATION.open}–${LOCATION.close}` : '');
    });

    // interactive map only loads when the visitor asks for it
    document.querySelectorAll('[data-load-map]').forEach(btn => btn.addEventListener('click', () => {
        const box = btn.closest('[data-visit-map]');
        box.innerHTML = `<iframe src="${LOCATION.mapEmbed}" title="Mapa: ${LOCATION.place}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
        box.classList.add('is-live');
    }));
}

function setupWhatsApp() {
    document.querySelectorAll('[data-wa]').forEach(a => {
        a.href = waLink(a.dataset.wa || 'Hola Catarina, tengo una pregunta.');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setupWhatsApp();
    setupLocation();
    setupHeader();
    setupModal();
    setupHome();
    setupShop();
    setupInquiry();
    setupStrip();
    setupReveal();
});
