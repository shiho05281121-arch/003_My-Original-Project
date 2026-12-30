// サンプルレシピ。登録機能を作るまでの仮データ。
// 必須項目: type（スイーツ / 食事）・name・photo。genre と level は任意。
const COMMONS = 'https://commons.wikimedia.org/wiki/';

window.RECIPES = [
  {
    id: 'nikujaga', name: '肉じゃが', photo: 'images/nikujaga.jpg',
    type: '食事', genre: '和食', level: '初級',
    ingredients: [['牛こま切れ肉', '200g'], ['じゃがいも', '3個'], ['にんじん', '1本'], ['玉ねぎ', '1個'], ['しょうゆ・みりん・酒', '各大さじ3'], ['砂糖', '大さじ1'], ['水', '300ml']],
    steps: ['野菜と肉を食べやすい大きさに切る。', '鍋で肉を炒め、色が変わったら野菜を加えて炒める。', '水と調味料を加え、ふたをして弱めの中火で15分煮る。'],
    credit: { author: 'Yumi Kimura', license: 'CC BY-SA 2.0', url: COMMONS + 'File:Braised_pork_and_potatoes_(3089327692).jpg' },
  },
  {
    id: 'omurice', name: 'オムライス', photo: 'images/omurice.jpg',
    type: '食事', genre: '洋食', level: '中級',
    ingredients: [['ごはん', '茶碗2杯'], ['鶏もも肉', '100g'], ['玉ねぎ', '1/2個'], ['卵', '4個'], ['ケチャップ', '大さじ4'], ['バター', '20g']],
    steps: ['鶏肉と玉ねぎを小さく切って炒める。', 'ごはんとケチャップを加えて炒め合わせる。', '溶いた卵をバターで半熟に焼き、ごはんを包む。'],
    credit: { author: 'Kanesue', license: 'CC BY 2.0', url: COMMONS + 'File:Omurice_by_Taimeiken.jpg' },
  },
  {
    id: 'misoshiru', name: '豆腐とわかめの味噌汁', photo: 'images/misoshiru.jpg',
    type: '食事', genre: '和食', level: '初級',
    ingredients: [['豆腐', '150g'], ['乾燥わかめ', '大さじ1'], ['だし汁', '400ml'], ['味噌', '大さじ2']],
    steps: ['だし汁を温め、切った豆腐とわかめを入れる。', '火を弱め、味噌を溶き入れる。沸騰する直前に火を止める。'],
    credit: { author: 'Douglas Perkins', license: 'CC0', url: COMMONS + 'File:Miso_soup_overhead.jpg' },
  },
  {
    id: 'gyoza', name: '焼き餃子', photo: 'images/gyoza.jpg',
    type: '食事', genre: '中華', level: '中級',
    ingredients: [['豚ひき肉', '150g'], ['キャベツ', '200g'], ['にら', '1/2束'], ['餃子の皮', '24枚'], ['しょうゆ・ごま油', '各大さじ1']],
    steps: ['刻んだ野菜とひき肉、調味料をよく混ぜる。', '皮で包む。', 'フライパンに並べて焼き色を付け、水を加えてふたをし、蒸し焼きにする。'],
    credit: { author: 'nakashi', license: 'CC BY-SA 2.0', url: COMMONS + 'File:Gyoza_(52769973678).jpg' },
  },
  {
    id: 'mapo', name: '麻婆豆腐', photo: 'images/mapo.jpg',
    type: '食事', genre: '中華', level: '中級',
    ingredients: [['豆腐', '1丁'], ['豚ひき肉', '100g'], ['長ねぎ', '1/2本'], ['豆板醤・甜麺醤', '各小さじ2'], ['鶏がらスープ', '150ml'], ['水溶き片栗粉', '大さじ2']],
    steps: ['ひき肉を炒め、豆板醤と甜麺醤を加えて香りを出す。', 'スープと角切りにした豆腐を加えて3分煮る。', '刻んだねぎを加え、水溶き片栗粉でとろみを付ける。'],
    credit: { author: 'Guilhem Vellut', license: 'CC BY 2.0', url: COMMONS + 'File:Mapo_Tofu_@_For%C3%AAt_de_Bambous_@_Geneva_(49425279786).jpg' },
  },
  {
    id: 'carbonara', name: 'カルボナーラ', photo: 'images/carbonara.jpg',
    type: '食事', genre: '洋食', level: '上級',
    ingredients: [['スパゲッティ', '200g'], ['ベーコン', '80g'], ['卵黄', '3個'], ['粉チーズ', '大さじ4'], ['黒こしょう', '少々']],
    steps: ['スパゲッティを表示時間どおりにゆでる。', 'ベーコンを炒める。卵黄と粉チーズは混ぜておく。', '火を止めてから麺・ベーコン・卵液を手早く和え、黒こしょうを振る。'],
    credit: { author: 'Gerda Arendt', license: 'CC0', url: COMMONS + 'File:Kesselbach,_Spaghetti_alla_carbonara.jpg' },
  },
  {
    id: 'friedrice', name: 'チャーハン', photo: 'images/friedrice.jpg',
    type: '食事', genre: '中華', level: '初級',
    ingredients: [['ごはん', '茶碗2杯'], ['卵', '2個'], ['にんじん・グリーンピース', '各50g'], ['鶏がらスープの素', '小さじ2'], ['しょうゆ', '小さじ1']],
    steps: ['溶き卵を炒め、半熟のうちにごはんを加える。', '刻んだ野菜を加えて炒める。', '調味料で味を整える。'],
    credit: { author: 'JIP', license: 'CC BY-SA 4.0', url: COMMONS + 'File:Fried_rice_at_restaurant_Long_Wall.jpg' },
  },
  {
    id: 'pudding', name: 'カスタードプリン', photo: 'images/pudding.jpg',
    type: 'スイーツ', genre: '洋食', level: '中級',
    ingredients: [['卵', '3個'], ['牛乳', '300ml'], ['砂糖', '60g'], ['カラメル用の砂糖', '40g']],
    steps: ['カラメルを作り、型に流す。', '卵・砂糖・温めた牛乳を混ぜ、こして型に注ぐ。', '弱火で15分ほど蒸し、冷蔵庫で冷やす。'],
    credit: { author: 'Oleg Yunakov', license: 'CC BY-SA 4.0', url: COMMONS + 'File:Cr%C3%A8me_Caramel.jpg' },
  },
  {
    id: 'crepe', name: 'ベリーソースのクレープ', photo: 'images/crepe.jpg',
    type: 'スイーツ', genre: '洋食', level: '初級',
    ingredients: [['薄力粉', '100g'], ['卵', '2個'], ['牛乳', '250ml'], ['砂糖', '大さじ1'], ['ベリージャム', '適量']],
    steps: ['薄力粉・卵・牛乳・砂糖を混ぜる。', 'フライパンで薄く焼く。', '巻いてジャムをかける。'],
    credit: { author: 'Auctor quaerendae', license: 'CC BY-SA 4.0', url: COMMONS + 'File:020260403_Zest_for_Rebellion.jpg' },
  },
];

// 編集・削除を試すための仮のレシピ。最初の1回だけ「自分で登録したレシピ」として保存する。
window.DEMO_RECIPES = [
  {
    id: 'demo-yakisoba', name: '焼きそば', photo: 'images/yakisoba.jpg',
    type: '食事', genre: '中華', level: '初級',
    ingredients: [['焼きそば麺', '2玉'], ['豚こま切れ肉', '100g'], ['キャベツ', '3枚'], ['にんじん', '1/3本'], ['焼きそばソース', '大さじ4']],
    steps: ['肉と野菜を食べやすい大きさに切る。', 'フライパンで肉と野菜を炒める。', '麺と水少々を加えてほぐし、ソースをからめる。'],
  },
  {
    id: 'demo-spicerice', name: 'チキンのスパイスごはん', photo: 'images/spicerice.jpg',
    type: '食事', genre: '', level: '中級',
    ingredients: [['米', '2合'], ['鶏もも肉', '250g'], ['玉ねぎ', '1個'], ['カレー粉', '大さじ1'], ['塩', '小さじ1']],
    steps: ['鶏肉にカレー粉と塩をもみ込む。', '玉ねぎと鶏肉を炒める。', '研いだ米と水を加えて炊飯器で炊く。'],
  },
];
