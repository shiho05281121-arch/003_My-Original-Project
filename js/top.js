(() => {
  let recipes = window.RecipeStore.all();
  const $ = (id) => document.getElementById(id);

  // 料理写真と料理名のカード。クリックで詳細ページへ移動する。
  function card(recipe) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'card';
    a.href = `recipe.html?id=${encodeURIComponent(recipe.id)}`;
    const img = document.createElement('img');
    img.src = recipe.photo;
    img.alt = ''; // 料理名が直後にあるため読み上げは省略
    const name = document.createElement('span');
    name.textContent = recipe.name;
    a.append(img, name);
    li.append(a);
    return li;
  }

  // --- ランダムで3件表示 ---
  // 選び直すのは、ページの更新と、ブラウザ（タブ）を開き直したときだけ。
  // 詳細ページなどから戻ったときは、同じ3件を同じ順で表示する。
  const FEATURED_KEY = 'recipe-app.featured';

  function pickRandom() { // Fisher–Yates
    const list = [...recipes];
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list.slice(0, 3);
  }

  function featuredRecipes() {
    const reloaded = performance.getEntriesByType('navigation')[0]?.type === 'reload';
    try {
      if (!reloaded) {
        const ids = JSON.parse(sessionStorage.getItem(FEATURED_KEY)) ?? [];
        const kept = ids.map((id) => recipes.find((r) => r.id === id)).filter(Boolean);
        if (kept.length === 3) return kept;
      }
      const picked = pickRandom();
      sessionStorage.setItem(FEATURED_KEY, JSON.stringify(picked.map((r) => r.id)));
      return picked;
    } catch {
      return pickRandom(); // 保存が使えない環境では毎回選ぶ
    }
  }

  const featured = $('featured');
  featured.append(...featuredRecipes().map(card));

  // スマートフォン用のスライド位置表示
  const slides = [...featured.children];
  const dots = slides.map((slide, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `${i + 1}枚目の写真を表示`);
    dot.addEventListener('click', () => {
      featured.scrollTo({ left: slide.offsetLeft - slides[0].offsetLeft, behavior: 'smooth' });
    });
    $('dots').append(dot);
    return dot;
  });
  function updateDots() {
    const current = Math.round(featured.scrollLeft / featured.clientWidth);
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === current)));
  }
  featured.addEventListener('scroll', updateDots, { passive: true });
  updateDots();

  // --- 検索と絞り込み ---
  const options = {
    type: ['食事', 'スイーツ'],
    genre: ['和食', '洋食', '中華'],
    level: ['初級', '中級', '上級'],
  };
  document.querySelectorAll('#filters fieldset').forEach((fieldset) => {
    for (const value of options[fieldset.dataset.key]) {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.value = value;
      const text = document.createElement('span');
      text.textContent = value;
      label.append(input, text);
      fieldset.append(label);
    }
  });

  // 同じ項目内はどれか一致（OR）、項目どうしは全て一致（AND）
  function search() {
    const words = $('keyword').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const selected = [...document.querySelectorAll('#filters fieldset')]
      .map((f) => [f.dataset.key, [...f.querySelectorAll('input:checked')].map((i) => i.value)])
      .filter(([, values]) => values.length);

    const active = words.length > 0 || selected.length > 0;
    $('results').hidden = !active;
    if (!active) return;

    const hits = recipes.filter((r) => {
      const text = [r.name, ...r.ingredients.map(([n]) => n)].join(' ').toLowerCase();
      return words.every((w) => text.includes(w))
        && selected.every(([key, values]) => values.includes(r[key]));
    });
    $('results-title').textContent = hits.length
      ? `検索結果 ${hits.length}件`
      : '条件に合うレシピがありません';
    $('results-list').replaceChildren(...hits.map(card));
  }

  $('search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    search();
    if (!$('results').hidden) $('results').scrollIntoView({ behavior: 'smooth' });
  });
  $('keyword').addEventListener('input', (e) => { if (!e.target.value) search(); });
  $('filters').addEventListener('change', search);
  $('filter-clear').addEventListener('click', () => {
    document.querySelectorAll('#filters input').forEach((i) => { i.checked = false; });
    search();
  });
  $('filter-toggle').addEventListener('click', (e) => {
    const open = $('filters').hidden;
    $('filters').hidden = !open;
    e.currentTarget.setAttribute('aria-expanded', String(open));
  });

  // --- お知らせ ---
  let timer;
  function toast(message) {
    $('toast').textContent = message;
    $('toast').classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => $('toast').classList.remove('show'), 2500);
  }

  // --- 体験用のログイン（認証はしない。本物のログインはデータベース導入時に作る） ---
  const LOGIN_KEY = 'recipe-app.loggedIn';
  const loggedIn = () => {
    try {
      return localStorage.getItem(LOGIN_KEY) === '1';
    } catch {
      return false;
    }
  };
  const showLogin = () => { $('login').textContent = loggedIn() ? 'ログアウト' : 'ログイン'; };

  // 表示中の写真と料理名を更新する（選ばれた3件は変えない）
  function refresh() {
    recipes = window.RecipeStore.all();
    featured.querySelectorAll('a').forEach((a) => {
      const id = new URL(a.href).searchParams.get('id');
      const recipe = recipes.find((r) => r.id === id);
      if (!recipe) return;
      a.querySelector('img').src = recipe.photo;
      a.querySelector('span').textContent = recipe.name;
    });
    search();
  }

  $('login').addEventListener('click', () => {
    try {
      if (loggedIn()) {
        localStorage.removeItem(LOGIN_KEY);
        toast('ログアウトしました');
      } else {
        window.RecipeStore.resetDemo(); // ログインすると仮のレシピが元に戻る
        localStorage.setItem(LOGIN_KEY, '1');
        refresh();
        toast('ログインしました（体験用）。仮のレシピを元に戻しました');
      }
    } catch {
      toast('ブラウザの保存が許可されていないため、ログインできません');
    }
    showLogin();
  });
  showLogin();
  window.addEventListener('pageshow', showLogin);

  // --- 未実装の機能 ---
  document.querySelectorAll('[data-soon]').forEach((button) => {
    button.addEventListener('click', () => toast(`「${button.dataset.soon}」は準備中です`));
  });
})();
