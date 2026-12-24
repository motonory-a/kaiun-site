## 要点
- CODEX-SITES-FIX-01 ／ 開運の町ランキングリサーチ ／ main 74fb864 が基準。
- 検索後の押し直しとスクロール中の町の取り違えを修正。測定タグの変更なし。

## 直す前/直した後
検索欄のフォーカス移動時の二重描画を廃止。検索直後の押し直しは8件中8→0件。検索ページで自動スクロールのアニメーションを止め、押下中にカードが替わった場合は遷移を抑止。選択欄の幅と注記を改善しWebSiteデータを追加。

初回描画 212→200 ms。画像 100,460→100,460 B。 検索一覧の最初のカード表示確認 1146→901 ms。

初期負荷の候補（修正後、ファイル容量上位）　/assets/towns.json（20,145,817 B）、/assets/towns-4.json（576,370 B）、/assets/towns-2.json（531,253 B）。

## Claudeに確認してほしいこと
縦に慣性スクロールしている実機で別の町に移らないか。再生成時の上書きを防ぐため、リポジトリ外の生成元にも差分反映をお願いします。

## 確かめた手順
幅320・390で通常、タップ、Enter、二度押しの各条件を実行。町名欄に「渋谷区神南二丁目」 → 一覧の該当カード → 神南二丁目の詳細。計8条件で結果を表示。

追加検査では一覧の1件目から7件目（/kyoto/c008/t197.html）を中央に送る操作の20・80・140・220・350ms後に中央をタップ。実際のリンク先を取得して移動を止め、目標の町と照合。2幅計10回の不一致は8→0回。手で動かしている最中の意図は未確認。

幅390のローカルChromiumで新規コンテキストを前後交互に各3回実行し、初回コンテンツ描画と画像ファイル合計の中央値を記録。外部通信は遮断。画像は別ファイルのみでHTML内の埋込分を除外。公開環境の速度・検索順位への影響は未確認。

題名　開運の町ランキングリサーチ｜運が開ける町、地図で探そう！（全国47都道府県）

説明　全国47都道府県の町丁目ごとの開運スコア。神社、縁起の良い地名、富士山、億当せん売り場、湧水、治安などから住むと運が開ける町を探せます。

構造化データ　WebSite

検査対象HTML 324件。相対・ルート相対の内部リンク 6110件をGitツリーと照合し、ファイル欠落 0件。指定タグ未検出 0件。対象範囲と一覧はリポジトリ内の報告を参照。

## 戻し方
取り込み前はPRを閉じる。取り込み後はこのPRだけをGitHubのRevertで取り消すPRを作成し、同じ手順で再検査する。

## 前後の画面写真

|幅|前|後|
|---|---|---|
|320|![前 320](2026-12-25_SITES-FIX-01_town/before-320.png)|![後 320](2026-12-25_SITES-FIX-01_town/after-320.png)|
|390|![前 390](2026-12-25_SITES-FIX-01_town/before-390.png)|![後 390](2026-12-25_SITES-FIX-01_town/after-390.png)|

## 検査したHTMLと指定タグ

対象は下記ファイルのみ。公開サーバーの応答、外部リンク、動的生成先の全件、サイト全体は未確認。

