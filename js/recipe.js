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

  $('recipe').hidden = false;
})();
