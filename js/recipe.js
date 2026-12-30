(() => {
  const $ = (id) => document.getElementById(id);
  const el = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });

  const id = new URLSearchParams(location.search).get('id');
  const recipe = window.RECIPES.find((r) => r.id === id);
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

  const link = el('a', `写真: ${recipe.credit.author}（${recipe.credit.license}）`);
  link.href = recipe.credit.url;
  link.target = '_blank';
  link.rel = 'noopener';
  $('credit').append(link);

  $('recipe').hidden = false;
})();
