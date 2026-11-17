const content_dir = (() => {
    const path = window.location.pathname;
    if (path.includes('/publications/')) return '../contents/';
    return 'contents/';
})();

const TAB_FILES = {
    awards: 'awards.txt',
    service: 'service.txt',
    resources: 'resources.txt',
    'fun-tidbits': 'misc.txt',
};

function parseNewsToTimeline(markdown) {
    const lines = markdown.split('\n').filter(line => line.trim().startsWith('-'));
    let html = '<div class="news-timeline news-always-open">';
    lines.forEach((line, i) => {
        const match = line.match(/^-\s+\*\*(.+?)\*\*:\s*(.+)$/);
        if (match) {
            const date = match[1];
            const content = marked.parseInline(match[2]);
            html += `
                <div class="news-item open">
                    <div class="news-header">
                        <span class="news-date">${date}</span>
                    </div>
                    <div class="news-body">${content}</div>
                </div>`;
        }
    });
    html += '</div>';
    return html;
}

const SELECTED_PUBLICATIONS = [
    'OPUS: Towards Efficient and Principled Data Selection',
    'Loopback Transformer: Towards a Unified View of Residual Looped Transformers',
    'Test-Time Training with Next-Token Prediction',
    'STEPS: Selective On-Policy Self-Distillation for Reasoning',
    'Text-to-(Single-or-Multi)-SQL: Bridging Real-World Needs with Spider',
];

function limitPublications(html, selectedTitles) {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = html;
    const intro = wrapper.querySelector('p');
    if (intro && !intro.closest('.publication-item')) intro.remove();
    const items = [...wrapper.querySelectorAll('.publication-item')];
    const picked = selectedTitles
        .map(title => items.find(item => {
            const text = item.querySelector('h3')?.textContent?.trim() || '';
            return text.startsWith(title) || text.includes(title);
        }))
        .filter(Boolean);
    items.forEach(item => item.remove());
    picked.forEach(item => wrapper.appendChild(item));
    return wrapper.innerHTML;
}

function filterOpusProject(html) {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = html;
    wrapper.querySelectorAll('.project-card').forEach(card => {
        const title = card.querySelector('.project-title')?.textContent?.trim();
        if (title !== 'OPUS') card.remove();
    });
    return wrapper.innerHTML;
}

window.addEventListener('DOMContentLoaded', () => {
    marked.use({ mangle: false, headerIds: false });

    const isPublicationsPage = window.location.pathname.includes('/publications/');

    const sectionsToLoad = isPublicationsPage
        ? [{ name: 'publications', target: 'publications-md' }]
        : [
            { name: 'about', target: 'about-md' },
            { name: 'publications', target: 'publications-preview-md', selected: SELECTED_PUBLICATIONS },
            { name: 'project', target: 'project-md', filterOpus: true },
            { name: 'awards', target: 'awards-md' },
            { name: 'service', target: 'service-md' },
            { name: 'news', target: 'news-md' },
            { name: 'resources', target: 'resources-md' },
            { name: 'fun-tidbits', target: 'fun-tidbits-md' },
        ];

    const promises = sectionsToLoad.map(({ name, target, selected, filterOpus }) =>
        fetch(content_dir + name + '.md')
            .then(response => response.text())
            .then(markdown => {
                const el = document.getElementById(target);
                if (!el) return;

                if (name === 'news') {
                    el.innerHTML = parseNewsToTimeline(markdown);
                } else {
                    let html = marked.parse(markdown);
                    if (selected) html = limitPublications(html, selected);
                    if (filterOpus) html = filterOpusProject(html);
                    el.innerHTML = html;
                }
            })
    );

    Promise.all(promises)
        .then(() => {
            if (typeof MathJax !== 'undefined') MathJax.typeset();

            if (typeof initUI === 'function') initUI();

            if (window.location.hash && typeof window.scrollToAnchor === 'function') {
                window.scrollToAnchor();
            }
        })
        .catch(error => console.log(error));
});
