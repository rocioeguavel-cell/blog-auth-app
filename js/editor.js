/* ═══════════════════════════════════════
   BlogFlow — editor.js
   Lógica del editor (crear / editar)
   ═══════════════════════════════════════ */

'use strict';

const session = requireAuth();
const params  = new URLSearchParams(window.location.search);
const editId  = params.get('id');
let   isEdit  = false;

// ── Inicializar ────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  setupCounters();

  if (editId) {
    const post = getPostById(editId);
    if (!post || post.userId !== session.id) {
      showAlert('Publicación no encontrada.', 'error');
      setTimeout(() => { window.location.href = 'blog.html'; }, 1500);
      return;
    }
    loadPostToEditor(post);
    isEdit = true;
  }
});

function loadPostToEditor(post) {
  document.getElementById('editor-heading').textContent = 'Editar publicación';
  document.getElementById('editor-badge').textContent   = 'Editando';
  document.getElementById('btn-save').innerHTML         = 'Guardar cambios <span class="btn-arrow">→</span>';

  document.getElementById('post-title').value           = post.title;
  document.getElementById('post-category').value        = post.category || '';
  document.getElementById('post-content').value         = post.content;

  updateTitleCount();
  updateContentCount();
}

// ── Contadores ─────────────────────────
function setupCounters() {
  document.getElementById('post-title').addEventListener('input', updateTitleCount);
  document.getElementById('post-content').addEventListener('input', updateContentCount);
}

function updateTitleCount() {
  const len = document.getElementById('post-title').value.length;
  document.getElementById('title-count').textContent = len + ' / 120';
}

function updateContentCount() {
  const text = document.getElementById('post-content').value;
  const wc   = wordCount(text);
  document.getElementById('content-count').textContent =
    wc === 0 ? '0 palabras' : wc === 1 ? '1 palabra' : wc + ' palabras';
}

// ── Guardar ────────────────────────────
function savePost() {
  hideAlert();
  const title    = document.getElementById('post-title').value.trim();
  const category = document.getElementById('post-category').value;
  const content  = document.getElementById('post-content').value.trim();

  if (!title) {
    showAlert('El título es obligatorio.');
    document.getElementById('post-title').focus();
    return;
  }
  if (!content) {
    showAlert('El contenido no puede estar vacío.');
    document.getElementById('post-content').focus();
    return;
  }
  if (title.length > 120) {
    showAlert('El título no puede superar los 120 caracteres.');
    return;
  }

  let savedPost;
  if (isEdit) {
    savedPost = updatePost(editId, session.id, { title, content, category });
  } else {
    savedPost = createPost(session.id, { title, content, category });
  }

  if (!savedPost) {
    showAlert('Ocurrió un error al guardar. Inténtalo de nuevo.');
    return;
  }

  showAlert(isEdit ? '¡Publicación actualizada!' : '¡Publicación creada!', 'success');
  setTimeout(() => {
    window.location.href = 'post.html?id=' + savedPost.id;
  }, 900);
}

// ── Alert helpers ──────────────────────
function showAlert(msg, type = 'error') {
  const el = document.getElementById('alert');
  el.textContent = msg;
  el.className   = 'alert ' + type;
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function hideAlert() {
  const el = document.getElementById('alert');
  el.className = 'alert';
  el.textContent = '';
}
