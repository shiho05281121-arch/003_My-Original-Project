(() => {
  const $ = (id) => document.getElementById(id);

  function showError(message) {
    $('login-error').textContent = message;
    $('login-error').hidden = !message;
  }

  $('show-password').addEventListener('change', (e) => {
    $('password').type = e.target.checked ? 'text' : 'password';
  });

  $('forgot').addEventListener('click', () => {
    const open = $('forgot-help').hidden;
    $('forgot-help').hidden = !open;
    $('forgot').setAttribute('aria-expanded', String(open));
  });

  $('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!window.Auth.check($('email').value, $('password').value)) {
      showError('メールアドレスまたはパスワードが違います');
      return;
    }
    try {
      window.Auth.login($('keep').checked);
    } catch {
      showError('ブラウザの保存が許可されていないため、ログインできません');
      return;
    }
    // 開いた元のページへ戻る（行き先は固定の2つだけ）
    const from = new URLSearchParams(location.search).get('from');
    location.href = from === 'settings' ? 'settings.html' : 'index.html';
  });
})();
