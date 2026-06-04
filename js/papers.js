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

      const row = createPaperRow(paperId, paper);
      papersContainer.appendChild(row);
    }
  } catch (error) {
    const isFileProtocol = window.location.protocol === 'file:';
    const consoleMessage = isFileProtocol
      ? 'To view locally, run `python3 -m http.server 8080` in the terminal and open http://localhost:8080'
      : 'Failed to load publications.';
    console.error('Failed to load publications:', consoleMessage, error);
  }
}

function createPaperRow(paperId, paper) {
  const tr = document.createElement('tr');

  const hasImage = Boolean(paper.image);
  const imagePath = hasImage ? `papers/${paperId}/${paper.image}` : '';
  const authorsHtml = formatAuthors(paper.authors, paper.highlightedAuthor);
  const linksHtml = paper.links.map(link => 
    `<a href="${escapeHtml(link.url)}">${escapeHtml(link.label)}</a>`
  ).join(' / ');

  const imageCell = hasImage ? `
    <td style="padding:16px;width:20%;vertical-align:middle">
      <a href="${escapeHtml(paper.url)}">
        <div class="one">
          <div class="two" id="${paperId}_image"><img src="${escapeHtml(imagePath)}" width="100%"></div>
        </div>
      </a>
    </td>` : '';

  tr.innerHTML = `
    ${imageCell}
    <td style="padding:8px;width:${hasImage ? '80%' : '100%'};vertical-align:middle">
      <a href="${escapeHtml(paper.url)}">
        <span class="papertitle">${escapeHtml(paper.title)}</span>
      </a>
      <br>
      ${authorsHtml}
      <br>
      <em>${escapeHtml(paper.venue)}</em>,
      <br>
      ${linksHtml}
      <p>
        ${paper.description}
      </p>
    </td>
  `;

  return tr;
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
  return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', loadPublications);
