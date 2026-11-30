const projects = [
    {
        title: 'Delta OS',
        description: 'Complex and secure operating system designed in pure HTML + Node.js.',
        tags: ['OS', 'system', 'base'],
        folder: 'OS/',
    },
    {
        title: 'Delta WorkSpace',
        description: 'A minimal workspace for forms and documents (better if you are a dev).',
        tags: ['WS', 'minimal'],
        folder: 'deltaWS/',
    },
    {
        title: 'JS SVG',
        description: 'Make vectors with ease with JavaScript.',
        tags: ['SVG', 'vectors'],
        folder: 'jssvg/',
    },
    {
        title: 'DelIcoPak',
        description: 'A hacker-style Icon Pack made with SVG made in a fast Saturday night and in a Sunday morning.',
        tags: ['iconpack', 'hacker'],
        folder: 'delicopak/',
    },
    {
        title: 'Halton Visual Message Thrower',
        description: 'Is a NOT tiny api that can throw messages to the user in a visual way, with colors and styles.',
        tags: ['halton-series', 'message', 'visual'],
        folder: 'halton-message/test.html',
    },
    {
        title: 'Boarder',
        description: 'A 2-week-long project that is an *.svg (board) and *.md (notebook) editor made for schools at online classes.',
        tags: ['board', 'notebook', 'svg', 'md', 'markdown'],
        folder: 'boarder/',
    },
    {
        title: 'Web File System',
        description: 'Is a tiny library that simulates a file system in your web RAM. You can add, remove, move and edit files and folders.',
        tags: ['web', 'fs', 'file-system', 'web-fs'],
        folder: 'web-fs/',
    },
    {
        title: 'Dani Aqua',
        description: 'Remember the Aqua Interface of macOS X? We brought it here.',
        tags: ['svg', 'aqua', 'macos-x'],
        folder: 'daniaqua/',
    },
    {
        title: 'Coming Soon',
        description: null,
        tags: ['next', 'launch'],
        folder: null,
    },
];

const searchInput = document.getElementById('searchInput');
const clearBtn = document.getElementById('clearBtn');
const projectsList = document.getElementById('projectsList');
const resultCount = document.getElementById('resultCount');
const selectedFolderElement = document.getElementById('selectedFolder');

function renderProjects(items) {
    projectsList.innerHTML = items.map(project => {
        const description = project.description || 'No description';
        const tags = project.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
        return `
            <article class="project-card" data-folder="${project.folder || ''}">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${description}</p>
                <div class="project-meta">${tags}</div>
            </article>
        `;
    }).join('');

    resultCount.textContent = items.length;
}

function filterProjects(query) {
    const norm = query.trim().toLowerCase();
    const input = norm.replace(/^(title:|description:|tags:)\s+/, '');
    const req = norm.startsWith('title:') ? 'title' : norm.startsWith('description:') ? 'description' : norm.startsWith('tags:') ? 'tags' : '';
    const ret = 
        req === 'title' ? projects.filter(p => p.title.toLowerCase().includes(input)) :
        req === 'description' ? projects.filter(p => (p.description || '').toLowerCase().includes(input)) :
        req === 'tags' ? projects.filter(p => p.tags.join(' ').toLowerCase().includes(input)) :
        projects.filter(p => p.title.toLowerCase().includes(input) || (p.description || '').toLowerCase().includes(input) || p.tags.join(' ').toLowerCase().includes(input));
    return ret;
}

function updateSelectedFolder(card) {
    const folder = card.dataset.folder;
    const title = card.querySelector('.project-title').textContent;
    const hasFolder = Boolean(folder);
    const href = folder && folder.startsWith('http') ? folder : folder;

    selectedFolderElement.innerHTML = hasFolder
        ? `Proyect <strong>${title}</strong> added: <a href="${href}" target="_blank" rel="noreferrer noopener">${folder}</a>`
        : `Proyect <strong>${title}</strong> added: no folder.`;

    document.querySelectorAll('.project-card.active').forEach(item => item.classList.remove('active'));
    card.classList.add('active');
}

searchInput.addEventListener('input', () => {
    renderProjects(filterProjects(searchInput.value));
});

clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchInput.focus();
    renderProjects(projects);
});

projectsList.addEventListener('click', event => {
    const card = event.target.closest('.project-card');
    if (!card) return;
    updateSelectedFolder(card);
});

renderProjects(projects);
