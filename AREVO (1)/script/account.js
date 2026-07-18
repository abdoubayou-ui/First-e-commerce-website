document.addEventListener('DOMContentLoaded', () => {

  const badge = document.querySelector('.navbar__cart-badge');
  function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('arevo_cart')) || [];
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (badge) badge.textContent = total;
  }
  updateCartBadge();

  const AUTH_KEY = 'arevo_user';

  function getUser() {
    try {
      return JSON.parse(localStorage.getItem(AUTH_KEY));
    } catch {
      return null;
    }
  }

  function saveUser(user) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  }

  function clearUser() {
    localStorage.removeItem(AUTH_KEY);
  }

  const authView = document.getElementById('auth-view');
  const profileView = document.getElementById('profile-view');

  function showAuthView() {
    authView.style.display = '';
    profileView.style.display = 'none';
  }

  function showProfileView(user) {
    authView.style.display = 'none';
    profileView.style.display = '';
    document.getElementById('profile-name').textContent = user.name;
    document.getElementById('profile-email').textContent = user.email;
    const cart = JSON.parse(localStorage.getItem('arevo_cart')) || [];
    document.getElementById('profile-items').textContent = cart.reduce((s, i) => s + i.quantity, 0);
    document.getElementById('profile-initial').textContent = user.name.charAt(0).toUpperCase();
  }

  const user = getUser();
  if (user) {
    showProfileView(user);
  } else {
    showAuthView();
  }

  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  function setTab(tab) {
    if (tab === 'login') {
      tabLogin.classList.add('active');
      tabRegister.classList.remove('active');
      loginForm.style.display = '';
      registerForm.style.display = 'none';
    } else {
      tabLogin.classList.remove('active');
      tabRegister.classList.add('active');
      loginForm.style.display = 'none';
      registerForm.style.display = '';
    }
    clearMessages();
  }

  tabLogin.addEventListener('click', () => setTab('login'));
  tabRegister.addEventListener('click', () => setTab('register'));

  function clearMessages() {
    document.querySelectorAll('.auth-message').forEach((el) => {
      el.textContent = '';
      el.className = 'auth-message';
    });
  }

  function showMessage(elId, text, type) {
    const el = document.getElementById(elId);
    el.textContent = text;
    el.className = `auth-message ${type}`;
  }

  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;

    if (password !== confirm) {
      showMessage('register-msg', 'Passwords do not match.', 'error');
      return;
    }
    if (password.length < 6) {
      showMessage('register-msg', 'Password must be at least 6 characters.', 'error');
      return;
    }

    const existingUsers = JSON.parse(localStorage.getItem('arevo_users') || '[]');
    if (existingUsers.find((u) => u.email === email)) {
      showMessage('register-msg', 'An account with this email already exists.', 'error');
      return;
    }

    const newUser = { name, email, password, joinedDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long' }) };
    existingUsers.push(newUser);
    localStorage.setItem('arevo_users', JSON.stringify(existingUsers));

    saveUser({ name, email, joinedDate: newUser.joinedDate });
    showMessage('register-msg', 'Account created successfully!', 'success');
    setTimeout(() => showProfileView(getUser()), 800);
  });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;

    const existingUsers = JSON.parse(localStorage.getItem('arevo_users') || '[]');
    const match = existingUsers.find((u) => u.email === email && u.password === password);

    if (!match) {
      showMessage('login-msg', 'Incorrect email or password.', 'error');
      return;
    }

    saveUser({ name: match.name, email: match.email, joinedDate: match.joinedDate });
    showMessage('login-msg', 'Welcome back!', 'success');
    setTimeout(() => showProfileView(getUser()), 600);
  });

  document.getElementById('logout-btn').addEventListener('click', () => {
    clearUser();
    showAuthView();
    setTab('login');
    loginForm.reset();
  });
});
