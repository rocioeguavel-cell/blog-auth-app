/* ═══════════════════════════════════════
   BlogFlow — blog.js
   Lógica de la página principal del blog
   ═══════════════════════════════════════ */

'use strict';

const session = requireAuth();
let allUserPosts = [];

// ── Inicializar ────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('user-greeting').textContent = '¡Hola, ' + session.name + '!';
  loadPosts();
});

function loadPosts() {
  allUserPosts = getPosts(session.id).sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  renderPosts(allUserPosts);
}

// ── Renderizar tarjetas ────────────────
function renderPosts(posts) {
  const grid   = document.getElementById('posts-grid');
  const empty  = document.getElementById('empty-state');
  const count  = document.getElementById('post-count');

  count.textContent = posts.length === 0
    ? 'Sin publicaciones'
    : posts.length === 1
      ? '1 publicación'
      : posts.length + ' publicaciones';

  if (posts.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  grid.innerHTML = posts.map(post => `
    <article class="post-card">
      <div class="post-card-meta">
        ${post.category
          ? `<span class="post-category-tag">${escapeHtml(post.category)}</span>`
          : ''}
        <span class="post-date">${formatDate(post.createdAt)}</span>
      </div>
      <a href="post.html?id=${post.id}" class="post-card-title">${escapeHtml(post.title)}</a>
      <p class="post-card-excerpt">${escapeHtml(getExcerpt(post.content))}</p>
      <div class="post-card-actions">
        <a href="post.html?id=${post.id}" class="btn-card btn-card-read">Leer</a>
        <a href="editor.html?id=${post.id}" class="btn-card">Editar</a>
        <button class="btn-card btn-card-delete" onclick="confirmDelete('${post.id}')">Eliminar</button>
      </div>
    </article>
  `).join('');
}

// ── Búsqueda ───────────────────────────
function filterPosts(query) {
  const q = query.toLowerCase().trim();
  if (!q) {
    renderPosts(allUserPosts);
    return;
  }
  const filtered = allUserPosts.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.content.toLowerCase().includes(q) ||
    (p.category && p.category.toLowerCase().includes(q))
  );
  renderPosts(filtered);
}

// ── Eliminar ───────────────────────────
function confirmDelete(postId) {
  if (!confirm('¿Estás seguro de que quieres eliminar esta publicación? Esta acción no se puede deshacer.')) return;
  deletePost(postId, session.id);
  loadPosts();
}

// ── Escape HTML ────────────────────────
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
