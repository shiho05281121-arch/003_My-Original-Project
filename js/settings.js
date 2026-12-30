(() => {
  const $ = (id) => document.getElementById(id);

  function showMessage(text) {
    $('message').textContent = text;
    $('message').hidden = false;
  }

  function showLogin() {
    const loggedIn = window.Auth.loggedIn();
    $('login-state').textContent = loggedIn ? '現在：ログインしています' : '現在：ログアウトしています';
    $('login').textContent = loggedIn ? 'ログアウト' : 'ログイン';
  }

  $('name-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('display-name').value.trim();
    try {
      window.Auth.setName(name);
    } catch {
      showMessage('保存できませんでした。ブラウザの保存が許可されていない可能性があります');
      return;
    }
    $('display-name').value = name;
    showMessage(name ? `表示名を「${name}」にしました。` : '表示名を消しました。');
  });

  $('login').addEventListener('click', () => {
    if (!window.Auth.loggedIn()) {
      location.href = 'login.html?from=settings';
      return;
    }
    try {
      window.Auth.logout();
      showMessage('ログアウトしました。');
    } catch {
      showMessage('ログアウトできませんでした');
    }
    showLogin();
  });

  $('display-name').value = window.Auth.name();
  showLogin();
  window.addEventListener('pageshow', showLogin);
})();
