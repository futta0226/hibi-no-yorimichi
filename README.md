# 日々の寄り道

音楽、旅、読んだ本、ふと浮かんだ一句。文章は日記に、日付だけでも覚えておきたい出来事は活動ログに残す、静的な個人サイトです。日付は執筆日ではなく、後で振り返りたい日を選べます。

- **文章を書く** → [日記を追加する](#日記を追加する)
- **一行だけ残す** → [活動ログを追加する](#活動ログを追加する)
- **名前や自己紹介を直す** → [プロフィール](src/data/profile.ts)
- **作った経緯を読む** → [制作記録](docs/DEVLOG.md)

## 最初に手元で開く

[Node.js](https://nodejs.org/ja/download) 24 系（LTS）を使います。ZIP を展開し、VS Code で `package.json` が見えるフォルダーを開いて「ターミナル → 新しいターミナル」を選びます。Windows のコマンドプロンプトと WSL で同じコマンドを使えます。WSL では Node.js も WSL 内に入れ、インストールから起動まで同じ環境で実行してください。Windows の PowerShell で「スクリプトの実行が無効」と出たら、以下の `npm` を `npm.cmd` に置き換えます。

```sh
node -v
npm ci
npm run dev
```

1. `node -v` の表示が `v24.` で始まるか確認します。
2. `npm ci` は `package-lock.json` に記録した依存関係を入れます。初回と依存関係が変わったときに行います。
3. `npm run dev` で開発サーバーが起動します。ブラウザーでターミナルの `Local` の URL（通常は <http://localhost:4321/>）を開きます。編集を保存すると表示が更新されます。終了は `Ctrl+C`。次回は `npm run dev` だけで始められます。

この手順ではインターネットには公開されません。書き上げてから、次のコマンドで公開用の仕上がりを確認します。

```sh
npm run build
npm run preview
```

`build` は公開用の HTML・CSS などを `dist/` に生成し、`preview` はその完成版をローカルで配信します。表示された URL で日記、タグ、前後の記事、振り返りを順に開きます。編集後に完成版を見直すときは、サーバーを止めてから再度ビルドします。**`dist/` は上書きされるため直接編集しません。**

## 日記を追加する

[src/content/diary/](src/content/diary/) の直下に、例えば `2027-01-16-after-the-concert.md` を作って次を貼り付けます。ファイル名には半角英小文字・数字・ハイフンを使い、他の記事と重ならない名前にしてください。この記事のパスは `/diary/2027-01-16-after-the-concert/` です。

```md
---
title: "最後の和音のあと"
date: "2027-01-16"
tags: ["音楽", "日記"]
description: "拍手が始まる前の、ほんの一瞬のこと。"
draft: false
---

弓を下ろしても、音がまだ少しだけ残っていた。

## 忘れたくないこと

客席のいちばん奥から届いた、最初のひとつの拍手。
```

- 先頭の `---` で挟んだ部分が記事情報です。`title`（題名）、`date`（日付）、`tags`（タグ）を変更します。日付は半角の `"YYYY-MM-DD"` 形式で、月日が一桁なら 0 を付けます。タグの表記が違うと別の分類になります。
- `description` を省略すると、本文の最初の段落が紹介文に使われます。`tags` を省くとタグなしになります。
- `draft: true` は手元でも公開版でも表示しない印です。省略時は `false` です。**未来の日付を書いても予約投稿にはなりません。** 掲載前の公開可否は日付ではなく `draft` で決まります。
- その下が本文です。段落は空行で区切り、小見出しは `##` から始めます。記事の題名は自動で載るので、本文に重ねて書く必要はありません。
- 普段は `.md` で十分です。コンポーネントを使いたいときは同じ記事情報で `.mdx` にできます。MDX はコードを実行できるため、信頼できる内容だけを使います。

保存すると、新着・一覧・前後の記事・タグ別ページ・年と月の一覧が同じ記事情報から組み直されます。古い日の記事も該当する年と月に入り、同じ日ならファイル名順に並びます。公開後にファイル名を変えると URL も変わるので注意しましょう。

記事が出ないときは、拡張子が `.md.txt` になっていないか、`draft` が `true` のままではないかを確認します。ビルドで記事情報のエラーが出るときは、先頭と末尾の `---`、日付、コロンの直後の半角スペースを見直してください。

## 活動ログを追加する

[src/data/log.ts](src/data/log.ts) を開き、先頭にある `= [` のすぐ下に、次のような行を足します。最後のカンマも含めてください。

```ts
{ date: '2027-01-16', text: '冬の演奏会でヴァイオリンを弾いた。' },
```

`date` は出来事の日、`text` は一行のメモです。日付の新しい順に自動で並びます。日記とは別に「振り返り」に載ります。演奏会や旅行に限らず、制作物の完成日も記録できます。

## サイトを自分用にする

- [src/data/profile.ts](src/data/profile.ts) の `siteTitle` はサイト名、`name` は表示名です。トップの見出しと一言は `headline`・`intro`、自己紹介ページの本文・関心分野・サイト説明は `story`・`interests`・`about` を書き換えます。
- サンプル記事と活動ログは架空の例です。公開前に、自分の記録に差し替えるか不要なものを取り除いてください。
- **公開リポジトリでは下書きの原文やコミット履歴も読めます。** `draft: true` はアクセス制限ではありません。非公開の日記・個人の連絡先・未公開の旅行日程・秘密鍵などは、このプロジェクトの外に保管してください。

## GitHub Pages で公開する

公開を希望するときだけ行います。ローカルでの閲覧に GitHub は必要ありません。

1. [Git](https://git-scm.com/downloads) を用意し、GitHub で空のリポジトリを作ります。例：`hibi-no-yorimichi`。作成時に README やライセンスは追加しません。GitHub Free の場合は公開リポジトリを使います。
2. リポジトリの **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選びます。ワークフローは [deploy.yml](.github/workflows/deploy.yml) を同梱しているので、テンプレートの追加は不要です。
3. ローカルで次を順に実行します。`YOUR-NAME` は GitHub ユーザー名に、リポジトリ名は作成したものに変更します。`git status` の時点で、第三者に見せてよいファイルだけが含まれているか確認してください。

```sh
git init -b main
git add .
git status
git commit -m "日記サイトを作成"
git remote add origin https://github.com/YOUR-NAME/hibi-no-yorimichi.git
git push -u origin main
```

最初の 3 行で Git の管理を始めてファイルを確認し、次の 2 行で記録と接続先の登録を行います。最後の行で GitHub に送ります。最初の利用時は Git のユーザー名・メールアドレスの設定や GitHub へのサインインが必要なことがあります。

4. **Actions** で処理が成功したら **Settings → Pages** の URL を開きます。初回の送信前に Pages を設定できない場合は、送信後に手順 2 を行い、Actions から失敗した処理を再実行します。

標準の GitHub Pages では、ワークフローが `SITE_URL`（ドメイン）と `BASE_PATH`（ドメイン以下の設置先）を設定します。`astro.config.mjs` の書き換えは不要です。

| リポジトリ名の例 | 公開先の例 |
| --- | --- |
| `hibi-no-yorimichi` | `https://YOUR-NAME.github.io/hibi-no-yorimichi/` |
| `YOUR-NAME.github.io` | `https://YOUR-NAME.github.io/` |

新しい記録を公開するときは、ローカルで確認してから次を実行します。変更内容に合わせて登録対象と記録のメッセージを変えてください。

```sh
git add src/content/diary src/data/log.ts
git status
git commit -m "日記と活動ログを更新"
git push
```

`main` に変更が届くと GitHub Actions が再ビルドして公開します。公開画面で CSS だけ読み込めないときは、Pages の URL が上の表と一致するか、追加したリンクや画像が `/` 始まりで設置先を無視していないかを確認します。

### 旅先から一記事だけ更新したいとき

GitHub のブラウザー画面でも記事を追加できます。リポジトリ内の `src/content/diary/` で **Add file → Create new file** を選び、ファイル名と上のテンプレートを入力します。**Commit changes** で `main` に反映すると、そのまま再公開が始まります。次に PC で作業する前に、未保存の変更がない状態で `git pull --ff-only` を実行し、旅先で追加した記事を取り込んでください。

## どこに何があるか

```text
hibi-no-yorimichi/
├─ src/
│  ├─ content/diary/    日記の原稿（.md と .mdx）
│  ├─ content.config.ts 記事情報の形式を検査
│  ├─ data/
│  │  ├─ profile.ts     自己紹介と関心分野
│  │  └─ log.ts         活動ログ
│  ├─ pages/
│  │  ├─ index.astro    トップ
│  │  ├─ diary/         一覧と個別記事
│  │  ├─ tags/          タグ別一覧
│  │  ├─ archive.astro  振り返り
│  │  └─ about.astro    自己紹介
│  ├─ layouts/          ページの共通部分
│  ├─ components/       複数のページで使う表示部品
│  ├─ lib/              日付やリンクなどの共通処理
│  └─ styles/           字体、行間、配色、画面幅ごとの調整
├─ public/              そのまま配信するファイル
├─ .github/workflows/deploy.yml  GitHub Pages への自動公開
├─ astro.config.mjs     公開先の設定と MDX 対応
├─ .nvmrc               Node.js の推奨バージョン
├─ .gitignore           自動生成物などを Git の対象から除外
├─ tsconfig.json        TypeScript の設定
├─ package.json         起動コマンドと依存関係
├─ package-lock.json    実際に導入するパッケージのバージョン
├─ docs/DEVLOG.md       制作記録
└─ README.md            この手引き
```

## 公式ガイド

[Astro と GitHub Pages](https://docs.astro.build/ja/guides/deploy/github/) ・ [GitHub Pages の公開元](https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) ・ [既存のコードを GitHub に追加する](https://docs.github.com/ja/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github) ・ [GitHub で原稿を新規作成する](https://docs.github.com/ja/repositories/working-with-files/managing-files/creating-new-files)
