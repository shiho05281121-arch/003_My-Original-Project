(() => {
  const MAX_FILE_SIZE = 10 * 1024 * 1024;
  const MAX_EDGE = 960;
  const $ = (id) => document.getElementById(id);
  const form = $('register-form');
  // URLに id があれば編集、なければ新規登録
  const editId = new URLSearchParams(location.search).get('id');
  const original = editId ? window.RecipeStore.own().find((r) => r.id === editId) : null;
  let photo = '';       // 縮小済みの写真（data URL）
  let photoRequest = 0; // 写真を選び直したとき、古い読み込み結果を捨てる
  let dirty = false;

  function showError(id, message) {
    $(id).textContent = message;
    $(id).hidden = !message;
  }

  // --- 材料・工程の入力欄 ---
  function input(label, placeholder, tag = 'input') {
    const el = document.createElement(tag);
    el.setAttribute('aria-label', label);
    el.placeholder = placeholder;
    return el;
  }

  function addRow(list, fields) {
    const li = document.createElement('li');
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove';
    remove.textContent = '×';
    remove.setAttribute('aria-label', 'この行を削除');
    remove.addEventListener('click', () => {
      li.remove();
      dirty = true;
    });
    // 1行目は必須のため削除できない（追加した行は任意）
    if (!$(list).children.length) {
      remove.style.visibility = 'hidden';
      fields.forEach((field) => field.setAttribute('aria-required', 'true'));
    }
    const body = document.createElement('div');
    body.append(...fields);
    li.append(body, remove);
    $(list).append(li);
    return fields[0];
  }

  const addIngredient = () => addRow('ingredient-rows', [input('材料名', '材料（例：卵）'), input('分量', '例：2個')]);
  const addStep = () => addRow('step-rows', [input('作り方', '例：野菜を食べやすい大きさに切る。', 'textarea')]);
  $('add-ingredient').addEventListener('click', () => addIngredient().focus());
  $('add-step').addEventListener('click', () => addStep().focus());

  function showPhoto(src) {
    photo = src;
    $('preview').src = src;
    $('preview').hidden = false;
  }

  // --- 編集する内容を入力欄に入れる ---
  if (original) {
    document.title = 'レシピの編集｜アプリ名（仮）';
    $('page-title').textContent = 'レシピの編集';
    $('submit').textContent = '変更を保存する';
    $('photo-hint').hidden = false;
    for (const key of ['type', 'genre', 'level']) form.elements[key].value = original[key];
    $('name').value = original.name;
    showPhoto(original.photo);
    for (const [name, amount] of original.ingredients) {
      const first = addIngredient();
      first.value = name;
      first.nextElementSibling.value = amount;
    }
    for (const step of original.steps) addStep().value = step;
  } else if (editId) {
    $('page-title').textContent = 'レシピの編集';
    $('not-found').hidden = false;
    form.hidden = true;
  }
  if (!$('ingredient-rows').children.length) addIngredient();
  if (!$('step-rows').children.length) addStep();

  // --- 写真 ---
  // 保存容量を抑えるため、長い辺を960pxまで縮小してJPEGにする
  async function shrink(file) {
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const scale = Math.min(1, MAX_EDGE / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const context = canvas.getContext('2d');
      context.fillStyle = '#fff'; // 透過部分が黒くならないようにする
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/jpeg', 0.8);
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  $('photo').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    const request = ++photoRequest;
    photo = '';
    $('preview').hidden = true;
    showError('photo-error', '');
    // 編集中は、選び直しをやめた・失敗した場合に元の写真へ戻す
    const restore = () => { if (original) showPhoto(original.photo); };
    if (!file) return restore();

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      showError('photo-error', 'JPEG・PNG・WebP の写真を選んでください');
      restore();
    } else if (file.size > MAX_FILE_SIZE) {
      showError('photo-error', '10MB以下の写真を選んでください');
      restore();
    } else {
      try {
        const result = await shrink(file);
        if (request !== photoRequest) return;
        showPhoto(result);
      } catch {
        if (request !== photoRequest) return;
        showError('photo-error', '写真を読み込めませんでした。別の写真を選んでください');
        restore();
      }
    }
  });

  // --- 登録 ---
  // 入力中のEnterキーで、意図せず登録されないようにする
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') e.preventDefault();
  });
  form.addEventListener('input', () => { dirty = true; });
  form.addEventListener('click', (e) => { if (e.target.closest('.remove, #add-ingredient, #add-step')) dirty = true; });
  window.addEventListener('beforeunload', (e) => { if (dirty) e.preventDefault(); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = $('name').value.trim();

    showError('type-error', data.get('type') ? '' : '食事かスイーツを選んでください');
    if (!photo && $('photo-error').hidden) showError('photo-error', '完成した料理の写真を選んでください');
    showError('name-error', name ? '' : '料理名を入力してください');
    const firstIngredient = [...$('ingredient-rows').querySelector('li').querySelectorAll('input')];
    const emptyIngredient = firstIngredient.find((el) => !el.value.trim());
    const firstStep = $('step-rows').querySelector('textarea');
    const emptyStep = !firstStep.value.trim();
    showError('ingredient-error', emptyIngredient ? '1つ目の材料名と分量を入力してください' : '');
    showError('step-error', emptyStep ? '1つ目の作り方を入力してください' : '');
    showError('form-error', '');

    const invalid = [
      !data.get('type') && form.querySelector('input[name="type"]'),
      !photo && $('photo'),
      !name && $('name'),
      emptyIngredient,
      emptyStep && firstStep,
    ].find(Boolean);
    if (invalid) {
      invalid.focus();
      return;
    }

    const values = (row) => [...row.querySelectorAll('input, textarea')].map((el) => el.value.trim());
    const recipe = {
      id: original ? original.id : `user-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      photo,
      type: data.get('type'),
      genre: data.get('genre'),
      level: data.get('level'),
      // 空欄の行は保存しない
      ingredients: [...$('ingredient-rows').children].map(values).filter(([n]) => n),
      steps: [...$('step-rows').children].map((row) => values(row)[0]).filter(Boolean),
    };

    // 材料名がなく分量だけの行は、気づかずに消えないように知らせる
    if ([...$('ingredient-rows').children].map(values).some(([n, amount]) => !n && amount)) {
      showError('form-error', '分量だけが入力された行があります。材料名を入力してください');
      return;
    }

    try {
      window.RecipeStore[original ? 'update' : 'add'](recipe);
    } catch {
      showError('form-error', '保存できませんでした。ブラウザの保存容量がいっぱいか、保存が許可されていないか、このレシピが削除された可能性があります');
      return;
    }
    dirty = false;
    location.href = `recipe.html?id=${recipe.id}&${original ? 'updated' : 'new'}=1`;
  });
})();
