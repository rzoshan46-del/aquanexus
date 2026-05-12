/* =============================================
   AQUA NEXUS — Auth System
   Full user accounts with localStorage persistence
   ============================================= */

const AUTH_KEY = 'aq_users';
const SESSION_KEY = 'aq_session';

// ── Helpers ──────────────────────────────────
function getUsers() {
  try { return JSON.parse(localStorage.getItem(AUTH_KEY)) || {}; }
  catch { return {}; }
}
function saveUsers(u) { localStorage.setItem(AUTH_KEY, JSON.stringify(u)); }

function getSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)); }
  catch { return null; }
}
function saveSession(user) { localStorage.setItem(SESSION_KEY, JSON.stringify(user)); }
function clearSession() { localStorage.removeItem(SESSION_KEY); }

function hashPass(p) {
  // Simple deterministic hash for demo (not cryptographic)
  let h = 0;
  for (let i = 0; i < p.length; i++) { h = Math.imul(31, h) + p.charCodeAt(i) | 0; }
  return h.toString(36);
}

// ── Public API ────────────────────────────────
function authRegister(name, email, password, zone) {
  const users = getUsers();
  if (users[email]) return { ok: false, msg: 'Email already registered.' };
  if (password.length < 6) return { ok: false, msg: 'Password must be at least 6 characters.' };
  const user = {
    name, email, zone,
    hash: hashPass(password),
    createdAt: Date.now(),
    prefs: { lang: 'en', notifications: true, zone },
    complaints: [],
    savedReports: []
  };
  users[email] = user;
  saveUsers(users);
  const sessionUser = { ...user }; delete sessionUser.hash;
  saveSession(sessionUser);
  return { ok: true, user: sessionUser };
}

function authLogin(email, password) {
  const users = getUsers();
  const user = users[email];
  if (!user) return { ok: false, msg: 'No account found with that email.' };
  if (user.hash !== hashPass(password)) return { ok: false, msg: 'Incorrect password.' };
  const sessionUser = { ...user }; delete sessionUser.hash;
  saveSession(sessionUser);
  return { ok: true, user: sessionUser };
}

function authLogout() {
  clearSession();
  window.location.href = 'login.html';
}

function getCurrentUser() { return getSession(); }

function updateUserPrefs(prefs) {
  const session = getSession();
  if (!session) return;
  const users = getUsers();
  if (!users[session.email]) return;
  users[session.email].prefs = { ...users[session.email].prefs, ...prefs };
  saveUsers(users);
  session.prefs = users[session.email].prefs;
  saveSession(session);
}

function saveComplaint(complaint) {
  const session = getSession();
  if (!session) return false;
  const users = getUsers();
  if (!users[session.email]) return false;
  complaint.id = 'CMP-' + Date.now().toString(36).toUpperCase();
  complaint.submittedAt = new Date().toLocaleString('en-IN');
  complaint.status = 'Submitted';
  users[session.email].complaints = users[session.email].complaints || [];
  users[session.email].complaints.unshift(complaint);
  saveUsers(users);
  session.complaints = users[session.email].complaints;
  saveSession(session);
  return complaint.id;
}

function getUserComplaints() {
  const session = getSession();
  if (!session) return [];
  const users = getUsers();
  return users[session.email]?.complaints || [];
}

// ── Nav injection ─────────────────────────────
function injectAuthNav() {
  const user = getCurrentUser();
  const actions = document.querySelector('.nav-actions');
  if (!actions) return;

  // Remove old login btn if present
  const oldBtn = actions.querySelector('.nav-login-btn');
  if (oldBtn) oldBtn.remove();

  if (user) {
    // Show user avatar dropdown
    if (!actions.querySelector('.nav-user')) {
      const el = document.createElement('div');
      el.className = 'nav-user';
      el.innerHTML = `
        <button class="nav-user-btn" onclick="toggleUserMenu()">
          <span class="nav-avatar">${user.name.charAt(0).toUpperCase()}</span>
          <span class="nav-user-name">${user.name.split(' ')[0]}</span>
          <span style="font-size:0.65rem;color:var(--muted)">▾</span>
        </button>
        <div class="nav-user-menu" id="navUserMenu">
          <div class="num-header">
            <div style="font-weight:600;font-size:0.9rem">${user.name}</div>
            <div style="font-size:0.75rem;color:var(--muted)">${user.email}</div>
          </div>
          <a href="profile.html">⚙ My Profile</a>
          <a href="complaints.html">📋 My Complaints</a>
          <a onclick="authLogout()" style="cursor:pointer;color:var(--danger)">↩ Sign Out</a>
        </div>`;
      actions.insertBefore(el, actions.querySelector('.lang-toggle'));
    }
  } else {
    const btn = document.createElement('a');
    btn.href = 'login.html';
    btn.className = 'btn-outline nav-login-btn';
    btn.setAttribute('data-en', 'Sign In');
    btn.setAttribute('data-kn', 'ಸೈನ್ ಇನ್');
    btn.textContent = 'Sign In';
    btn.style.cssText = 'padding:0.4rem 1rem;font-size:0.85rem';
    actions.insertBefore(btn, actions.querySelector('.btn-primary'));
  }
}

function toggleUserMenu() {
  document.getElementById('navUserMenu')?.classList.toggle('open');
}
document.addEventListener('click', e => {
  if (!e.target.closest('.nav-user')) {
    document.getElementById('navUserMenu')?.classList.remove('open');
  }
});

document.addEventListener('DOMContentLoaded', injectAuthNav);
