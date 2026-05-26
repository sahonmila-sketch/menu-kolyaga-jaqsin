const App = {
    lang: 'uz',
    _ob: null,

    init() {
        this.menu();
        this.events();
        this.watch();
        this.boot();
        this.i18nRender();
        document.getElementById('ft-year').textContent = new Date().getFullYear();
    },

    t(key) {
        return (i18n[this.lang] && i18n[this.lang][key] !== undefined) ? i18n[this.lang][key] : key;
    },

    ct(c) { return c['name_' + this.lang] || c.name; },
    ci(item) { return item['name_' + this.lang] || item.name; },
    cd(item) { return item['desc_' + this.lang] || item.desc; },

    i18nRender() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            el.textContent = this.t(el.dataset.i18n);
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            el.placeholder = this.t(el.dataset.i18nPlaceholder);
        });
    },

    menu() {
        const root = document.getElementById('menu-root');
        root.innerHTML = '';
        data.forEach((c, ci) => {
            const sec = document.createElement('div');
            sec.className = 'cat-sec';
            sec.id = 's-' + c.id;
            sec.dataset.catId = c.id;

            const h = document.createElement('div');
            h.className = 'cat-head';
            h.innerHTML = '<h2 class="cat-name"><span class="cat-icon" style="background:' + c.color + '">' + (c.icon || '') + '</span>' + this.ct(c) + '</h2><span class="cat-note">' + c.items.length + ' ' + this.t('ta') + '</span>';

            const g = document.createElement('div');
            g.className = 'cat-grid';

            c.items.forEach((item, ii) => {
                const grad = 'linear-gradient(135deg,' + c.color + ',' + App.dk(c.color) + ')';
                const card = document.createElement('div');
                card.className = 'card';
                card.style.setProperty('--cl', c.color);
                card.dataset.c = ci;
                card.dataset.i = ii;
                card.dataset.cl = c.color;
                card.dataset.v = item.video ? '1' : '0';

                const imgWrap = document.createElement('div');
                imgWrap.className = 'card-img-wrap';
                imgWrap.style.background = grad;
                const shimmer = document.createElement('div');
                shimmer.className = 'card-shimmer';
                imgWrap.appendChild(shimmer);
                const loadDiv = document.createElement('div');
                loadDiv.className = 'card-img-load';
                if (item.img) {
                    loadDiv.style.backgroundImage = 'url(' + item.img + ')';
                    loadDiv.style.backgroundSize = 'cover';
                    loadDiv.style.backgroundPosition = 'center';
                    loadDiv.style.backgroundRepeat = 'no-repeat';
                } else {
                    loadDiv.dataset.noimg = '1';
                    loadDiv.style.background = grad;
                    shimmer.remove();
                    const fl = document.createElement('span');
                    fl.className = 'card-fl';
                    fl.textContent = (c.icon || c.name[0]);
                    imgWrap.appendChild(fl);
                }
                imgWrap.appendChild(loadDiv);
                card.appendChild(imgWrap);

                const body = document.createElement('div');
                body.className = 'card-body';

                const head = document.createElement('div');
                head.className = 'card-head';
                const name = document.createElement('div');
                name.className = 'card-name';
                name.textContent = App.ci(item);
                head.appendChild(name);
                if (item.tavsiya) {
                    const badge = document.createElement('span');
                    badge.className = 'card-badge';
                    badge.textContent = App.t('tavsiya');
                    head.appendChild(badge);
                }
                body.appendChild(head);

                const desc = document.createElement('div');
                desc.className = 'card-desc';
                desc.textContent = App.cd(item);
                body.appendChild(desc);

                const foot = document.createElement('div');
                foot.className = 'card-foot';
                const price = document.createElement('span');
                price.className = 'card-price';
                price.innerHTML = item.price.toLocaleString() + ' <small>' + App.t('som') + '</small>';
                foot.appendChild(price);
                const dot = document.createElement('span');
                dot.className = 'card-dot';
                foot.appendChild(dot);
                body.appendChild(foot);
                card.appendChild(body);

                card.onclick = (e) => {
                    if (e.target.closest('.card-img-load')) return;
                    const cii = +card.dataset.c, iii = +card.dataset.i;
                    App.burst(e, card.dataset.cl);
                    setTimeout(() => App.modalOpen(cii, iii), 120);
                };

                g.appendChild(card);
            });

            sec.appendChild(h);
            sec.appendChild(g);
            root.appendChild(sec);
        });
        App.loadImgs();
    },

    loadImgs() {
        document.querySelectorAll('.card-img-load:not([data-noimg])').forEach(el => {
            const bg = el.style.backgroundImage;
            const sh = el.parentElement.querySelector('.card-shimmer');
            if (!bg || bg === 'none' || bg.includes('url("")') || bg === 'url()') {
                el.classList.add('loaded');
                if (sh) sh.remove();
                return;
            }
            const m = bg.match(/url\(["']?([^"')]+)["']?\)/);
            if (!m) { el.classList.add('loaded'); if (sh) sh.remove(); return; }
            const img = new Image();
            const done = () => { el.classList.add('loaded'); if (sh) sh.remove(); };
            img.onload = done;
            img.onerror = done;
            img.src = m[1];
            setTimeout(done, 8000);
        });
        document.querySelectorAll('.card-img-load[data-noimg]').forEach(el => {
            el.classList.add('loaded');
            el.style.opacity = '1';
        });
    },

    dk(h) {
        const r = parseInt(h.slice(1, 3), 16),
            g = parseInt(h.slice(3, 5), 16),
            b = parseInt(h.slice(5, 7), 16);
        return '#' + (r * .5 | 0).toString(16).padStart(2, '0') + (g * .5 | 0).toString(16).padStart(2, '0') + (b * .5 | 0).toString(16).padStart(2, '0');
    },

    rebuildMenu() {
        if (this._ob) { this._ob.disconnect();
            this._ob = null; }
        const scrollY = window.scrollY;
        this.menu();
        this.watch();
        window.scrollTo(0, scrollY);
    },

    burst(e, color) {
        const cv = document.getElementById('fx'), cx = cv.getContext('2d');
        cv.width = innerWidth;
        cv.height = innerHeight;
        let x = innerWidth / 2, y = innerHeight / 2;
        if (e && e.currentTarget) {
            const r = e.currentTarget.getBoundingClientRect();
            x = r.left + r.width / 2;
            y = r.top + r.height / 2;
        }
        this._burstParticles(cx, x, y, color);
    },

    _burstParticles(cx, ox, oy, color) {
        const pal = ['#1a1a1a', '#4a4a4a', '#7b7a7b', '#fff', color, '#dfdde0', '#a9a7ac'];
        let pts = [];
        for (let i = 80; i--;) {
            const a = Math.random() * 2 * Math.PI, sp = 2 + Math.random() * 9;
            pts.push({ x: ox + (Math.random() - .5) * 16, y: oy + (Math.random() - .5) * 16, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2.5, s: 3 + Math.random() * 5, c: pal[Math.random() * pal.length | 0], lf: 1, dy: 0.012 + Math.random() * 0.014, tp: Math.random() < .35 ? 'st' : 'ci', rt: Math.random() * 360, rs: (Math.random() - .5) * 8 });
        }
        let id;
        const go = () => {
            cx.clearRect(0, 0, cx.canvas.width, cx.canvas.height);
            let n = 0;
            for (const p of pts) {
                if (p.lf <= 0) continue;
                n++;
                p.x += p.vx; p.y += p.vy; p.vy += .12; p.vx *= .99;
                p.lf -= p.dy; p.rt += p.rs;
                cx.globalAlpha = Math.max(0, p.lf);
                cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rt * Math.PI / 180);
                if (p.tp === 'st') {
                    cx.beginPath();
                    for (let j = 0; j < 10; j++) {
                        const r2 = j % 2 === 0 ? p.s : p.s * .4, a2 = j * Math.PI / 5 - Math.PI / 2;
                        j === 0 ? cx.moveTo(Math.cos(a2) * r2, Math.sin(a2) * r2) : cx.lineTo(Math.cos(a2) * r2, Math.sin(a2) * r2);
                    }
                    cx.closePath();
                } else { cx.beginPath(); cx.arc(0, 0, p.s * .5, 0, 2 * Math.PI); }
                cx.fillStyle = p.c; cx.fill(); cx.restore();
            }
            if (n) id = requestAnimationFrame(go);
            else cx.clearRect(0, 0, cx.canvas.width, cx.canvas.height);
        };
        go();
    },

    /* MODAL */
    modalIdx: -1,
    modalCatIdx: -1,

    modalOpen(ci, ii) {
        this.modalCatIdx = ci;
        this.modalIdx = ii;
        const item = data[ci].items[ii];
        const m = document.getElementById('modal');
        m.classList.remove('hd');
        document.body.style.overflow = 'hidden';

        const img = document.getElementById('modal-img');
        const ov = document.getElementById('modal-overlay');
        const grad = 'linear-gradient(135deg,var(--bg),var(--border))';
        const hasVideo = !!item.video;

        if (hasVideo) {
            ov.classList.remove('hd');
            img.style.background = item.img ? 'url(' + item.img + ') center/cover no-repeat,' + grad : grad;
            this.startCooking();
        } else {
            ov.classList.add('hd');
            img.style.background = item.img ? 'url(' + item.img + ') center/cover no-repeat,' + grad : grad;
        }

        const badges = document.getElementById('modal-badges');
        badges.innerHTML = '';
        if (item.tavsiya) badges.innerHTML += '<span class="modal-badge">' + this.t('tavsiya') + '</span>';

        document.getElementById('modal-name').textContent = this.ci(item);
        document.getElementById('modal-desc').textContent = this.cd(item);
        document.getElementById('modal-price').innerHTML = item.price.toLocaleString() + ' <small>' + this.t('som') + '</small>';

        const prev = document.getElementById('modal-prev');
        const next = document.getElementById('modal-next');
        prev.classList.toggle('hd', ii === 0 && ci === 0);
        next.classList.toggle('hd', ii === data[ci].items.length - 1 && ci === data.length - 1);
    },

    modalNav(dir) {
        let ci = this.modalCatIdx, ii = this.modalIdx;
        if (dir === -1) {
            ii--;
            if (ii < 0) { ci--; if (ci < 0) return; ii = data[ci].items.length - 1; }
        } else {
            ii++;
            if (ii >= data[ci].items.length) { ci++; if (ci >= data.length) return; ii = 0; }
        }
        if (this.cookTimer) { clearInterval(this.cookTimer); this.cookTimer = null; }
        if (this.steamRAF) { cancelAnimationFrame(this.steamRAF); this.steamRAF = null; }
        this.cookRunning = false;
        this.modalOpen(ci, ii);
    },

    cookTimer: null,
    steamRAF: null,
    cookRunning: false,

    startCooking() {
        const icon = document.getElementById('overlay-icon');
        const label = document.getElementById('overlay-label');
        const dur = document.getElementById('overlay-dur');
        const arc = document.getElementById('overlay-arc');
        const canvas = document.getElementById('overlay-canvas');
        const ctx = canvas.getContext('2d');
        const ring = icon.parentElement;

        if (this.steamRAF) { cancelAnimationFrame(this.steamRAF); this.steamRAF = null; }
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        this.cookRunning = false;
        icon.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
        label.textContent = this.t('cooking');
        dur.textContent = '0:20';
        arc.style.strokeDashoffset = '201';
        ring.style.boxShadow = 'none';

        let elapsed = 0;
        const total = 20;
        let playing = false;
        let glowPhase = 0;
        let steam = [], sparks = [], embers = [];

        const spawnSteam = () => {
            if (!playing) return;
            const w = canvas.width, h = canvas.height;
            for (let i = 2; i--;) {
                steam.push({ x: w * (0.15 + Math.random() * 0.7), y: h + 5 + Math.random() * 10, s: 20 + Math.random() * 40, vy: -(0.2 + Math.random() * 0.5), vx: (Math.random() - 0.5) * 0.2, a: 0.08 + Math.random() * 0.1, life: 1 });
            }
        };

        const spawnSparks = () => {
            if (!playing) return;
            const w = canvas.width;
            for (let i = 1; i--;) {
                sparks.push({ x: w * (0.1 + Math.random() * 0.8), y: canvas.height - 5, s: 1.5 + Math.random() * 2.5, vy: -(1 + Math.random() * 2), vx: (Math.random() - 0.5) * 0.5, life: 1, phase: Math.random() * Math.PI * 2 });
            }
        };

        const tick = () => {
            if (!playing) return;
            elapsed += 0.1;
            const pct = Math.min(1, elapsed / total);
            arc.style.strokeDashoffset = (201 - pct * 201) + '';
            glowPhase += 0.08;
            const gi = 0.2 + 0.3 * (1 - pct) + 0.15 * Math.sin(glowPhase);
            ring.style.boxShadow = '0 0 ' + (12 + 16 * gi) + 'px rgba(74,74,74,' + gi + '), 0 0 ' + (30 + 40 * gi) + 'px rgba(74,74,74,' + (gi * 0.5) + ')';
            const remain = Math.max(0, total - elapsed);
            dur.textContent = Math.floor(remain / 60) + ':' + String(Math.ceil(remain % 60)).padStart(2, '0');
            spawnSteam(); spawnSparks();
            if (elapsed >= total) {
                playing = false; this.cookRunning = false; clearInterval(this.cookTimer);
                label.textContent = this.t('ready'); dur.textContent = '0:00';
                icon.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>';
                ring.style.boxShadow = '0 0 20px rgba(74,74,74,0.3), 0 0 50px rgba(74,74,74,0.1)';
            }
        };

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = steam.length; i--;) {
                const p = steam[i]; p.x += p.vx; p.y += p.vy; p.life -= 0.006; p.a *= 0.999; p.s += 0.03;
                if (p.life <= 0) { steam.splice(i, 1); continue; }
                ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(74,74,74,' + (p.a * p.life * 0.3) + ')'; ctx.fill();
            }
            for (let i = sparks.length; i--;) {
                const p = sparks[i]; p.x += p.vx + Math.sin(p.phase + elapsed) * 0.2; p.y += p.vy; p.vy *= 0.99; p.life -= 0.012; p.phase += 0.05;
                if (p.life <= 0) { sparks.splice(i, 1); continue; }
                ctx.beginPath(); ctx.arc(p.x, p.y, p.s * p.life, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(74,74,74,' + (p.life * 0.6) + ')'; ctx.fill();
            }
            for (let i = embers.length; i--;) {
                const p = embers[i]; p.x += p.vx; p.y += p.vy; p.vy += 0.02; p.life -= 0.005;
                if (p.life <= 0) { embers.splice(i, 1); continue; }
                ctx.beginPath(); ctx.arc(p.x, p.y, p.s * p.life, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(231,76,60,' + (p.life * 0.4) + ')'; ctx.fill();
            }
            if (playing) App.steamRAF = requestAnimationFrame(draw);
        };

        const start = () => {
            if (playing) return; playing = true; this.cookRunning = true;
            icon.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
            this.cookTimer = setInterval(tick, 100); draw();
        };
        icon.onclick = start;
    },

    modalCls() {
        if (this.cookTimer) { clearInterval(this.cookTimer); this.cookTimer = null; }
        if (this.steamRAF) { cancelAnimationFrame(this.steamRAF); this.steamRAF = null; }
        this.cookRunning = false;
        const c = document.getElementById('overlay-canvas'), ctx = c.getContext('2d');
        ctx.clearRect(0, 0, c.width, c.height);
        document.getElementById('modal-overlay').classList.add('hd');
        document.getElementById('modal').classList.add('hd');
        document.body.style.overflow = '';
    },

    watch() {
        if (this._ob) this._ob.disconnect();
        const secs = document.querySelectorAll('.cat-sec');
        this._ob = new IntersectionObserver((es) => {
            es.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('in');
                    const cs = e.target.querySelectorAll('.card');
                    cs.forEach((c, i) => setTimeout(() => c.classList.add('in'), i * 70 + 20));
                }
            });
        }, { threshold: 0.08 });
        secs.forEach(s => this._ob.observe(s));
    },

    setupSwipe() {
        const wrap = document.querySelector('.modal-wrap');
        let sx = 0, sy = 0, dx = 0, dy = 0, swiping = false;
        wrap.addEventListener('touchstart', (e) => {
            if (e.target.closest('.modal-close') || e.target.closest('.modal-nav') || e.target.closest('.overlay-icon')) return;
            const t = e.touches[0]; sx = t.clientX; sy = t.clientY; dx = 0; dy = 0; swiping = true;
        }, { passive: true });
        wrap.addEventListener('touchmove', (e) => {
            if (!swiping) return;
            const t = e.touches[0]; dx = t.clientX - sx; dy = t.clientY - sy;
            if (Math.abs(dx) > 20 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                const tr = Math.max(-80, Math.min(80, dx));
                wrap.style.transform = 'translateX(' + tr + 'px)'; wrap.style.transition = 'none';
            }
        }, { passive: true });
        wrap.addEventListener('touchend', () => {
            if (!swiping) return; swiping = false;
            wrap.style.transform = ''; wrap.style.transition = '';
            if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.3) {
                if (dx < 0) this.modalNav(1); else this.modalNav(-1);
            }
        }, { passive: true });
    },

    events() {
        /* hm removed */
        document.getElementById('modal-close').onclick = () => this.modalCls();
        document.getElementById('modal').onclick = (e) => { if (e.target.id === 'modal') this.modalCls(); };
        document.getElementById('modal-prev').onclick = (e) => { e.stopPropagation(); this.modalNav(-1); };
        document.getElementById('modal-next').onclick = (e) => { e.stopPropagation(); this.modalNav(1); };
        this.setupSwipe();

        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.onclick = () => this.setLang(btn.dataset.lang);
        });
    },

    setLang(l) {
        if (l === this.lang) return;
        this.lang = l;
        document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === l));
        this.i18nRender();
        this.rebuildMenu();
    },

    boot() {
        const s = document.getElementById('splash');
        const autoClose = setTimeout(() => this.hideSplash(), 2800);
        const go = () => { clearTimeout(autoClose); this.hideSplash(); };
        s.onclick = go;
        s.ontouchend = (e) => { e.preventDefault(); go(); };
    },

    hideSplash() {
        const s = document.getElementById('splash');
        if (s.style.display === 'none') return;
        s.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        s.style.opacity = '0';
        s.style.transform = 'scale(1.04)';
        setTimeout(() => { s.style.display = 'none'; document.getElementById('app').style.opacity = '1'; }, 500);
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());