- about.html　あり
- chiyoda/index.html　あり
- chiyoda/t001.html　あり
- chiyoda/t002.html　あり
- chiyoda/t003.html　あり
- chiyoda/t004.html　あり
- chiyoda/t005.html　あり
- chiyoda/t006.html　あり
- chiyoda/t007.html　あり
- chiyoda/t008.html　あり
- chiyoda/t009.html　あり
- chiyoda/t010.html　あり
- chiyoda/t011.html　あり
- chiyoda/t012.html　あり
- chiyoda/t013.html　あり
- chiyoda/t014.html　あり
- chiyoda/t015.html　あり
- chiyoda/t016.html　あり
- chiyoda/t017.html　あり
- chiyoda/t018.html　あり
- chiyoda/t019.html　あり
- chiyoda/t020.html　あり
- chiyoda/t021.html　あり
- chiyoda/t022.html　あり
- chiyoda/t023.html　あり
- chiyoda/t024.html　あり
- chiyoda/t025.html　あり
- chiyoda/t026.html　あり
- chiyoda/t027.html　あり
- chiyoda/t028.html　あり
- chiyoda/t029.html　あり
- chiyoda/t030.html　あり
- chiyoda/t031.html　あり
- chiyoda/t032.html　あり
- chiyoda/t033.html　あり
- chiyoda/t034.html　あり
- chiyoda/t035.html　あり
- chiyoda/t036.html　あり
- chiyoda/t037.html　あり
- chiyoda/t038.html　あり
- chiyoda/t039.html　あり
- chiyoda/t040.html　あり
- chiyoda/t041.html　あり
- chiyoda/t042.html　あり
- chiyoda/t043.html　あり
- chiyoda/t044.html　あり
- chiyoda/t045.html　あり
- chiyoda/t046.html　あり
- chiyoda/t047.html　あり
- chiyoda/t048.html　あり
- chiyoda/t049.html　あり
- chiyoda/t050.html　あり
- chiyoda/t051.html　あり
- chiyoda/t052.html　あり
- chiyoda/t053.html　あり
- chiyoda/t054.html　あり
- chiyoda/t055.html　あり
- chiyoda/t056.html　あり
- chiyoda/t057.html　あり
- chiyoda/t058.html　あり
- chiyoda/t059.html　あり
- chiyoda/t060.html　あり
- chiyoda/t061.html　あり
- chiyoda/t062.html　あり
- chiyoda/t063.html　あり
- chiyoda/t064.html　あり
- chiyoda/t065.html　あり
- chiyoda/t066.html　あり
- chiyoda/t067.html　あり
- chiyoda/t068.html　あり
- chiyoda/t069.html　あり
- chiyoda/t070.html　あり
- chiyoda/t071.html　あり
- chiyoda/t072.html　あり
- chiyoda/t073.html　あり
- chiyoda/t074.html　あり
- chiyoda/t075.html　あり
- chiyoda/t076.html　あり
- chiyoda/t077.html　あり
- chiyoda/t078.html　あり
- chiyoda/t079.html　あり
- chiyoda/t080.html　あり
- chiyoda/t081.html　あり
- chiyoda/t082.html　あり
- chiyoda/t083.html　あり
- chiyoda/t084.html　あり
- chiyoda/t085.html　あり
- chiyoda/t086.html　あり
- chiyoda/t087.html　あり
- chiyoda/t088.html　あり
- chiyoda/t089.html　あり
- chiyoda/t090.html　あり
- chiyoda/t091.html　あり
- chiyoda/t092.html　あり
- chiyoda/t093.html　あり
- chiyoda/t094.html　あり
- chiyoda/t095.html　あり
- chiyoda/t096.html　あり
- chiyoda/t097.html　あり
- chiyoda/t098.html　あり
- chiyoda/t099.html　あり
- chiyoda/t100.html　あり
- chiyoda/t101.html　あり
- chiyoda/t102.html　あり
- chiyoda/t103.html　あり
- chiyoda/t104.html　あり
- chiyoda/t105.html　あり
- chiyoda/t106.html　あり
- chiyoda/t107.html　あり
- chiyoda/t108.html　あり
- chiyoda/t109.html　あり
- chiyoda/t110.html　あり
- chiyoda/t111.html　あり
- chiyoda/t112.html　あり
- chiyoda/t113.html　あり
- chiyoda/t114.html　あり
- chiyoda/t115.html　あり
- contact.html　あり
- index.html　あり
- minato/index.html　あり
- minato/t001.html　あり
- minato/t002.html　あり
- minato/t003.html　あり
- minato/t004.html　あり
- minato/t005.html　あり
- minato/t006.html　あり
- minato/t007.html　あり
- minato/t008.html　あり
- minato/t009.html　あり
- minato/t010.html　あり
- minato/t011.html　あり
- minato/t012.html　あり
- minato/t013.html　あり
- minato/t014.html　あり
- minato/t015.html　あり
- minato/t016.html　あり
- minato/t017.html　あり
- minato/t018.html　あり
- minato/t019.html　あり
- minato/t020.html　あり
- minato/t021.html　あり
- minato/t022.html　あり
- minato/t023.html　あり
- minato/t024.html　あり
- minato/t025.html　あり
- minato/t026.html　あり
- minato/t027.html　あり
- minato/t028.html　あり
- minato/t029.html　あり
- minato/t030.html　あり
- minato/t031.html　あり
- minato/t032.html　あり
- minato/t033.html　あり
- minato/t034.html　あり
- minato/t035.html　あり
- minato/t036.html　あり
- minato/t037.html　あり
- minato/t038.html　あり
- minato/t039.html　あり
- minato/t040.html　あり
- minato/t041.html　あり
- minato/t042.html　あり
- minato/t043.html　あり
- minato/t044.html　あり
- minato/t045.html　あり
- minato/t046.html　あり
- minato/t047.html　あり
- minato/t048.html　あり
- minato/t049.html　あり
- minato/t050.html　あり
- minato/t051.html　あり
- minato/t052.html　あり
- minato/t053.html　あり
- minato/t054.html　あり
- minato/t055.html　あり
- minato/t056.html　あり
- minato/t057.html　あり
- minato/t058.html　あり
- minato/t059.html　あり
- minato/t060.html　あり
- minato/t061.html　あり
- minato/t062.html　あり
- minato/t063.html　あり
- minato/t064.html　あり
- minato/t065.html　あり
- minato/t066.html　あり
- minato/t067.html　あり
- minato/t068.html　あり
- minato/t069.html　あり
- minato/t070.html　あり
- minato/t071.html　あり
- minato/t072.html　あり
- minato/t073.html　あり
- minato/t074.html　あり
- minato/t075.html　あり
- minato/t076.html　あり
- minato/t077.html　あり
- minato/t078.html　あり
- minato/t079.html　あり
- minato/t080.html　あり
- minato/t081.html　あり
- minato/t082.html　あり
- minato/t083.html　あり
- minato/t084.html　あり
- minato/t085.html　あり
- minato/t086.html　あり
- minato/t087.html　あり
- minato/t088.html　あり
- minato/t089.html　あり
- minato/t090.html　あり
- minato/t091.html　あり
- minato/t092.html　あり
- minato/t093.html　あり
- minato/t094.html　あり
- minato/t095.html　あり
- minato/t096.html　あり
- minato/t097.html　あり
- minato/t098.html　あり
- minato/t099.html　あり
- minato/t100.html　あり
- minato/t101.html　あり
- minato/t102.html　あり
- minato/t103.html　あり
- minato/t104.html　あり
- minato/t105.html　あり
- minato/t106.html　あり
- minato/t107.html　あり
- minato/t108.html　あり
- minato/t109.html　あり
- minato/t110.html　あり
- minato/t111.html　あり
- minato/t112.html　あり
- minato/t113.html　あり
- minato/t114.html　あり
- minato/t115.html　あり
- minato/t116.html　あり
- minato/t117.html　あり
- post.html　あり
- privacy.html　あり
- ranking.html　あり
- shibuya/index.html　あり
- shibuya/t001.html　あり
- shibuya/t002.html　あり
- shibuya/t003.html　あり
- shibuya/t004.html　あり
- shibuya/t005.html　あり
- shibuya/t006.html　あり
- shibuya/t007.html　あり
- shibuya/t008.html　あり
- shibuya/t009.html　あり
- shibuya/t010.html　あり
- shibuya/t011.html　あり
- shibuya/t012.html　あり
- shibuya/t013.html　あり
- shibuya/t014.html　あり
- shibuya/t015.html　あり
- shibuya/t016.html　あり
- shibuya/t017.html　あり
- shibuya/t018.html　あり
- shibuya/t019.html　あり
- shibuya/t020.html　あり
- shibuya/t021.html　あり
- shibuya/t022.html　あり
- shibuya/t023.html　あり
- shibuya/t024.html　あり
- shibuya/t025.html　あり
- shibuya/t026.html　あり
- shibuya/t027.html　あり
- shibuya/t028.html　あり
- shibuya/t029.html　あり
- shibuya/t030.html　あり
- shibuya/t031.html　あり
- shibuya/t032.html　あり
- shibuya/t033.html　あり
- shibuya/t034.html　あり
- shibuya/t035.html　あり
- shibuya/t036.html　あり
- shibuya/t037.html　あり
- shibuya/t038.html　あり
- shibuya/t039.html　あり
- shibuya/t040.html　あり
- shibuya/t041.html　あり
- shibuya/t042.html　あり
- shibuya/t043.html　あり
- shibuya/t044.html　あり
- shibuya/t045.html　あり
- shibuya/t046.html　あり
- shibuya/t047.html　あり
- shibuya/t048.html　あり
- shibuya/t049.html　あり
- shibuya/t050.html　あり
- shibuya/t051.html　あり
- shibuya/t052.html　あり
- shibuya/t053.html　あり
- shibuya/t054.html　あり
- shibuya/t055.html　あり
- shibuya/t056.html　あり
- shibuya/t057.html　あり
- shibuya/t058.html　あり
- shibuya/t059.html　あり
- shibuya/t060.html　あり
- shibuya/t061.html　あり
- shibuya/t062.html　あり
- shibuya/t063.html　あり
- shibuya/t064.html　あり
- shibuya/t065.html　あり
- shibuya/t066.html　あり
- shibuya/t067.html　あり
- shibuya/t068.html　あり
- shibuya/t069.html　あり
- shibuya/t070.html　あり
- shibuya/t071.html　あり
- shibuya/t072.html　あり
- shibuya/t073.html　あり
- shibuya/t074.html　あり
- shibuya/t075.html　あり
- shibuya/t076.html　あり
- shibuya/t077.html　あり
- shibuya/t078.html　あり
- shibuya/t079.html　あり
- shibuya/t080.html　あり
- terms.html　あり
- thanks-contact.html　あり
- thanks.html　あり
