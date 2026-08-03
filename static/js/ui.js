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
        if (now - lastTrail > 24) {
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
        if (href === '#' && !path.includes('publications')) a.classList.add('active');
        else if (path.includes('publications') && (href === '#' || href.endsWith('publications/index.html'))) a.classList.add('active');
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

function initTabPanelResize() {
    const win = document.querySelector('.tab-panel-window.resizable-window');
    if (!win || win.dataset.resizeInit) return;
    win.dataset.resizeInit = 'true';

    const minH = 120;
    const maxH = () => Math.min(window.innerHeight * 0.85, 900);
    const minW = 280;
    const maxW = () => Math.min(window.innerWidth * 0.95, 1400);

    function createHandle(corner) {
        const h = document.createElement('div');
        h.className = 'window-resize-handle';
        h.dataset.corner = corner;
        h.setAttribute('aria-label', `Resize ${corner}`);
        win.appendChild(h);
        return h;
    }

    function setupDrag(handle, corner) {
        handle.addEventListener('mousedown', (e) => {
            e.preventDefault();
            e.stopPropagation();

            const rect = win.getBoundingClientRect();
            const startX = e.clientX;
            const startY = e.clientY;
            const startW = rect.width;
            const startH = rect.height;
            const startLeft = rect.left;
            const startTop = rect.top;

            const isRight = corner.includes('e');
            const isLeft = corner.includes('w');
            const isBottom = corner.includes('s');
            const isTop = corner.includes('n');

            function onMove(ev) {
                const dx = ev.clientX - startX;
                const dy = ev.clientY - startY;

                if (isRight) {
                    const w = Math.max(minW, Math.min(maxW(), startW + dx));
                    win.style.width = `${w}px`;
                } else if (isLeft) {
                    const w = Math.max(minW, Math.min(maxW(), startW - dx));
                    win.style.width = `${w}px`;
                    win.style.marginLeft = `${startLeft + (startW - w)}px`;
                }

                if (isBottom) {
                    const h = Math.max(minH, Math.min(maxH(), startH + dy));
                    win.style.height = `${h}px`;
                } else if (isTop) {
                    const h = Math.max(minH, Math.min(maxH(), startH - dy));
                    win.style.height = `${h}px`;
                    win.style.marginTop = `${startTop + (startH - h)}px`;
                }
            }

            function onUp() {
                document.removeEventListener('mousemove', onMove);
                document.removeEventListener('mouseup', onUp);
                win.classList.remove('resizing');
                document.body.style.cursor = '';
                document.body.style.userSelect = '';
            }

            win.classList.add('resizing');
            document.body.style.cursor = getComputedStyle(handle).cursor;
            document.body.style.userSelect = 'none';
            document.addEventListener('mousemove', onMove);
            document.addEventListener('mouseup', onUp);
        });
    }

    ['nw', 'ne', 'sw', 'se'].forEach(corner => {
        setupDrag(createHandle(corner), corner);
    });
}

function initNewsAccordion() {
    // News is always fully expanded; no accordion toggle needed
}

function initMacTabs() {
    const tabs = document.querySelectorAll('.mac-tab');
    const panel = document.getElementById('tab-panel-content');
    const titleEl = document.getElementById('tab-window-title');
    if (!tabs.length || !panel || document.body.dataset.tabsInit) return;
    document.body.dataset.tabsInit = 'true';

    function showTab(tabName) {
        const source = document.getElementById(tabName + '-md');
        if (!source) return;

        if (tabName === 'terminal') {
            panel.innerHTML = `
                <div class="terminal-embed-hint">
                    <i class="bi bi-terminal"></i>
                    <p>Click the button below to launch an interactive macOS-style terminal.</p>
                    <button class="terminal-launch-btn terminal-launch-inline" id="open-terminal-inline">
                        <i class="bi bi-terminal"></i>
                        <span>Launch projects.terminal</span>
                        <i class="bi bi-chevron-right"></i>
                    </button>
                </div>`;
            document.getElementById('open-terminal-inline')?.addEventListener('click', () => {
                document.getElementById('open-terminal')?.click();
            });
        } else {
            panel.innerHTML = source.innerHTML;
        }

        if (titleEl) titleEl.textContent = window.TAB_FILES[tabName] || tabName + '.txt';
        tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tabName));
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
    terminal: 'projects.terminal',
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

function scrollToAnchor(retry = 0) {
    const hash = window.location.hash;
    if (!hash) return;
    const el = document.querySelector(hash);
    if (!el) {
        if (retry < 40) setTimeout(() => scrollToAnchor(retry + 1), 100);
        return;
    }
    const offset = getScrollOffset();
    el.scrollIntoView({ behavior: 'auto', block: 'start' });
    window.scrollBy({ top: -offset, left: 0, behavior: 'auto' });

    if (retry < 40) {
        setTimeout(() => {
            const drift = Math.abs(el.getBoundingClientRect().top - offset);
            if (drift > 8) scrollToAnchor(retry + 1);
        }, 200);
    }
}

window.scrollToAnchor = scrollToAnchor;

function initHashScroll() {
    document.querySelectorAll('a[href*="#"]').forEach(a => {
        const href = a.getAttribute('href');
        if (!href || !href.includes('#')) return;
        const [, hash] = href.split('#');
        if (!hash) return;

        a.addEventListener('click', e => {
            const onSamePage = href.startsWith('#') ||
                href.includes(window.location.pathname.split('/').pop() || 'index.html');
            if (!onSamePage) return;

            const target = document.getElementById(hash);
            if (!target) return;

            e.preventDefault();
            history.pushState(null, '', '#' + hash);
            scrollToAnchor();
        });
    });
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

    const projects = [
        {
            name: 'OPUS',
            desc: 'Optimizer-aware Projected Utility Selection for dynamic data selection in LLM pre-training.',
            blog: 'https://gszfwsb.notion.site/OPUS-Towards-Efficient-and-Principled-Data-Selection-in-Large-Language-Model-Pre-training-in-Every--2dadcecbab9e80d2b34bcceaa926bb1e',
            github: 'https://github.com/gszfwsb/OPUS'
        },
        {
            name: 'Multi-CHESS',
            desc: 'Multi-agent architecture for Text-to-SQL with multiple candidate generation.',
            github: 'https://github.com/yancyou/Multi-CHESS.git'
        },
        {
            name: 'MSSB',
            desc: 'Multi-marginal Static Schrödinger Bridge for multimodal generation and distillation.',
            github: 'https://github.com/yancyou/Multi-Marginal-SB.git'
        },
        {
            name: 'stance-prediction',
            desc: 'Flan-T5 fine-tuning for COVID-19 vaccine stance classification on tweets.',
            github: 'https://github.com/yancyou/stance_prediction.git'
        }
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
        printLine(`<span class="error">✗ ${escapeHtml(msg)}</span>`, 'output');
    }

    function printInfo(msg) {
        printLine(`<span class="info">${escapeHtml(msg)}</span>`, 'output');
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
                printLine('Available commands:', 'output');
                printLine('  <span class="cmd">projects</span>     list all projects', 'output');
                printLine('  <span class="cmd">open</span> &lt;name&gt;   open project details', 'output');
                printLine('  <span class="cmd">matrix</span>       toggle matrix rain', 'output');
                printLine('  <span class="cmd">clear</span>        clear screen', 'output');
                printLine('  <span class="cmd">whoami</span>       display user info', 'output');
                printLine('  <span class="cmd">echo</span> &lt;text&gt;   print text', 'output');
                printLine('  <span class="cmd">exit</span>         close terminal', 'output');
                break;

            case 'projects':
                printInfo('Scanning ~/projects ...');
                setTimeout(() => {
                    projects.forEach((p, i) => {
                        printLine(`  [${i + 1}] <span class="cmd">${p.name}</span> — ${p.desc}`, 'output');
                    });
                    printLine(`Found ${projects.length} projects. Type <span class="cmd">open &lt;name&gt;</span> for details.`, 'output');
                }, 300);
                break;

            case 'open': {
                const q = arg.toLowerCase();
                const found = projects.find(p => p.name.toLowerCase().includes(q) || q.includes(p.name.toLowerCase()));
                if (!found) {
                    printError(`Project not found: ${arg || '(empty)'}`);
                    printInfo('Try: projects');
                } else {
                    printLine(`Opening ${found.name} ...`, 'output');
                    printLine(`  ${found.desc}`, 'output');
                    if (found.blog) printLine(`  Blog:   <a href="${found.blog}" target="_blank" style="color:#5ff5ff">${found.blog}</a>`, 'output');
                    if (found.github) printLine(`  GitHub: <a href="${found.github}" target="_blank" style="color:#5ff5ff">${found.github}</a>`, 'output');
                }
                break;
            }

            case 'matrix':
                matrixActive = !matrixActive;
                modal.classList.toggle('matrix-on', matrixActive);
                if (matrixActive) {
                    startMatrix();
                    printInfo('Matrix rain enabled. Reality is a simulation.');
                } else {
                    stopMatrix();
                    printInfo('Matrix rain disabled.');
                }
                break;

            case 'clear':
                output.innerHTML = '';
                break;

            case 'whoami':
                printLine('xuan', 'output');
                printLine('PhD @ UW-Madison CS | Foundation Models & Pre-training', 'output');
                break;

            case 'echo':
                printLine(escapeHtml(arg), 'output');
                break;

            case 'exit':
                printInfo('Closing terminal ...');
                setTimeout(closeTerminal, 400);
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
        input.focus();
        scrollToBottom();
    }

    function closeTerminal() {
        modal.classList.remove('active', 'matrix-on');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        matrixActive = false;
        stopMatrix();
    }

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
}

function initUI() {
    initMenuBar();
    initMacWindows();
    initNewsAccordion();
    transformPublications();
    initPubControls();
    initHashScroll();
    initScrollReveal();
    initLightbox();
    initMacTabs();
    initTabPanelResize();
    initCustomCursor();
    initTerminalProjects();
}

window.initUI = initUI;

document.addEventListener('DOMContentLoaded', () => {
    initMenuBar();
    initMacWindows();
    initHashScroll();
    initLightbox();
    initTabPanelResize();
    initCustomCursor();
    initTerminalProjects();
});

window.addEventListener('load', () => {
    if (window.location.hash && typeof window.scrollToAnchor === 'function') {
        window.scrollToAnchor();
    }
});
