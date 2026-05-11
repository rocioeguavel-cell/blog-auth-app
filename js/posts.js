/* ═══════════════════════════════════════
   BlogFlow — posts.js
   CRUD de publicaciones con LocalStorage
   ═══════════════════════════════════════ */

'use strict';

// ── Helpers ────────────────────────────
function getPosts(userId) {
  const all = JSON.parse(localStorage.getItem('bf_posts') || '[]');
  return userId ? all.filter(p => p.userId === userId) : all;
}

function saveAllPosts(posts) {
  localStorage.setItem('bf_posts', JSON.stringify(posts));
}

function getPostById(id) {
  const all = JSON.parse(localStorage.getItem('bf_posts') || '[]');
  return all.find(p => p.id === id) || null;
}

// ── Crear publicación ──────────────────
function createPost(userId, { title, content, category }) {
  const all = JSON.parse(localStorage.getItem('bf_posts') || '[]');
  const post = {
    id:        'p_' + Date.now(),
    userId,
    title:     title.trim(),
    content:   content.trim(),
    category:  category || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  all.push(post);
  saveAllPosts(all);
  return post;
}

// ── Actualizar publicación ─────────────
function updatePost(id, userId, { title, content, category }) {
  const all = JSON.parse(localStorage.getItem('bf_posts') || '[]');
  const idx = all.findIndex(p => p.id === id && p.userId === userId);
  if (idx === -1) return null;
  all[idx] = {
    ...all[idx],
    title:     title.trim(),
    content:   content.trim(),
    category:  category || '',
    updatedAt: new Date().toISOString()
  };
  saveAllPosts(all);
  return all[idx];
}

// ── Eliminar publicación ───────────────
function deletePost(id, userId) {
  const all = JSON.parse(localStorage.getItem('bf_posts') || '[]');
  const filtered = all.filter(p => !(p.id === id && p.userId === userId));
  saveAllPosts(filtered);
  return filtered.length < all.length;
}

// ── Formatear fecha ────────────────────
function formatDate(isoString) {
  const d = new Date(isoString);
  return d.toLocaleDateString('es-PE', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
}

// ── Generar extracto ───────────────────
function getExcerpt(content, words = 22) {
  const w = content.trim().split(/\s+/);
  return w.length <= words ? content : w.slice(0, words).join(' ') + '…';
}

// ── Contar palabras ────────────────────
function wordCount(text) {
  return text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
}
