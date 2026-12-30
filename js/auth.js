// 体験用のログインと表示名。
// 本物の認証ではない（仮のアカウントはコードに書かれていて、誰でも見られる）。データベース導入時に作り直す。
window.Auth = (() => {
  const LOGIN_KEY = 'recipe-app.loggedIn';
  const NAME_KEY = 'recipe-app.name';
  const DEMO_ACCOUNT = { email: 'demo@example.com', password: 'recipe123' };

  function read(storage, key) {
    try {
      return window[storage].getItem(key) ?? '';
    } catch {
      return '';
    }
  }

  return {
    loggedIn: () => read('localStorage', LOGIN_KEY) === '1' || read('sessionStorage', LOGIN_KEY) === '1',
    name: () => read('localStorage', NAME_KEY),
    check: (email, password) => email.trim().toLowerCase() === DEMO_ACCOUNT.email && password === DEMO_ACCOUNT.password,
    // 以下は保存できない場合に例外を投げる
    // keep が false の場合は、ブラウザ（タブ）を閉じるまでのログインになる
    login: (keep) => {
      window.RecipeStore.resetDemo(); // ログインすると仮のレシピが元に戻る
      (keep ? localStorage : sessionStorage).setItem(LOGIN_KEY, '1');
    },
    logout: () => {
      localStorage.removeItem(LOGIN_KEY);
      sessionStorage.removeItem(LOGIN_KEY);
    },
    setName: (name) => localStorage.setItem(NAME_KEY, name),
  };
})();
