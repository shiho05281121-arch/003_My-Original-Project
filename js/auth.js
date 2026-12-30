// 体験用のログインと表示名（認証はしない。本物のログインはデータベース導入時に作る）
window.Auth = (() => {
  const LOGIN_KEY = 'recipe-app.loggedIn';
  const NAME_KEY = 'recipe-app.name';

  function read(key) {
    try {
      return localStorage.getItem(key) ?? '';
    } catch {
      return '';
    }
  }

  return {
    loggedIn: () => read(LOGIN_KEY) === '1',
    name: () => read(NAME_KEY),
    // 以下は保存できない場合に例外を投げる
    login: () => {
      window.RecipeStore.resetDemo(); // ログインすると仮のレシピが元に戻る
      localStorage.setItem(LOGIN_KEY, '1');
    },
    logout: () => localStorage.removeItem(LOGIN_KEY),
    setName: (name) => localStorage.setItem(NAME_KEY, name),
  };
})();
