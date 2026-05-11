/* ═══════════════════════════════════════
   BlogFlow — auth.js
   Autenticación con LocalStorage
   ═══════════════════════════════════════ */

'use strict';

// ── Helpers de almacenamiento ──────────────────────────
function getUsers() {
  return JSON.parse(localStorage.getItem('bf_users') || '[]');
}

function saveUsers(users) {
  localStorage.setItem('bf_users', JSON.stringify(users));
}

function getSession() {
  return JSON.parse(sessionStorage.getItem('bf_session') || 'null');
}

function setSession(user) {
  sessionStorage.setItem('bf_session', JSON.stringify(user));
}

function clearSession() {
  sessionStorage.removeItem('bf_session');
}

// ── Hash simple (no criptográfico, suficiente para este alcance) ───
function hashPassword(password) {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const chr = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + chr;
    hash |= 0;
  }
  return 'h_' + Math.abs(hash).toString(36) + '_' + password.length;
}

// ── Registro ───────────────────────────────────────────
function registerUser(name, email, password) {
  const users = getUsers();
  const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return { ok: false, msg: 'Ya existe una cuenta con ese correo.' };
  }
  const user = {
    id: 'u_' + Date.now(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString()
  };
  users.push(user);
  saveUsers(users);
  return { ok: true, user };
}

// ── Login ──────────────────────────────────────────────
function loginUser(email, password) {
  const users = getUsers();
  const user = users.find(u => u.email === email.trim().toLowerCase());
  if (!user) {
    return { ok: false, msg: 'No existe una cuenta con ese correo.' };
  }
  if (user.passwordHash !== hashPassword(password)) {
    return { ok: false, msg: 'Contraseña incorrecta.' };
  }
  setSession({ id: user.id, name: user.name, email: user.email });
  return { ok: true, user };
}

// ── Logout ─────────────────────────────────────────────
function handleLogout() {
  clearSession();
  // Redirigir al index sea cual sea la ruta actual
  const depth = location.pathname.includes('/pages/') ? '../' : '';
  window.location.href = depth + 'index.html';
}

// ── Guard: proteger páginas de la app ──────────────────
function requireAuth() {
  const session = getSession();
  if (!session) {
    const depth = location.pathname.includes('/pages/') ? '../' : '';
    window.location.href = depth + 'index.html';
    return null;
  }
  return session;
}

// ── Guard: redirigir si ya está autenticado ────────────
function redirectIfAuth() {
  const session = getSession();
  if (session) {
    window.location.href = 'pages/blog.html';
  }
}
