# かんたんレシピ管理アプリ（アプリ名は仮）

料理が苦手な方でも気軽に使えることを目指した、レシピ管理アプリです。
ポートフォリオ用の作品で、依頼元の「株式会社グリーンテーブル」は架空の会社です。

## 現在できること
- ランダムに選ばれた料理3件を写真と料理名で表示（スマートフォンはスライド、パソコンは横並び）
- 写真を選んでレシピ詳細（材料・分量・作り方）を表示
- 料理名・材料名でのキーワード検索
- すべてのレシピの一覧表示
- 種類（食事／スイーツ）・ジャンル・難しさでの絞り込み
- レシピの登録（必須は種類・写真・料理名・材料と分量・作り方。2行目以降の材料と工程は任意）
- 登録したレシピの編集と削除（削除前に確認を表示）
- お気に入りの登録と、自由な名前のカテゴリでの整理（マイページ）
- 設定（表示名の変更、ログイン・ログアウト）
- 体験用のログイン・ログアウト（仮のアカウント：`demo@example.com` / `recipe123`。ログインすると、仮のレシピ2件が元に戻る）

最初に表示されるレシピはサンプルデータです。編集・削除を試せるように、仮のレシピを2件、登録済みの状態で入れています。登録したレシピは**お使いのブラウザ内にだけ**保存され、他の端末や他の人には表示されません。ブラウザのサイトデータを削除すると消えます。

本物のログイン（利用者の認証）は未実装です。

## 使い方
公開ページ：https://shiho05281121-arch.github.io/003_My-Original-Project/

手元で動かす場合は、インストールもビルドも不要です。[index.html](index.html) をブラウザで開いてください。

## 使用技術
HTML / CSS / JavaScript（外部ライブラリなし）

## 工夫した点
- 料理の写真が主役になるよう、背景は淡いベージュ、文字はテラコッタと茶色に抑えた配色
- スライドはCSSのスクロールスナップで実装し、指の操作に自然に追従
- 画面幅768pxを境にスマートフォンとパソコンのレイアウトを切り替え

## フォルダ構成
```
├── index.html          トップページ
├── recipe.html         レシピ詳細ページ
├── list.html           レシピ一覧ページ
├── register.html       レシピの登録・編集ページ
├── manage.html         レシピの編集・削除ページ
├── mypage.html         マイページ
├── settings.html       設定ページ
├── login.html          ログインページ（体験用）
├── css/style.css       デザイン
├── js/data.js          サンプルレシピ
├── js/store.js         レシピの読み込みと保存
├── js/register.js      登録・編集ページの動作
├── js/manage.js        編集・削除ページの動作
├── js/mystore.js       お気に入りとカテゴリの保存
├── js/mypage.js        マイページの動作
├── js/settings.js      設定ページの動作
├── js/auth.js          体験用ログインと表示名
├── js/login.js         ログインページの動作
├── js/top.js           トップページの動作
├── js/list.js          一覧ページの動作
├── js/recipe.js        詳細ページの動作
├── images/             料理写真
└── docs/requirements.md  要件定義書
```

## ドキュメント
- [要件定義書](docs/requirements.md)

## 写真のクレジット
Wikimedia Commons の写真を、各ライセンスに従って使用しています（画面上では一部をトリミングして表示）。サンプルのレシピ内容は写真の投稿者とは関係ありません。

| 料理 | 作者 | ライセンス | 出典 |
|---|---|---|---|
| 焼きそば | 毒島みるく | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | [写真](https://commons.wikimedia.org/wiki/File:Sauce_fried_noodles_of_Gyoza-no-Manshu.jpg) |
| チキンのスパイスごはん | Haoreima | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | [写真](https://commons.wikimedia.org/wiki/File:Classical_Meitei_chicken_rice_dish_%E2%80%94_served_along_with_sauce_%E2%80%94_Traditional_Meetei_cuisine_of_Kangleipak_(Manipur).jpg) |
| 肉じゃが | Yumi Kimura | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | [写真](https://commons.wikimedia.org/wiki/File:Braised_pork_and_potatoes_(3089327692).jpg) |
| オムライス | Kanesue | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [写真](https://commons.wikimedia.org/wiki/File:Omurice_by_Taimeiken.jpg) |
| 味噌汁 | Douglas Perkins | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | [写真](https://commons.wikimedia.org/wiki/File:Miso_soup_overhead.jpg) |
| 焼き餃子 | nakashi | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | [写真](https://commons.wikimedia.org/wiki/File:Gyoza_(52769973678).jpg) |
| 麻婆豆腐 | Guilhem Vellut | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [写真](https://commons.wikimedia.org/wiki/File:Mapo_Tofu_@_For%C3%AAt_de_Bambous_@_Geneva_(49425279786).jpg) |
| カルボナーラ | Gerda Arendt | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) | [写真](https://commons.wikimedia.org/wiki/File:Kesselbach,_Spaghetti_alla_carbonara.jpg) |
| チャーハン | JIP | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [写真](https://commons.wikimedia.org/wiki/File:Fried_rice_at_restaurant_Long_Wall.jpg) |
| カスタードプリン | Oleg Yunakov | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [写真](https://commons.wikimedia.org/wiki/File:Cr%C3%A8me_Caramel.jpg) |
| クレープ | Auctor quaerendae | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [写真](https://commons.wikimedia.org/wiki/File:020260403_Zest_for_Rebellion.jpg) |
