(() => {
  const $ = (id) => document.getElementById(id);
  const el = (tag, props) => Object.assign(document.createElement(tag), props);

  function showMessage(text) {
    $('message').textContent = text;
    $('message').hidden = !text;
  }

  function remove(recipe) {
    if (!confirm(`「${recipe.name}」を削除しますか？\n削除すると元に戻せません。`)) return;
    try {
      window.RecipeStore.remove(recipe.id);
    } catch {
      showMessage('削除できませんでした。ブラウザの保存が許可されていない可能性があります');
      return;
    }
    render();
    showMessage(`「${recipe.name}」を削除しました。`);
  }

  function item(recipe) {
    const detail = `recipe.html?id=${encodeURIComponent(recipe.id)}`;
    const li = el('li', {});
    const link = el('a', { href: detail, className: 'own-recipe' });
    link.append(el('img', { src: recipe.photo, alt: '' }), el('span', { textContent: recipe.name }));

    const actions = el('div', { className: 'actions' });
    const edit = el('a', { href: `register.html?id=${encodeURIComponent(recipe.id)}`, className: 'box', textContent: '編集' });
    edit.setAttribute('aria-label', `${recipe.name}を編集`);
    const del = el('button', { type: 'button', className: 'box danger', textContent: '削除' });
    del.setAttribute('aria-label', `${recipe.name}を削除`);
    del.addEventListener('click', () => remove(recipe));
    actions.append(edit, del);

    li.append(link, actions);
    return li;
  }

  function render() {
    const list = window.RecipeStore.own();
    $('own-list').replaceChildren(...list.map(item));
    $('empty').hidden = list.length > 0;
  }

  render();
  // ブラウザの「戻る」で表示したときも、最新の内容にする
  window.addEventListener('pageshow', (e) => { if (e.persisted) render(); });
})();
