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
    // 開いた元のページへ戻る（行き先はアプリ内の決まったページだけ）
    const params = new URLSearchParams(location.search);
    const from = params.get('from');
    let next = 'index.html';
    if (from === 'settings') next = 'settings.html';
    if (from === 'recipe') next = `recipe.html?id=${encodeURIComponent(params.get('id') ?? '')}`;
    location.href = next;
  });
})();
