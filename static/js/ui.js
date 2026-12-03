/* UI interactions: windows, accordions, scroll reveal, lightbox */

function initCustomCursor() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (document.body.dataset.cursorInit) return;
    document.body.dataset.cursorInit = 'true';

    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;
    let lastTrail = 0;

    document.body.classList.add('custom-cursor-active');

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        const now = performance.now();
        if (now - lastTrail > 80) {
            lastTrail = now;
            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.style.left = mouseX + 'px';
            trail.style.top = mouseY + 'px';
            document.body.appendChild(trail);
            setTimeout(() => trail.remove(), 650);
        }
    }, { passive: true });

    document.addEventListener('mouseover', (e) => {
        const target = e.target.closest('a, button, .mac-tab, .pub-header, .traffic-light, input, textarea, [role="button"]');
        cursor.classList.toggle('hover', !!target);
    }, { passive: true });

    document.addEventListener('mousedown', () => cursor.classList.add('pressed'));
    document.addEventListener('mouseup', () => cursor.classList.remove('pressed'));

    function animate() {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;
        cursorX += dx * 0.18;
        cursorY += dy * 0.18;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        requestAnimationFrame(animate);
    }
    animate();
}

function initMenuBar() {
    const bar = document.querySelector('.menu-bar');
    const nav = document.querySelector('.menu-nav');
    const hamburger = document.querySelector('.menu-hamburger');

    if (hamburger && nav) {
        hamburger.addEventListener('click', () => nav.classList.toggle('open'));
        nav.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => nav.classList.remove('open'));
        });
    }

    window.addEventListener('scroll', () => {
        if (bar) bar.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });

    const path = window.location.pathname;
    document.querySelectorAll('.menu-nav a').forEach(a => {
        const href = a.getAttribute('href') || '';
        if (a.id === 'nav-terminal') return;
        if (href === '#' && !path.includes('publications')) a.classList.add('active');
        else if (path.includes('publications') && (href === '#' || href.endsWith('publications/index.html'))) a.classList.add('active');
    });

    document.getElementById('nav-terminal')?.addEventListener('click', (e) => {
        e.preventDefault();
        window.openTerminal?.();
    });
}

function initBrowserTabChrome() {
    document.querySelectorAll('.browser-tabs-widget').forEach(widget => {
        if (widget.dataset.chromeInit) return;
        widget.dataset.chromeInit = 'true';

        const win = widget.querySelector('.tab-panel-window');
        const close = widget.querySelector('.tab-chrome-lights .traffic-light.close');
        const minimize = widget.querySelector('.tab-chrome-lights .traffic-light.minimize');
        const maximize = widget.querySelector('.tab-chrome-lights .traffic-light.maximize');
        if (!win) return;

        close?.addEventListener('click', (e) => {
            e.stopPropagation();
            if (win.classList.contains('mac-closing')) return;
            win.classList.add('mac-closing');
            setTimeout(() => win.classList.remove('mac-closing'), 480);
        });

        minimize?.addEventListener('click', (e) => {
            e.stopPropagation();
            if (win.classList.contains('mac-minimizing')) return;
            win.classList.add('mac-minimizing', 'collapsed');
            setTimeout(() => win.classList.remove('mac-minimizing', 'collapsed'), 520);
        });

        maximize?.addEventListener('click', (e) => {
            e.stopPropagation();
            if (win.classList.contains('mac-maximizing')) return;
            win.classList.add('mac-maximizing');
            setTimeout(() => win.classList.remove('mac-maximizing'), 520);
        });
    });
}

function initMacWindows() {
    document.querySelectorAll('.mac-window').forEach(win => {
        if (win.dataset.macInit) return;
        win.dataset.macInit = 'true';

        const close = win.querySelector('.traffic-light.close');
        const minimize = win.querySelector('.traffic-light.minimize');
        const maximize = win.querySelector('.traffic-light.maximize');

        close?.addEventListener('click', (e) => {
            e.stopPropagation();
            if (win.classList.contains('mac-closing')) return;
            win.classList.add('mac-closing');
            setTimeout(() => win.classList.remove('mac-closing'), 480);
        });

        minimize?.addEventListener('click', (e) => {
            e.stopPropagation();
            if (win.classList.contains('mac-minimizing')) return;
            win.classList.add('mac-minimizing', 'collapsed');
            setTimeout(() => win.classList.remove('mac-minimizing', 'collapsed'), 520);
        });

        maximize?.addEventListener('click', (e) => {
            e.stopPropagation();
            if (win.classList.contains('mac-maximizing')) return;
            win.classList.add('mac-maximizing');
            setTimeout(() => win.classList.remove('mac-maximizing'), 520);
        });
    });
}

