/**
 * Dynamically loads and displays publications from papers/ folder
 */
async function loadPublications() {
  const papersIndexUrl = 'papers/index.json';
  const papersContainer = document.getElementById('papers-container');

  if (!papersContainer) return;

  try {
    const indexResponse = await fetch(papersIndexUrl);
    const paperIds = await indexResponse.json();

    for (const paperId of paperIds) {
      const paperUrl = `papers/${paperId}/paper.json`;
      const paperResponse = await fetch(paperUrl);
      const paper = await paperResponse.json();

      papersContainer.appendChild(createPublication(paperId, paper));
    }
  } catch (error) {
    const isFileProtocol = window.location.protocol === 'file:';
    const consoleMessage = isFileProtocol
      ? 'To view locally, run `python3 -m http.server 8080` in the terminal and open http://localhost:8080'
      : 'Failed to load publications.';
    console.error('Failed to load publications:', consoleMessage, error);
  }
}

function createPublication(paperId, paper) {
  const article = document.createElement('article');
  article.className = paper.image ? 'paper' : 'paper no-image';
  const url = escapeHtml(paper.url);
  const title = escapeHtml(paper.title);
  const authors = formatAuthors(paper.authors, paper.highlightedAuthor);
  const links = paper.links.map(link =>
    `<a href="${escapeHtml(link.url)}">${escapeHtml(link.label)}</a>`
  ).join(' ');

  const thumbnail = paper.image ? `
    <a class="paper-image" href="${url}" aria-label="${title}">
      <img src="papers/${escapeHtml(paperId)}/${escapeHtml(paper.image)}" alt="" loading="lazy">
    </a>` : '';

  article.innerHTML = `
    ${thumbnail}
    <h3><a href="${url}">${title}</a></h3>
    <p class="paper-authors">${authors}</p>
    <p class="paper-venue">${escapeHtml(paper.venue)}</p>
    <p class="paper-summary">${paper.description}</p>
    <div class="paper-links">${links}</div>
  `;
  return article;
}

function formatAuthors(authorsStr, highlightedAuthor) {
  if (!highlightedAuthor) {
    return escapeHtml(authorsStr);
  }
  const escaped = escapeHtml(authorsStr);
  const highlightedEscaped = escapeHtml(highlightedAuthor);
  return escaped.replace(
    new RegExp(highlightedEscaped.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'),
    `<strong>${highlightedEscaped}</strong>`
  );
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML.replace(/"/g, '&quot;');
}

document.addEventListener('DOMContentLoaded', loadPublications);
