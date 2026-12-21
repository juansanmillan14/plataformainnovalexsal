// Módulo de Autenticación y Pantalla de Acceso — Plataforma Innovalexsal
// Valida contra /api/login en server.py (con respaldo local SHA-256 si se abre sin backend).

const SESSION_KEY = 'innovalexsal_auth_session_v1';

// Hashes SHA-256 de respaldo local (sincronizados con server.py)
const LOCAL_USERS = {
  admin: {
    sha256: '123d8bc2ecc362775b6bfe92c5e74c11767b895e934f703fde7b689e9f8e9926', // innovalexsal2026
    displayName: 'Administrador Innovalexsal'
  },
  juansanmillan: {
    sha256: '80430c6cb9c24b09fa2af21f2490cfba12e13368ccd37538faa32d268042d8f3', // salta2026
    displayName: 'Dr. Juan Pedro San Millan Roberts'
  }
};

async function sha256Hex(str) {
  if (window.crypto?.subtle) {
    const data = new TextEncoder().encode(str);
    const hashBuf = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return '';
}

function getStoredSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveSession(session, remember) {
  const payload = JSON.stringify(session);
  try {
    if (remember) {
      localStorage.setItem(SESSION_KEY, payload);
      sessionStorage.removeItem(SESSION_KEY);
    } else {
      sessionStorage.setItem(SESSION_KEY, payload);
      localStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
}

async function authenticateCredentials(username, password) {
  const userNorm = (username || '').trim().toLowerCase();
  if (!userNorm || !password) {
    return { ok: false, error: 'Ingresa tu usuario y contraseña.' };
  }

  // 1. Intentar validación vía backend local (/api/login) solo si corre en localhost
  const isLocalHost = ['127.0.0.1', 'localhost'].includes(window.location.hostname);
  if (isLocalHost) {
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: userNorm, password })
      });
      if (res.status !== 404) {
        const data = await res.json();
        if (res.ok && data.ok) {
          return { ok: true, username: data.username, displayName: data.display_name || data.username };
        }
        if (res.status === 401) {
          return { ok: false, error: data.error || 'Usuario o contraseña incorrectos.' };
        }
      }
    } catch {
      // Fallback local si no hay servidor Python activo
    }
  }

  // 2. Respaldo local con SHA-256
  const rec = LOCAL_USERS[userNorm];
  if (rec) {
    const hex = await sha256Hex(password);
    if (hex && hex === rec.sha256) {
      return { ok: true, username: userNorm, displayName: rec.displayName };
    }
  }
  return { ok: false, error: 'Usuario o contraseña incorrectos.' };
}

export function initAuthGate() {
  const gate = document.getElementById('loginGate');
  const form = document.getElementById('loginForm');
  const userInput = document.getElementById('loginUser');
  const passInput = document.getElementById('loginPass');
  const rememberChk = document.getElementById('loginRemember');
  const togglePassBtn = document.getElementById('togglePassBtn');
  const errorBox = document.getElementById('loginError');
  const submitBtn = document.getElementById('loginSubmitBtn');
  const videoEl = document.getElementById('loginBgVideo');
  const userPill = document.getElementById('activeUserPill');
  const userNameSpan = document.getElementById('activeUserName');
  const logoutBtn = document.getElementById('logoutBtn');

  if (!gate || !form) return;

  const unlockUI = (session) => {
    gate.classList.add('is-hidden');
    gate.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('auth-locked');
    if (videoEl) {
      try { videoEl.pause(); } catch { /* noop */ }
    }
    if (userPill && userNameSpan) {
      userNameSpan.textContent = session.displayName || session.username;
      userPill.hidden = false;
    }
    if (logoutBtn) logoutBtn.hidden = false;
  };

  const lockUI = () => {
    gate.classList.remove('is-hidden');
    gate.setAttribute('aria-hidden', 'false');
    document.body.classList.add('auth-locked');
    if (videoEl) {
      videoEl.play().catch(() => { /* autoplay policy fallback */ });
    }
    if (userPill) userPill.hidden = true;
    if (logoutBtn) logoutBtn.hidden = true;
    if (passInput) passInput.value = '';
    if (errorBox) {
      errorBox.textContent = '';
      errorBox.hidden = true;
    }
    setTimeout(() => userInput?.focus(), 120);
  };

  // Verificar si ya hay sesión activa guardada
  const existing = getStoredSession();
  if (existing && existing.username) {
    unlockUI(existing);
  } else {
    lockUI();
  }

  togglePassBtn?.addEventListener('click', () => {
    const isPassword = passInput.type === 'password';
    passInput.type = isPassword ? 'text' : 'password';
    togglePassBtn.textContent = isPassword ? '🙈' : '👁️';
    togglePassBtn.setAttribute('aria-label', isPassword ? 'Ocultar contraseña' : 'Mostrar contraseña');
  });

  logoutBtn?.addEventListener('click', () => {
    clearSession();
    lockUI();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (errorBox) {
      errorBox.textContent = '';
      errorBox.hidden = true;
    }
    submitBtn.disabled = true;
    const prevText = submitBtn.textContent;
    submitBtn.textContent = 'Verificando acceso...';

    const result = await authenticateCredentials(userInput.value, passInput.value);

    submitBtn.disabled = false;
    submitBtn.textContent = prevText;

    if (result.ok) {
      const session = {
        username: result.username,
        displayName: result.displayName,
        loggedInAt: new Date().toISOString()
      };
      saveSession(session, Boolean(rememberChk?.checked));
      unlockUI(session);
    } else {
      if (errorBox) {
        errorBox.textContent = `⚠️ ${result.error}`;
        errorBox.hidden = false;
      }
      const card = gate.querySelector('.login-card');
      card?.classList.remove('shake');
      void card?.offsetWidth;
      card?.classList.add('shake');
      passInput.select();
    }
  });
}