function initBackgroundParticles() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas || canvas.dataset.init) return;
    canvas.dataset.init = 'true';

    const ctx = canvas.getContext('2d');
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    let w = 0;
    let h = 0;
    let drops = [];
    let particles = [];
    let mouse = { x: -9999, y: -9999 };
    const fontSize = 20;
    let colW = fontSize;
    let running = true;

    function resize() {
        w = window.innerWidth;
        h = window.innerHeight;
        const scale = 0.7;
        canvas.width = Math.max(1, Math.floor(w * scale));
        canvas.height = Math.max(1, Math.floor(h * scale));
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
        colW = fontSize;
        const cols = Math.ceil(canvas.width / colW);
        drops = Array.from({ length: cols }, () => Math.random() * canvas.height / fontSize);
        const count = Math.min(28, Math.floor((w * h) / 42000));
        particles = Array.from({ length: count }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.25,
            vy: (Math.random() - 0.5) * 0.25,
            r: Math.random() * 1.2 + 0.3,
            a: Math.random() * 0.25 + 0.05,
        }));
    }

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX * (canvas.width / w);
        mouse.y = e.clientY * (canvas.height / h);
    }, { passive: true });

    function getBgPalette() {
        const light = document.documentElement.getAttribute('data-theme') === 'light';
        if (light) {
            return {
                fade: 'rgba(235, 235, 240, 0.16)',
                charBright: 'rgba(0, 113, 227, 0.42)',
                charDim: 'rgba(0, 113, 227, 0.13)',
                particle: (a) => `rgba(0, 113, 227, ${a * 0.85})`,
                line: (o) => `rgba(0, 113, 227, ${o})`,
            };
        }
        return {
            fade: 'rgba(5, 5, 5, 0.08)',
            charBright: 'rgba(0, 255, 65, 0.55)',
            charDim: 'rgba(0, 255, 65, 0.12)',
            particle: (a) => `rgba(0, 255, 65, ${a})`,
            line: (o) => `rgba(0, 255, 65, ${o})`,
        };
    }

    function draw() {
        if (!running) return;
        const cw = canvas.width;
        const ch = canvas.height;
        const palette = getBgPalette();
        ctx.fillStyle = palette.fade;
        ctx.fillRect(0, 0, cw, ch);

        ctx.font = `${fontSize}px "SF Mono", Menlo, monospace`;
        drops.forEach((y, i) => {
            const x = i * colW;
            const char = chars[Math.floor(Math.random() * chars.length)];
            const bright = Math.random() > 0.96;
            ctx.fillStyle = bright ? palette.charBright : palette.charDim;
            ctx.fillText(char, x, y * fontSize);
            if (y * fontSize > ch && Math.random() > 0.975) drops[i] = 0;
            drops[i] += 0.35 + Math.random() * 0.15;
        });

        particles.forEach(p => {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 140 && dist > 0) {
                p.vx -= (dx / dist) * 0.02;
                p.vy -= (dy / dist) * 0.02;
            }
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.99;
            p.vy *= 0.99;
            if (p.x < 0) p.x = cw;
            if (p.x > cw) p.x = 0;
            if (p.y < 0) p.y = ch;
            if (p.y > ch) p.y = 0;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = palette.particle(p.a);
            ctx.fill();
        });

        requestAnimationFrame(draw);
    }

    document.addEventListener('visibilitychange', () => {
        running = !document.hidden;
        if (running) draw();
    });

    resize();
    draw();
    window.addEventListener('resize', resize);
}

function initVisitorMap() {
    const showGlobe = () => {
        document.querySelectorAll('.mmvst_inner').forEach((el) => {
            el.style.display = 'block';
            el.style.visibility = 'visible';
            el.style.opacity = '1';
        });
        document.querySelectorAll('.mmvst_outer').forEach((el) => {
            el.style.visibility = 'visible';
            el.style.opacity = '1';
        });
        const link = document.getElementById('mmvst_a');
        if (link) {
            link.removeAttribute('href');
            link.setAttribute('role', 'presentation');
        }
        window.dispatchEvent(new Event('scroll'));
    };
    document.addEventListener('click', (e) => {
        const link = e.target.closest('#mmvst_a, .visitor-map-body a[href*="mapmyvisitors"]');
        if (link) e.preventDefault();
    });
    window.addEventListener('load', () => setTimeout(showGlobe, 300));
    setTimeout(showGlobe, 1500);
}

const RESIZE_CURSOR_CLASSES = ['tab-cursor-ns', 'tab-cursor-ew', 'tab-cursor-nwse', 'tab-cursor-nesw'];

const RESIZE_EDGES = [
    { edge: 'n', h: -1, w: 0, cursor: 'tab-cursor-ns' },
    { edge: 's', h: 1, w: 0, cursor: 'tab-cursor-ns' },
    { edge: 'e', h: 0, w: 1, cursor: 'tab-cursor-ew' },
    { edge: 'w', h: 0, w: -1, cursor: 'tab-cursor-ew' },
    { edge: 'nw', h: -1, w: -1, cursor: 'tab-cursor-nwse' },
    { edge: 'ne', h: -1, w: 1, cursor: 'tab-cursor-nesw' },
    { edge: 'sw', h: 1, w: -1, cursor: 'tab-cursor-nesw' },
    { edge: 'se', h: 1, w: 1, cursor: 'tab-cursor-nwse' },
];

