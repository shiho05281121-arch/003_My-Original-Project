// レシピの読み込みと保存。
// 今はブラウザ内（localStorage）に保存する。データベース導入時はこのファイルを差し替える。
window.RecipeStore = (() => {
  const KEY = 'recipe-app.recipes';
  const SEEDED_KEY = 'recipe-app.seeded';

  function saved() {
    try {
      const list = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(list) ? list : [];
    } catch {
      return []; // 保存が使えない、または壊れている場合はサンプルのみ表示
    }
  }

  const write = (list) => localStorage.setItem(KEY, JSON.stringify(list));

  // 仮のレシピは最初の1回だけ入れる（削除した後に復活しないようにする）
  try {
    if (!localStorage.getItem(SEEDED_KEY)) {
      write([...saved(), ...window.DEMO_RECIPES]);
      localStorage.setItem(SEEDED_KEY, '1');
    }
  } catch {
    // 保存が使えない環境では、仮のレシピは表示しない
  }

  return {
    own: saved, // このブラウザで登録したレシピ（編集・削除できるのはこれだけ）
    all: () => [...saved(), ...window.RECIPES],
    // 仮のレシピを最初の状態に戻す。自分で登録したレシピはそのまま残す
    resetDemo: () => {
      const demoIds = window.DEMO_RECIPES.map((r) => r.id);
      write([...saved().filter((r) => !demoIds.includes(r.id)), ...window.DEMO_RECIPES]);
    },
    // 以下は保存できない場合（容量不足など）に例外を投げる
    add: (recipe) => write([recipe, ...saved()]),
    update: (recipe) => {
      const list = saved();
      const index = list.findIndex((r) => r.id === recipe.id);
      if (index < 0) throw new Error('not found');
      list[index] = recipe;
      write(list);
    },
    remove: (id) => write(saved().filter((r) => r.id !== id)),
  };
})();
