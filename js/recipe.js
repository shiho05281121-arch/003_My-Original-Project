(() => {
  const $ = (id) => document.getElementById(id);
  const el = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });

  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const recipe = window.RecipeStore.all().find((r) => r.id === id);
  if (!recipe) {
    $('not-found').hidden = false;
    return;
  }

  document.title = `${recipe.name}｜アプリ名（仮）`;
  $('photo').src = recipe.photo;
  $('photo').alt = recipe.name;
  $('name').textContent = recipe.name;
  $('tags').append(...[recipe.type, recipe.genre, recipe.level].filter(Boolean).map((t) => el('li', t)));
  for (const [name, amount] of recipe.ingredients) {
    const row = document.createElement('div');
    row.append(el('dt', name), el('dd', amount));
    $('ingredients').append(row);
  }
  $('steps').append(...recipe.steps.map((s) => el('li', s)));

  // 任意項目が未入力の場合は、見出しごと表示しない
  $('ingredients-section').hidden = !recipe.ingredients.length;
  $('steps-section').hidden = !recipe.steps.length;

  // クレジットはサンプル写真のみ
  if (recipe.credit) {
    const link = el('a', `写真: ${recipe.credit.author}（${recipe.credit.license}）`);
    link.href = recipe.credit.url;
    link.target = '_blank';
    link.rel = 'noopener';
    $('credit').append(link);
  }
  if (params.has('updated')) $('registered').textContent = '変更を保存しました。';
  $('registered').hidden = !params.has('new') && !params.has('updated');

  if (window.RecipeStore.own().some((r) => r.id === recipe.id)) {
    $('edit-link').href = `register.html?id=${encodeURIComponent(recipe.id)}`;
    $('edit-link').hidden = false;
  }

  // --- お気に入り（マイカテゴリへの追加はマイページで行う） ---
  function save(action) {
    try {
      action();
      $('save-error').hidden = true;
    } catch {
      $('save-error').textContent = '保存できませんでした。ブラウザの保存が許可されていない可能性があります';
      $('save-error').hidden = false;
    }
    renderMine();
  }

  function renderMine() {
    const { favorites } = window.MyStore.load();
    const liked = favorites.includes(recipe.id);
    $('favorite').textContent = liked ? '★ お気に入り登録済み' : '☆ お気に入りに追加';
    $('favorite').setAttribute('aria-pressed', String(liked));
  }

  $('favorite').addEventListener('click', () => {
    const liked = window.MyStore.load().favorites.includes(recipe.id);
    // お気に入りの登録はログインが必要（解除はログアウト中でもできる）
    if (!liked && !window.Auth.loggedIn()) {
      $('login-required').hidden = false;
      return;
    }
    $('login-required').hidden = true;
    save(() => window.MyStore.setFavorite(recipe.id, !liked));
  });
  renderMine();
  $('login-link').href = `login.html?from=recipe&id=${encodeURIComponent(recipe.id)}`;
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    renderMine();
    if (window.Auth.loggedIn()) $('login-required').hidden = true;
  });

  $('recipe').hidden = false;
})();