function clearResizeCursor() {
    RESIZE_CURSOR_CLASSES.forEach((c) => document.body.classList.remove(c));
}

function setResizeCursor(cls) {
    clearResizeCursor();
    if (cls) document.body.classList.add(cls);
}

function loadWindowSize() {
    return null;
}

function saveWindowSize() {
    /* Keep default tidy layout on refresh — no persisted window sizes */
}

function attachMacResize({
    container,
    widthEl,
    heightEl,
    widthMarginEl,
    heightMarginEl,
    storageKey,
    minW = 180,
    minH = 80,
    maxW = () => Math.min(window.innerWidth * 0.92, 900),
    maxH = () => Math.min(window.innerHeight * 0.75, 700),
    resizeVisualEl,
}) {
    if (!container || container.dataset.resizeInit) return;
    container.dataset.resizeInit = 'true';

    const wEl = widthEl || container;
    const hEl = heightEl || container;
    const wMarginEl = widthMarginEl || wEl;
    const hMarginEl = heightMarginEl || hEl;
    const visualEl = resizeVisualEl || container;

    container.classList.add('mac-resizable');

    const saved = loadWindowSize(storageKey);
    if (saved?.h) hEl.style.height = `${Math.max(minH, parseInt(saved.h, 10))}px`;
    if (saved?.w) wEl.style.width = `${Math.max(minW, parseInt(saved.w, 10))}px`;
    if (saved?.ml) wMarginEl.style.marginLeft = `${parseInt(saved.ml, 10)}px`;
    if (saved?.mt) hMarginEl.style.marginTop = `${parseInt(saved.mt, 10)}px`;

    const overlay = document.createElement('div');
    overlay.className = 'mac-resize-overlay';
    overlay.setAttribute('aria-hidden', 'true');

    RESIZE_EDGES.forEach(({ edge, cursor }) => {
        const el = document.createElement('div');
        el.className = 'mac-resize-edge';
        el.dataset.edge = edge;
        el.setAttribute('aria-label', 'Resize window');

        el.addEventListener('mouseenter', () => {
            if (container.classList.contains('resizing')) return;
            container.classList.add('edge-hover');
            setResizeCursor(cursor);
        });

        el.addEventListener('mouseleave', () => {
            if (container.classList.contains('resizing')) return;
            container.classList.remove('edge-hover');
            clearResizeCursor();
        });

        el.addEventListener('mousedown', (e) => {
            e.preventDefault();
            e.stopPropagation();
            beginResize(edge, cursor, e.clientX, e.clientY, el);
        });

        el.addEventListener('touchstart', (e) => {
            e.stopPropagation();
            if (!e.touches.length) return;
            beginResize(edge, cursor, e.touches[0].clientX, e.touches[0].clientY, el);
        }, { passive: true });

        overlay.appendChild(el);
    });

    container.appendChild(overlay);

    function beginResize(edgeName, cursor, clientX, clientY, edgeEl) {
        const cfg = RESIZE_EDGES.find((e) => e.edge === edgeName);
        if (!cfg) return;

        const startX = clientX;
        const startY = clientY;
        const startH = hEl.offsetHeight;
        const startW = wEl.offsetWidth;
        const startMarginLeft = parseInt(wMarginEl.style.marginLeft, 10) || 0;
        const startMarginTop = parseInt(hMarginEl.style.marginTop, 10) || 0;

        function applyResize(dx, dy) {
            if (cfg.w === 1) {
                wEl.style.width = `${Math.max(minW, Math.min(maxW(), startW + dx))}px`;
            } else if (cfg.w === -1) {
                wEl.style.width = `${Math.max(minW, Math.min(maxW(), startW - dx))}px`;
                wMarginEl.style.marginLeft = `${startMarginLeft + dx}px`;
            }

            if (cfg.h === 1) {
                hEl.style.height = `${Math.max(minH, Math.min(maxH(), startH + dy))}px`;
            } else if (cfg.h === -1) {
                hEl.style.height = `${Math.max(minH, Math.min(maxH(), startH - dy))}px`;
                hMarginEl.style.marginTop = `${startMarginTop + dy}px`;
            }
        }

        function endResize() {
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
            document.removeEventListener('touchmove', onTouchMove);
            document.removeEventListener('touchend', onTouchEnd);
            visualEl.classList.remove('resizing');
            container.classList.remove('resizing', 'edge-hover');
            edgeEl.classList.remove('active');
            document.body.classList.remove('tab-resizing');
            document.body.style.userSelect = '';
            clearResizeCursor();
            saveWindowSize();
        }

        function onMove(x, y) {
            applyResize(x - startX, y - startY);
        }

        function onMouseMove(ev) {
            ev.preventDefault();
            onMove(ev.clientX, ev.clientY);
        }

        function onMouseUp() { endResize(); }

        function onTouchMove(ev) {
            if (!ev.touches.length) return;
            ev.preventDefault();
            onMove(ev.touches[0].clientX, ev.touches[0].clientY);
        }

        function onTouchEnd() { endResize(); }

        visualEl.classList.add('resizing');
        container.classList.add('resizing');
        edgeEl.classList.add('active');
        document.body.classList.add('tab-resizing');
        document.body.style.userSelect = 'none';
        setResizeCursor(cursor);
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
        document.addEventListener('touchmove', onTouchMove, { passive: false });
        document.addEventListener('touchend', onTouchEnd);
    }
}

