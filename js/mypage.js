(() => {
  const $ = (id) => document.getElementById(id);
  const el = (tag, props = {}) => Object.assign(document.createElement(tag), props);

  function showText(id, text) {
    $(id).textContent = text;
    $(id).hidden = !text;
  }

  // 保存して画面を作り直す
  function save(action, done) {
    try {
      action();
    } catch {
      showText('message', '保存できませんでした。ブラウザの保存が許可されていない可能性があります');
      return false;
    }
    render();
    showText('message', done);
    return true;
  }

  function button(text, label, onClick, className = 'box small') {
    const b = el('button', { type: 'button', className, textContent: text });
    b.setAttribute('aria-label', label);
    b.addEventListener('click', onClick);
    return b;
  }

  function card(recipe, removeText, removeLabel, onRemove) {
    const li = el('li');
    const a = el('a', { className: 'card', href: `recipe.html?id=${encodeURIComponent(recipe.id)}` });
    a.append(el('img', { src: recipe.photo, alt: '' }), el('span', { textContent: recipe.name }));
    li.append(a, button(removeText, removeLabel, onRemove, 'link'));
    return li;
  }

  // お気に入りのレシピをカテゴリに追加する欄（1つのレシピを複数のカテゴリに追加できる）
  function adder(recipe, categories) {
    const form = el('form', { className: 'add-to-category' });
    const select = el('select');
    select.setAttribute('aria-label', `${recipe.name}を追加するカテゴリ`);
    // 追加済みのカテゴリは、分かるように表示して選べなくする
    const added = (c) => c.recipes.includes(recipe.id);
    let placeholder = categories.every(added) ? 'すべてのカテゴリに追加済み' : 'カテゴリを選ぶ';
    if (!categories.length) placeholder = '先にカテゴリを作成してください';
    select.append(new Option(placeholder, ''), ...categories.map((c) => {
      const option = new Option(added(c) ? `${c.name}（追加済み）` : c.name, c.id);
      option.disabled = added(c);
      return option;
    }));
    form.append(select, el('button', { type: 'submit', className: 'box small', textContent: '追加' }));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const category = categories.find((c) => c.id === select.value);
      if (!category) return;
      save(() => window.MyStore.setInCategory(category.id, recipe.id, true), `「${recipe.name}」を「${category.name}」に追加しました。`);
    });
    return form;
  }

  function rename(category) {
    const input = prompt('新しいカテゴリ名', category.name);
    if (input === null) return;
    const name = input.trim();
    const error = window.MyStore.nameError(name, category.id);
    if (error) {
      showText('message', error);
      return;
    }
    save(() => window.MyStore.renameCategory(category.id, name), 'カテゴリ名を変更しました。');
  }

  function remove(category) {
    if (!confirm(`カテゴリ「${category.name}」を削除しますか？\nレシピは削除されません。`)) return;
    save(() => window.MyStore.removeCategory(category.id), `カテゴリ「${category.name}」を削除しました。`);
  }

  function render() {
    const userName = window.Auth.name();
    $('title').textContent = userName ? `${userName}さんのマイページ` : 'マイページ';
    const { favorites, categories } = window.MyStore.load();
    const recipes = window.RecipeStore.all();
    // 削除されたレシピは表示しない
    const find = (ids) => ids.map((id) => recipes.find((r) => r.id === id)).filter(Boolean);

    const liked = find(favorites);
    $('favorites').replaceChildren(...liked.map((r) => {
      const li = card(r, 'お気に入りから外す', `${r.name}をお気に入りから外す`,
        () => save(() => window.MyStore.setFavorite(r.id, false), `「${r.name}」をお気に入りから外しました。`));
      // 写真と料理名のすぐ下に置く。カテゴリの有無や追加後も、常に表示する
      li.firstElementChild.after(adder(r, categories));
      return li;
    }));
    $('no-favorites').hidden = liked.length > 0;

    $('categories').replaceChildren(...categories.map((category) => {
      const box = el('section', { className: 'category' });
      const head = el('div', { className: 'category-head' });
      const actions = el('div', { className: 'actions' });
      actions.append(
        button('名前を変更', `${category.name}の名前を変更`, () => rename(category)),
        button('削除', `${category.name}を削除`, () => remove(category), 'box small danger'),
      );
      const items = find(category.recipes);
      head.append(el('h3', { textContent: `${category.name}（${items.length}件）` }), actions);

      const list = el('ul', { className: 'grid' });
      list.append(...items.map((r) => card(r, 'カテゴリから外す', `${r.name}を${category.name}から外す`,
        () => save(() => window.MyStore.setInCategory(category.id, r.id, false), `「${r.name}」をカテゴリから外しました。`))));
      box.append(head, items.length ? list : el('p', { textContent: 'レシピはまだありません。' }));
      return box;
    }));
    $('no-categories').hidden = categories.length > 0;
  }

  $('category-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('category-name').value.trim();
    const error = window.MyStore.nameError(name);
    showText('category-error', error);
    if (error) return;
    if (save(() => window.MyStore.addCategory(name), `カテゴリ「${name}」を作成しました。`)) $('category-name').value = '';
  });

  render();
  // ブラウザの「戻る」で表示したときも、最新の内容にする
  window.addEventListener('pageshow', (e) => { if (e.persisted) render(); });
})();
