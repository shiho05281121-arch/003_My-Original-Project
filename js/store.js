// レシピの読み込みと保存。
// 今はブラウザ内（localStorage）に保存する。データベース導入時はこのファイルを差し替える。
window.RecipeStore = (() => {
  const KEY = 'recipe-app.recipes';

  function saved() {
    try {
      const list = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(list) ? list : [];
    } catch {
      return []; // 保存が使えない、または壊れている場合はサンプルのみ表示
    }
  }

  return {
    all: () => [...saved(), ...window.RECIPES],
    // 保存できない場合（容量不足など）は例外を投げる
    add: (recipe) => localStorage.setItem(KEY, JSON.stringify([recipe, ...saved()])),
  };
})();