function initWindowResize() {
    document.querySelectorAll('.mac-window:not(.terminal-window):not(.tab-panel-window)').forEach((win) => {
        const title = win.querySelector('.mac-title')?.textContent?.trim() || 'window';
        attachMacResize({
            container: win,
            widthEl: win,
            heightEl: win,
            storageKey: title,
            minW: 160,
            minH: 72,
            maxW: () => Math.min(window.innerWidth * 0.92, 960),
            maxH: () => Math.min(window.innerHeight * 0.8, 720),
        });
    });

    const shell = document.querySelector('.browser-tabs-widget.resizable-shell');
    const win = document.querySelector('.tab-panel-window.resizable-window');
    if (shell && win) {
        attachMacResize({
            container: shell,
            widthEl: shell,
            heightEl: win,
            heightMarginEl: win,
            storageKey: 'tabPanel',
            minW: 280,
            minH: 120,
            maxW: () => Math.min(window.innerWidth * 0.98, 1400),
            maxH: () => Math.min(window.innerHeight * 0.85, 900),
            resizeVisualEl: win,
        });
    }
}

function initTabPanelResize() {
    initWindowResize();
}

function initNewsAccordion() {
    // News is always fully expanded; no accordion toggle needed
}

function initMacTabs() {
    const tabs = document.querySelectorAll('.browser-tab-strip .mac-tab');
    const panel = document.getElementById('tab-panel-content');
    if (!tabs.length || !panel || document.body.dataset.tabsInit) return;
    document.body.dataset.tabsInit = 'true';

    function showTab(tabName) {
        const source = document.getElementById(tabName + '-md');
        if (!source) return;

        if (tabName === 'terminal') {
            panel.innerHTML = `
                <div class="terminal-embed-hint">
                    <i class="bi bi-terminal"></i>
                    <p>Explore this site through a macOS-style shell. Try <span class="cmd">help</span>, <span class="cmd">neofetch</span>, or <span class="cmd">matrix</span>.</p>
                    <button class="terminal-launch-btn terminal-launch-inline" id="open-terminal-inline">
                        <i class="bi bi-terminal"></i>
                        <span>Launch terminal.zsh</span>
                        <i class="bi bi-chevron-right"></i>
                    </button>
                </div>`;
            document.getElementById('open-terminal-inline')?.addEventListener('click', () => {
                document.getElementById('open-terminal')?.click();
            });
        } else {
            panel.innerHTML = source.innerHTML;
        }

        tabs.forEach(t => {
            const active = t.dataset.tab === tabName;
            t.classList.toggle('active', active);
            t.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        const titleEl = document.getElementById('tab-window-title');
        if (titleEl) titleEl.textContent = window.TAB_FILES[tabName] || tabName + '.txt';
        if (typeof MathJax !== 'undefined') MathJax.typesetPromise?.([panel]);
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', () => showTab(tab.dataset.tab));
    });

    showTab('awards');
}

window.initMacTabs = initMacTabs;
window.TAB_FILES = {
    awards: 'awards.txt',
    service: 'service.txt',
    resources: 'resources.txt',
    'fun-tidbits': 'misc.txt',
    terminal: 'terminal.zsh',
};

function transformPublications() {
    document.querySelectorAll('.publication-item').forEach((item, i) => {
        if (item.dataset.transformed) return;
        item.dataset.transformed = 'true';

        const title = item.querySelector('.publication-title');
        const meta = item.querySelector('.publication-meta');
        const venue = item.querySelector('.publication-venue');
        const highlights = item.querySelectorAll('.publication-highlight');
        const abstract = item.querySelector('.publication-abstract');
        const links = item.querySelector('.publication-links');
        const abstractBtn = item.querySelector('.abstract-btn');

        const header = document.createElement('div');
        header.className = 'pub-header';
        header.innerHTML = `
            <div class="pub-chevron"><i class="bi bi-chevron-down"></i></div>
            <div class="pub-header-content"></div>`;

        const content = header.querySelector('.pub-header-content');
        if (title) content.appendChild(title);
        if (meta) content.appendChild(meta);
        if (venue) content.appendChild(venue);
        highlights.forEach(h => content.appendChild(h));

        const details = document.createElement('div');
        details.className = 'pub-details';
        const inner = document.createElement('div');
        inner.className = 'pub-details-inner';
        if (abstract) {
            abstract.classList.remove('is-hidden');
            inner.appendChild(abstract);
        }
        if (links) inner.appendChild(links);
        details.appendChild(inner);

        item.innerHTML = '';
        item.appendChild(header);
        item.appendChild(details);
        if (abstractBtn) abstractBtn.remove();

        item.style.transitionDelay = `${i * 0.06}s`;

        header.addEventListener('click', () => {
            const wasOpen = item.classList.contains('open');
            item.classList.toggle('open');
            if (!wasOpen) {
                item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    });
}

function initPubControls() {
    const expandAll = document.getElementById('expand-all');
    const collapseAll = document.getElementById('collapse-all');
    if (!expandAll || !collapseAll) return;

    function setActiveControl(mode) {
        expandAll.classList.toggle('primary', mode === 'expand');
        collapseAll.classList.toggle('primary', mode === 'collapse');
    }

    window.expandAllPubs = function() {
        document.querySelectorAll('.publication-item').forEach(p => p.classList.add('open'));
        setActiveControl('expand');
    };

    window.collapseAllPubs = function() {
        document.querySelectorAll('.publication-item').forEach(p => p.classList.remove('open'));
        setActiveControl('collapse');
    };

    expandAll.addEventListener('click', window.expandAllPubs);
    collapseAll.addEventListener('click', window.collapseAllPubs);

    if (document.body.classList.contains('pub-full-page')) {
        window.expandAllPubs();
    }
}

function getScrollOffset() {
    const bar = document.querySelector('.menu-bar');
    return (bar?.offsetHeight || 44) + 12;
}

function initTheme() {
    if (document.body.dataset.themeInit) return;
    document.body.dataset.themeInit = 'true';

    const root = document.documentElement;
    const btn = document.getElementById('theme-toggle');

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        localStorage.setItem('siteTheme', theme);
    }

    btn?.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        applyTheme(next);
    });
}

function scrollToAnchor(retry = 0) {
    const hash = window.location.hash;
    if (!hash || hash === '#') return;

    const el = document.querySelector(hash);
    if (!el) {
        if (retry < 50) setTimeout(() => scrollToAnchor(retry + 1), 120);
        return;
    }

    const offset = getScrollOffset();
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({
        top: Math.max(0, top),
        behavior: retry === 0 ? 'smooth' : 'auto',
    });

    if (retry < 50) {
        setTimeout(() => {
            const drift = Math.abs(el.getBoundingClientRect().top - offset);
            if (drift > 12) scrollToAnchor(retry + 1);
        }, 280);
    }
}

window.scrollToAnchor = scrollToAnchor;

function isSamePageHashLink(href) {
    if (href.startsWith('#')) return true;
    try {
        const url = new URL(href, window.location.href);
        const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
        const linkPath = url.pathname.replace(/\/$/, '') || '/';
        if (url.origin !== window.location.origin) return false;
        if (linkPath === currentPath) return true;
        if (linkPath.endsWith('/index.html') && (currentPath === '/' || currentPath.endsWith('/'))) return true;
        if (currentPath.endsWith('/index.html') && linkPath === currentPath.replace(/index\.html$/, '')) return true;
        return false;
    } catch {
        return false;
    }
}

function initHashScroll() {
    if (document.body.dataset.hashScrollInit) return;
    document.body.dataset.hashScrollInit = 'true';

    document.getElementById('nav-about')?.addEventListener('click', (e) => {
        e.preventDefault();
        history.pushState(null, '', window.location.pathname + window.location.search);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href*="#"]');
        if (!link) return;

        const href = link.getAttribute('href');
        if (!href || href === '#') return;

        const hashIndex = href.indexOf('#');
        const hash = href.slice(hashIndex + 1);
        if (!hash) return;

        if (!isSamePageHashLink(href)) return;

        const target = document.getElementById(hash);
        if (!target) return;

        e.preventDefault();
        history.pushState(null, '', `#${hash}`);
        scrollToAnchor();
    });

    window.addEventListener('hashchange', () => scrollToAnchor());
}

