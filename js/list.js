(() => {
  const $ = (id) => document.getElementById(id);

  function card(recipe) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'card';
    a.href = `recipe.html?id=${encodeURIComponent(recipe.id)}`;
    const img = document.createElement('img');
    img.src = recipe.photo;
    img.alt = ''; // 料理名が直後にあるため読み上げは省略
    img.loading = 'lazy';
    const name = document.createElement('span');
    name.textContent = recipe.name;
    a.append(img, name);
    li.append(a);
    return li;
  }

  function render() {
    const recipes = window.RecipeStore.all();
    $('count').textContent = `全${recipes.length}件`;
    $('recipe-list').replaceChildren(...recipes.map(card));
  }

  render();
  // ブラウザの「戻る」で表示したときも、最新の内容にする
  window.addEventListener('pageshow', (e) => { if (e.persisted) render(); });
})();
