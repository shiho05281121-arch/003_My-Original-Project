// お気に入りと自作カテゴリの保存（今はブラウザ内）。
// 保存の形: { favorites: [レシピID], categories: [{ id, name, recipes: [レシピID] }] }
window.MyStore = (() => {
  const KEY = 'recipe-app.mypage';

  function load() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY));
      return {
        favorites: Array.isArray(data?.favorites) ? data.favorites : [],
        categories: Array.isArray(data?.categories) ? data.categories : [],
      };
    } catch {
      return { favorites: [], categories: [] };
    }
  }

  // 保存できない場合は例外を投げる
  function change(update) {
    const data = load();
    update(data);
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  const toggle = (list, id, on) => {
    const rest = list.filter((x) => x !== id);
    return on ? [...rest, id] : rest;
  };

  // 名前の確認。問題があればメッセージを返す
  function nameError(name, ownId) {
    if (!name) return 'カテゴリ名を入力してください';
    if (name.length > 30) return 'カテゴリ名は30文字以内にしてください';
    if (load().categories.some((c) => c.id !== ownId && c.name === name)) return '同じ名前のカテゴリがあります';
    return '';
  }

  return {
    load,
    nameError,
    setFavorite: (recipeId, on) => change((d) => { d.favorites = toggle(d.favorites, recipeId, on); }),
    addCategory: (name) => change((d) => {
      d.categories.push({ id: `cat-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`, name, recipes: [] });
    }),
    renameCategory: (id, name) => change((d) => {
      d.categories.filter((c) => c.id === id).forEach((c) => { c.name = name; });
    }),
    removeCategory: (id) => change((d) => { d.categories = d.categories.filter((c) => c.id !== id); }),
    setInCategory: (id, recipeId, on) => change((d) => {
      d.categories.filter((c) => c.id === id).forEach((c) => { c.recipes = toggle(c.recipes, recipeId, on); });
    }),
  };
})();
