/* ═══════════════════════════════════════
   BlogFlow — post-view.js
   Lógica de la vista individual de post
   ═══════════════════════════════════════ */

'use strict';

const session = requireAuth();
const params  = new URLSearchParams(window.location.search);
const postId  = params.get('id');

// ── Inicializar ────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (!postId) {
    renderError('No se especificó ninguna publicación.');
    return;
  }
  const post = getPostById(postId);
  if (!post) {
    renderError('Esta publicación no existe o fue eliminada.');
    return;
  }
  renderPost(post);
  document.title = 'BlogFlow — ' + post.title;
});

// ── Renderizar post ────────────────────
function renderPost(post) {
  const article = document.getElementById('post-article');
  const isOwner = post.userId === session.id;

  const editedLabel = post.updatedAt !== post.createdAt
    ? `<span>· Editado el ${formatDate(post.updatedAt)}</span>`
    : '';

  article.innerHTML = `
    <header class="post-header">
      ${post.category
        ? `<span class="post-article-category">${escapeHtml(post.category)}</span>`
        : ''}
      <h1 class="post-article-title">${escapeHtml(post.title)}</h1>
      <div class="post-article-meta">
        <span>${formatDate(post.createdAt)}</span>
        ${editedLabel}
        <span>${wordCount(post.content)} palabras</span>
      </div>
    </header>

    <div class="post-article-body">${escapeHtml(post.content)}</div>

    ${isOwner ? `
    <footer class="post-article-actions">
      <a href="editor.html?id=${post.id}" class="btn-primary">Editar <span class="btn-arrow">→</span></a>
      <button class="btn-danger" onclick="openDeleteModal()">Eliminar</button>
      <a href="blog.html" class="btn-secondary">← Volver al blog</a>
    </footer>
    ` : `
    <footer class="post-article-actions">
      <a href="blog.html" class="btn-secondary">← Volver al blog</a>
    </footer>
    `}
  `;

  // Setup delete confirm
  document.getElementById('confirm-delete').addEventListener('click', () => {
    deletePost(post.id, session.id);
    window.location.href = 'blog.html';
  });
}

// ── Error state ────────────────────────
function renderError(msg) {
  document.getElementById('post-article').innerHTML = `
    <div class="empty-state">
      <div class="empty-icon">🔍</div>
      <h3>${msg}</h3>
      <a href="blog.html" class="btn-primary" style="display:inline-flex;width:auto;margin-top:1rem">← Volver al blog</a>
    </div>
  `;
}

// ── Modal de borrado ───────────────────
function openDeleteModal() {
  document.getElementById('delete-modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('delete-modal').classList.add('hidden');
}

// Cerrar modal con Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ── Escape HTML ────────────────────────
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
