# 試験対策ノート

古典力学・線形代数・微分積分学・物理数学の過去問、授業演習、公式をまとめて見る Web サイトです。
問題だけを先に表示し、「解答を見る」を押すと、その問題の直下に解答・途中式・解説が赤で出ます。

- 過去問は年度・試験区分別、授業演習・参考問題は単元・授業回別
- 検索、絞り込み、学習済みチェック（記録はそのブラウザの localStorage に保存）
- 元の PDF の閲覧、ダーク表示、PC・iPad・スマートフォン対応

構成は React・TypeScript・Vite・KaTeX です。サーバーは使いません。

## 動かす

Node.js 22 が必要です。

```sh
npm install
npm run dev        # 開発用サーバー
npm test           # 問題・公式データの検査と処理のテスト
npm run test:e2e   # 画面のテスト（初回だけ npx playwright install chromium）
npm run build      # dist/ に公開用ファイルを作る
```

## 問題を追加する

画面のコードは変えません。Markdown ファイルを1つ置けば、一覧・検索・進捗に自動で加わります。

### 1. PDF を取り込む

[poppler](https://poppler.freedesktop.org/)（`apt install poppler-utils` / `brew install poppler`）が必要です。

```sh
npm run pdf:import -- ~/Downloads/2024前期.pdf linear-algebra la-2024-first-final
```

- 科目 ID: `classical-mechanics` `linear-algebra` `calculus` `mathematical-physics`
- PDF は `public/pdfs/<科目ID>/<セットID>.pdf` に入ります。
- `work/<セットID>/` に、抽出した文字、ページ画像、問題データのひな形ができます（Git には入りません）。

数式は文字の抽出だけでは崩れます。必ずページ画像と見比べて書き起こしてください。

1つの PDF に複数の回や公式がまとまっていても構いません。PDF は1つだけ置き、回ごとに `.md` を分けて、それぞれから該当ページを指します。

### 2. 図を切り出す

位置と大きさをページに対する割合（%）で指定します。順に、ページ・左・上・幅・高さ・図の名前です。

```sh
npm run pdf:figure -- linear-algebra/la-2024-first-final.pdf 2 10 35 50 20 fig1
```

表示された1行を、図を入れたい位置に貼り、「図の説明」を書き換えます。

### 3. 問題データを書く

ひな形を埋め、`src/data/sets/<科目ID>/<セットID>.md` に置きます。

```markdown
---
subject: linear-algebra
category: past
year: 2024
exam: 前期期末試験
title: 線形代数 期末試験
pdf: 問題 | linear-algebra/la-2024-first-final.pdf | 1
pdf: 解答 | linear-algebra/la-2024-first-final.pdf | 5
answers: pdf
---

全問に共通する前文（なければ省略）

# 大問1 | 固有値 | 30点
行列 $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ について答えよ。

## (1)
固有値を求めよ。
@解答
$\lambda=1,3$
@途中式
$$(2-\lambda)^2-1=0$$
@解説
対称行列なので固有値は実数になる。

## (2)
$A$ を対角化せよ。
```

先頭の設定:

| 項目 | 内容 |
|---|---|
| `category` | `past`（過去問）か `exercise`（授業演習・参考問題） |
| `year` `exam` | 過去問の年度と試験区分（資料に年度がなければ `year` を省くと「年度不明」になる） |
| `kind` | 演習の種別。宿題・小テスト・授業演習・参考問題のどれか |
| `unit` `unitOrder` `session` | 演習の単元、単元の並び順、授業回（授業回はなければ省略） |
| `course` | 授業名（省略可） |
| `pdf` | 表示名、ファイル、ページを `\|` で区切る。何行でも書ける |
| `answers` | PDF にある解答は `pdf`、後から作った解答は `supplement`（画面にもその旨が出る） |

本文:

| 書き方 | 意味 |
|---|---|
| `# 番号 \| 分野 \| 補足` | 大問。小問は `##`、その下は `###`。分野と補足（配点・出題日など）は省略可 |
| `@解答` `@途中式` `@解説` | 直前の見出しの問題の解答。ボタンを押すまで表示されない |
| `@注記` | 問題と一緒に常に表示する注記（資料の訂正など） |
| `$...$` / `$$...$$` | 行内の数式 / 別行の数式 |
| `[[判読不能]]` `[[判読不能:3か8]]` | 読めない箇所の印 |
| `**...**` | 太字 |
| `![図の説明](ファイル "図1")` | 図。1行に単独で書く |
| 空行 | 段落の区切り。改行はそのまま改行になる |

数式の略記: `\dd`（微分の d）、`\eh` `\ih` `\jh` `\kh` `\rh`（ハット付きの太字 e, i, j, k, r）。

守ること:

- 問題文・数値・番号は PDF のとおりに写す。読めない箇所は推測で埋めず `[[判読不能]]` を使う。
- 公開した後は、ファイル名と問題の並び順を変えない。学習記録は「ファイル名と、上から何番目の問題か」で結び付いているため、途中に問題を足すと記録がずれる。足すときは末尾に置くか、`# 問2 | 分野 {#q9}` のように ID を固定する。

### 4. 確かめる

```sh
npm test
```

数式の誤り、`$` の閉じ忘れ、図や PDF の不足、ID の重複を検査します。問題文が PDF と合っているかは検査できないので、画面と PDF を見比べてください。

## 公式を追加する

`src/data/formulas/<科目ID>.ts` に、名前・式・変数の意味・成立条件を書きます。元の PDF がある単元に `source` を付けると、PDF へのリンクが出ます。

## 表示確認用サンプル

`src/data/samples/` は画面のテストで使う見本で、実際の試験問題ではありません。公開サイトには出ません（`src/config.ts` の `SHOW_SAMPLES`）。

## 公開する（GitHub Pages）

1. リポジトリの **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選びます（最初の1回だけ）。
2. `main` に push すると、テストに通ったものだけが公開されます（`.github/workflows/deploy.yml`）。
3. URL は `https://<ユーザー名>.github.io/<リポジトリ名>/` です。

`dist/` は相対パスで動くので、Cloudflare Pages や Netlify でも、ビルドコマンドを `npm run build`、出力先を `dist` にすれば公開できます。

**公開範囲に注意:** GitHub の無料プランで Pages を使うには、リポジトリを公開にする必要があります。PDF も問題文も誰でも見られます。検索エンジンに載りにくくする指定は入れてありますが、閲覧の制限にはなりません。試験問題や授業資料は、配布してよいものか確認してから追加してください。
