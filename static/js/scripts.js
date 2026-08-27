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

function limitPublications(html, max) {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = html;
    const intro = wrapper.querySelector('p');
    if (intro && !intro.closest('.publication-item')) intro.remove();
    const items = wrapper.querySelectorAll('.publication-item');
    items.forEach((item, i) => {
        if (i >= max) item.remove();
    });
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
            { name: 'publications', target: 'publications-preview-md', limit: 4 },
            { name: 'project', target: 'project-md', filterOpus: true },
            { name: 'awards', target: 'awards-md' },
            { name: 'service', target: 'service-md' },
            { name: 'news', target: 'news-md' },
            { name: 'resources', target: 'resources-md' },
            { name: 'fun-tidbits', target: 'fun-tidbits-md' },
        ];

    const promises = sectionsToLoad.map(({ name, target, limit, filterOpus }) =>
        fetch(content_dir + name + '.md')
            .then(response => response.text())
            .then(markdown => {
                const el = document.getElementById(target);
                if (!el) return;

                if (name === 'news') {
                    el.innerHTML = parseNewsToTimeline(markdown);
                } else {
                    let html = marked.parse(markdown);
                    if (limit) html = limitPublications(html, limit);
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
