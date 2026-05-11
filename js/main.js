/* ═══════════════════════════════════════
   BlogFlow — main.js
   Lógica de formularios de auth (index.html)
   ═══════════════════════════════════════ */

'use strict';

// Redirigir si ya hay sesión activa
redirectIfAuth();

// ── Tab switching ──────────────────────
function switchTab(tab) {
  document.getElementById('form-login').classList.toggle('hidden', tab !== 'login');
  document.getElementById('form-register').classList.toggle('hidden', tab !== 'register');
  document.getElementById('tab-login').classList.toggle('active', tab === 'login');
  document.getElementById('tab-register').classList.toggle('active', tab === 'register');
  document.getElementById('tab-login').setAttribute('aria-selected', tab === 'login');
  document.getElementById('tab-register').setAttribute('aria-selected', tab === 'register');
  hideAlert();
}

// ── Alert helper ───────────────────────
function showAlert(msg, type = 'error') {
  const el = document.getElementById('alert');
  el.textContent = msg;
  el.className = 'alert ' + type;
}

function hideAlert() {
  const el = document.getElementById('alert');
  el.className = 'alert';
  el.textContent = '';
}

// ── Login handler ──────────────────────
function handleLogin() {
  hideAlert();
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-pass').value;

  if (!email || !pass) {
    showAlert('Por favor completa todos los campos.');
    return;
  }

  const result = loginUser(email, pass);
  if (!result.ok) {
    showAlert(result.msg);
    return;
  }

  showAlert('¡Bienvenido/a! Redirigiendo...', 'success');
  setTimeout(() => { window.location.href = 'pages/blog.html'; }, 800);
}

// ── Register handler ───────────────────
function handleRegister() {
  hideAlert();
  const name  = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const pass  = document.getElementById('reg-pass').value;
  const pass2 = document.getElementById('reg-pass2').value;

  if (!name || !email || !pass || !pass2) {
    showAlert('Por favor completa todos los campos.');
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showAlert('Ingresa un correo válido.');
    return;
  }

  if (pass.length < 6) {
    showAlert('La contraseña debe tener al menos 6 caracteres.');
    return;
  }

  if (pass !== pass2) {
    showAlert('Las contraseñas no coinciden.');
    return;
  }

  const result = registerUser(name, email, pass);
  if (!result.ok) {
    showAlert(result.msg);
    return;
  }

  // Auto-login tras registro
  loginUser(email, pass);
  showAlert('¡Cuenta creada! Redirigiendo...', 'success');
  setTimeout(() => { window.location.href = 'pages/blog.html'; }, 800);
}

// ── Enter key support ──────────────────
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const loginActive = !document.getElementById('form-login').classList.contains('hidden');
  if (loginActive) handleLogin();
  else handleRegister();
});