function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll(
        '.mac-window, .section-label, .news-item, .publication-item, .project-card, .tab-panel-window, .mac-tab-bar'
    ).forEach(el => observer.observe(el));
}

function initLightbox() {
    let currentImageIndex = 0;
    let galleryImages = [];
    let currentGallerySet = [];

    function initGallery() {
        const links = document.querySelectorAll('.gallery-link, .gallery-link-no-icon');
        galleryImages = [];
        links.forEach(link => {
            const images = link.getAttribute('data-images') || link.getAttribute('data-image');
            if (!images) return;
            const captions = link.getAttribute('data-captions') || link.getAttribute('data-caption') || link.textContent;
            const imageArray = images.split(',').map(s => s.trim());
            const captionArray = captions.split(',').map(s => s.trim());
            while (captionArray.length < imageArray.length) {
                captionArray.push(captionArray[0] || link.textContent);
            }
            galleryImages.push({ images: imageArray, captions: captionArray, el: link });
        });
    }

    document.addEventListener('click', e => {
        const link = e.target.closest('.gallery-link, .gallery-link-no-icon');
        if (!link) return;
        e.preventDefault();
        initGallery();
        const index = galleryImages.findIndex(g => g.el === link);
        if (index >= 0) openLightbox(index);
    });

    function openLightbox(galleryIndex) {
        currentGallerySet = galleryImages[galleryIndex];
        currentImageIndex = 0;
        document.getElementById('lightbox-img').src = currentGallerySet.images[0];
        document.getElementById('lightbox-caption').textContent = currentGallerySet.captions[0];
        const lb = document.getElementById('lightbox');
        lb.classList.add('active');
        document.body.style.overflow = 'hidden';
        updateArrows();
    }

    window.closeLightbox = function() {
        document.getElementById('lightbox').classList.remove('active');
        document.body.style.overflow = '';
    };

    window.changeImage = function(dir) {
        currentImageIndex += dir;
        if (currentImageIndex >= currentGallerySet.images.length) currentImageIndex = 0;
        else if (currentImageIndex < 0) currentImageIndex = currentGallerySet.images.length - 1;
        document.getElementById('lightbox-img').src = currentGallerySet.images[currentImageIndex];
        document.getElementById('lightbox-caption').textContent = currentGallerySet.captions[currentImageIndex];
        updateArrows();
    };

    function updateArrows() {
        const show = currentGallerySet?.images?.length > 1 ? 'flex' : 'none';
        document.querySelector('.lightbox-prev').style.display = show;
        document.querySelector('.lightbox-next').style.display = show;
    }

    document.addEventListener('keydown', e => {
        const lb = document.getElementById('lightbox');
        if (!lb?.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') changeImage(-1);
        else if (e.key === 'ArrowRight') changeImage(1);
    });

    document.getElementById('lightbox')?.addEventListener('click', e => {
        if (e.target.id === 'lightbox') closeLightbox();
    });

    setTimeout(initGallery, 1200);
}

function initTerminalProjects() {
    const modal = document.getElementById('terminal-modal');
    const openBtn = document.getElementById('open-terminal');
    const input = document.getElementById('terminal-input');
    const output = document.getElementById('terminal-output');
    const termWindow = document.querySelector('.terminal-window');
    const matrixCanvas = document.getElementById('matrix-canvas');
    if (!modal || !openBtn || !input || !output) return;

    const vfs = {
        'about.txt': 'PhD @ UW-Madison CS. Working on foundation models, pre-training & LLM architecture.',
        'research.txt': 'Tags: Pre-training · Foundation Models · Continual Learning',
        'contact.txt': 'xouyang7@wisc.edu · GitHub: yancyou · X: @OuYoungXuan',
        'news/': '[Aug 2025] Started PhD · [Dec 2024] Compressed Chain of Thought preprint · ...',
        'awards.txt': 'ICML 2026 Oral (Top 0.7%) · ICLR 2026 Reviewer',
        'README.md': 'Welcome! Type help to play around.',
    };

    const fortunes = [
        'A good pre-training run starts with good data.',
        'Gradient descent is just believing in tomorrow.',
        'Your loss will go down. Eventually. Probably.',
        'Have you tried turning the learning rate off and on again?',
        'The best checkpoint is the one you saved.',
    ];

    let matrixActive = false;
    let matrixInterval = null;
    let history = [];
    let historyIdx = -1;

    function scrollToBottom() {
        output.scrollTop = output.scrollHeight;
    }

    function printLine(html, className = '') {
        const div = document.createElement('div');
        div.className = 'terminal-line ' + className;
        div.innerHTML = html;
        output.appendChild(div);
        scrollToBottom();
    }

    function printCmd(cmd) {
        printLine(`<span class="prompt">xuan@macbook ~ %</span> <span class="cmd">${escapeHtml(cmd)}</span>`);
    }

    function escapeHtml(s) {
        return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function printError(msg) {
        printLine(`<span class="error">zsh: ${escapeHtml(msg)}</span>`, 'output');
    }

    function printInfo(msg) {
        printLine(`<span class="info">${escapeHtml(msg)}</span>`, 'output');
    }

    function printHelp() {
        const cmds = [
            ['help', 'show this message'],
            ['ls', 'list site files'],
            ['cat', '&lt;file&gt;  read a virtual file'],
            ['goto', '&lt;section&gt;  jump on page (pubs, projects, news…)'],
            ['whoami', 'who am I?'],
            ['neofetch', 'system info art'],
            ['fortune', 'random research wisdom'],
            ['cowsay', '&lt;msg&gt;  ASCII cow speaks'],
            ['matrix', 'toggle matrix rain'],
            ['hack', 'try to hack the mainframe'],
            ['sudo', 'become superuser (maybe)'],
            ['ping', 'ping the internet'],
            ['contact', 'show contact info'],
            ['clear', 'clear screen'],
            ['exit', 'close terminal'],
        ];
        printLine('Available commands:', 'output');
        cmds.forEach(([c, d]) => {
            printLine(`  <span class="cmd">${c.padEnd(10)}</span> ${d}`, 'output');
        });
    }

    function handleCommand(raw) {
        const cmd = raw.trim();
        if (!cmd) return;
        printCmd(cmd);
        history.push(cmd);
        historyIdx = history.length;

        const parts = cmd.split(/\s+/);
        const action = parts[0].toLowerCase();
        const arg = parts.slice(1).join(' ');

        switch (action) {
            case 'help':
                printHelp();
                break;

            case 'ls':
                Object.keys(vfs).forEach(f => {
                    const isDir = f.endsWith('/');
                    printLine(`  ${isDir ? '<span class="cmd">' + f + '</span>' : f}`, 'output');
                });
                break;

            case 'cat': {
                const key = arg || '';
                const file = Object.keys(vfs).find(f => f === key || f.replace('/', '') === key);
                if (!file) {
                    printError(`cat: ${arg || '(empty)'}: No such file`);
                    printInfo('Try: ls');
                } else {
                    printLine(vfs[file], 'output');
                }
                break;
            }

            case 'goto': {
                const map = {
                    about: '#',
                    pubs: '#selected-publications',
                    publications: '#selected-publications',
                    projects: '#projects',
                    news: '#news-section',
                    extras: '#extras',
                };
                const target = map[arg.toLowerCase()];
                if (!target) {
                    printError(`goto: unknown section "${arg || '(empty)'}"`);
                    printInfo('Try: about, pubs, projects, extras');
                } else {
                    printInfo(`Navigating to ${arg} ...`);
                    closeTerminal();
                    setTimeout(() => {
                        if (target === '#') window.scrollTo({ top: 0, behavior: 'smooth' });
                        else if (typeof window.scrollToAnchor === 'function') {
                            history.pushState(null, '', target);
                            window.scrollToAnchor();
                        }
                    }, 350);
                }
                break;
            }

            case 'whoami':
                printLine('xuan (欧阳轩)', 'output');
                printLine('role: PhD student @ UW-Madison CS', 'output');
                printLine('interests: foundation models · pre-training · continual learning', 'output');
                break;

            case 'neofetch':
                printLine(`<pre class="terminal-art">       .---.    xuan@macbook
      /     \\   ──────────────
     |  (o)(o)  OS: xuanOS (macOS dark)
      \\  ^  /   Host: yancyou.github.io
       '-----'   Shell: zsh (simulated)
                 Theme: terminal green
                 Uptime: since you arrived
                 Packages: ∞ papers pending</pre>`, 'output');
                break;

            case 'fortune':
                printLine(fortunes[Math.floor(Math.random() * fortunes.length)], 'output');
                break;

            case 'cowsay':
                if (!arg) { printError('cowsay: missing message'); break; }
                printLine(`<pre class="terminal-art"> ${escapeHtml(arg)}
${' '.repeat(Math.max(1, arg.length + 2))}\\
${' '.repeat(Math.max(1, arg.length + 2))}\\
               \\   ^__^
                \\  (oo)\\_______
                   (__)\\       )\\/\\
                       ||----w |
                       ||     ||</pre>`, 'output');
                break;

            case 'matrix':
                matrixActive = !matrixActive;
                modal.classList.toggle('matrix-on', matrixActive);
                if (matrixActive) {
                    startMatrix();
                    printInfo('Matrix rain enabled. Wake up, Neo.');
                } else {
                    stopMatrix();
                    printInfo('Matrix rain disabled.');
                }
                break;

            case 'hack':
                printInfo('Initiating hack sequence...');
                ['Bypassing firewall...', 'Decrypting weights...', 'Downloading more RAM...', 'Access granted ✓'].forEach((line, i) => {
                    setTimeout(() => printLine(line, 'output'), (i + 1) * 400);
                });
                break;

            case 'sudo':
                printError('xuan is not in the sudoers file. This incident will be reported.');
                printInfo('(just kidding — try fortune instead)');
                break;

            case 'ping':
                printLine('PING yancyou.github.io: 42 bytes of awesome', 'output');
                printLine('64 bytes from github.io: icmp_seq=0 ttl=64 time=0.42ms', 'output');
                printLine('64 bytes from github.io: icmp_seq=1 ttl=64 time=0.38ms', 'output');
                printLine('--- yancyou.github.io ping statistics ---', 'output');
                printLine('2 packets transmitted, 2 received, 0% packet loss', 'output');
                break;

            case 'contact':
                printLine('Email:  <a href="mailto:xouyang7@wisc.edu" style="color:#5ff5ff">xouyang7@wisc.edu</a>', 'output');
                printLine('GitHub: <a href="https://github.com/yancyou" target="_blank" style="color:#5ff5ff">github.com/yancyou</a>', 'output');
                printLine('X:      <a href="https://x.com/OuYoungXuan" target="_blank" style="color:#5ff5ff">@OuYoungXuan</a>', 'output');
                break;

            case 'clear':
                output.innerHTML = '';
                break;

            case 'exit':
                printInfo('Closing terminal ...');
                setTimeout(closeTerminal, 300);
                break;

            case 'rm':
                if (arg.includes('-rf') || arg === '-rf /') {
                    printInfo('Nice try. Your filesystem is safe.');
                } else {
                    printError(`rm: ${arg || '(empty)'}: Permission denied`);
                }
                break;

            case 'echo':
                printLine(escapeHtml(arg), 'output');
                break;

            default:
                printError(`command not found: ${action}`);
                printInfo('Type "help" for available commands.');
        }
    }

    function startMatrix() {
        const ctx = matrixCanvas.getContext('2d');
        const chars = '01アイウエオカキクケコサシスセソ';
        matrixCanvas.width = matrixCanvas.offsetWidth;
        matrixCanvas.height = matrixCanvas.offsetHeight;
        const fontSize = 14;
        const columns = Math.floor(matrixCanvas.width / fontSize);
        const drops = Array(columns).fill(1);

        function draw() {
            ctx.fillStyle = 'rgba(13, 13, 13, 0.08)';
            ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
            ctx.fillStyle = '#00FF41';
            ctx.font = `${fontSize}px monospace`;
            drops.forEach((y, i) => {
                const text = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillText(text, i * fontSize, y * fontSize);
                if (y * fontSize > matrixCanvas.height && Math.random() > 0.975) drops[i] = 0;
                drops[i]++;
            });
        }
        matrixInterval = setInterval(draw, 50);
    }

    function stopMatrix() {
        clearInterval(matrixInterval);
        matrixInterval = null;
    }

    function openTerminal() {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        document.querySelectorAll('.menu-nav a').forEach(a => a.classList.remove('active'));
        document.getElementById('nav-terminal')?.classList.add('active');
        input.focus();
        scrollToBottom();
    }

    function closeTerminal() {
        modal.classList.remove('active', 'matrix-on');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        matrixActive = false;
        stopMatrix();
        document.getElementById('nav-terminal')?.classList.remove('active');
        const path = window.location.pathname;
        if (!path.includes('publications')) {
            document.querySelector('.menu-nav a[href="#"]')?.classList.add('active');
        }
    }

    window.openTerminal = openTerminal;

    openBtn.addEventListener('click', openTerminal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeTerminal();
    });

    document.querySelector('.terminal-close')?.addEventListener('click', closeTerminal);
    document.querySelector('.terminal-minimize')?.addEventListener('click', () => {
        termWindow.classList.toggle('minimized');
    });
    document.querySelector('.terminal-maximize')?.addEventListener('click', () => {
        termWindow.classList.toggle('maximized');
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            handleCommand(input.value);
            input.value = '';
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIdx > 0) {
                historyIdx--;
                input.value = history[historyIdx];
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIdx < history.length - 1) {
                historyIdx++;
                input.value = history[historyIdx];
            } else {
                historyIdx = history.length;
                input.value = '';
            }
        } else if (e.key === 'Escape') {
            closeTerminal();
        }
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) closeTerminal();
    });

    window.addEventListener('resize', () => {
        if (matrixActive && matrixCanvas) {
            matrixCanvas.width = matrixCanvas.offsetWidth;
            matrixCanvas.height = matrixCanvas.offsetHeight;
        }
    });

    if (new URLSearchParams(location.search).get('terminal') === '1') {
        setTimeout(openTerminal, 600);
    }
}

function initUI() {
    initMenuBar();
    initMacWindows();
    initBrowserTabChrome();
    initNewsAccordion();
    transformPublications();
    initPubControls();
    initHashScroll();
    initTheme();
    initScrollReveal();
    initLightbox();
    initMacTabs();
    initWindowResize();
    initCustomCursor();
    initTerminalProjects();
    initBackgroundParticles();
    initVisitorMap();
}

window.initUI = initUI;

document.addEventListener('DOMContentLoaded', () => {
    initMenuBar();
    initMacWindows();
    initBrowserTabChrome();
    initHashScroll();
    initTheme();
    initLightbox();
    initWindowResize();
    initCustomCursor();
    initTerminalProjects();
    initBackgroundParticles();
    initVisitorMap();
});

window.addEventListener('load', () => {
    if (window.location.hash && typeof window.scrollToAnchor === 'function') {
        window.scrollToAnchor();
    }
});
