// Builds the 4 new articles (2027-01-01) for the reading artifact + web data.
// Run ON THE DEVICE inside .../tech-daily-reading-web/data (so ./articles.json resolves).
const fs = require('fs');

// ---- Article 1: Claude Code ----
const a1 = [
  '<p>JST 2027/1/1（金）時点でも公式 CHANGELOG の最新は <code>v2.1.358</code>（米国12/24・Windows向け）のままで、<strong>12/25〜1/1 の8日連続で新規リリースはなし</strong>（年末年始の更新停止が継続）。実質の最新機能ウェーブは依然 <code>v2.1.354</code>(12/21)＝Opus 5.6／Sonnet 5.6 の既定化だ。ただし1月は<strong>既存告知の発効</strong>が控える——<code>/v1/messages</code> のプロキシ経路変更が米1/5発効、ネイティブインストールは米1/6以降バージョン固定。年始は新機能を待つより、<strong>5.6 移行の点検（effort・thinking・CLAUDE.md・CI のモデルID固定）と設定の棚卸し</strong>に向く時期である。</p>',
  '<h4>設定棚卸しの土台 — 公式ガイド『Steering Claude Code』</h4>',
  '<p>Anthropic 公式ガイドは、Claude Code に指示を届ける手段が<strong>7種</strong>（ルート/サブ <code>CLAUDE.md</code>・rules・skills・subagents・hooks・output styles）あり、<strong>読込タイミング・文脈コスト・強制力・compaction 耐性</strong>で選ぶべきだと説く。肝は「<strong>絶対に破られたくない規則は、モデルが判断で飛ばしうる <code>CLAUDE.md</code> でなく hooks（PreToolUse で exit 2 でブロック）や managed settings に置く</strong>」こと。ルート CLAUDE.md は毎セッション課金ゆえ<strong>約200行以内</strong>・オーナーを置きコード同様にレビュー、手順は skills、横道の深掘り（ログ解析・依存監査）は隔離文脈の subagents、常時処理（整形・完了通知）は hooks、rules は該当パスにスコープする。</p>',
  "<figure class='fig'><pre class='mermaid'>flowchart TD",
  '  A["指示を届けたい"] --> B{"絶対に破られたくない規則?"}',
  '  B -->|"はい"| C["hooks / managed settings で強制"]',
  '  B -->|"いいえ"| D{"種類は?"}',
  '  D -->|"手順"| E["skills"]',
  '  D -->|"横道の深掘り"| F["subagents 隔離文脈"]',
  '  D -->|"常時処理"| G["hooks"]',
  '  D -->|"文脈・規約"| H["CLAUDE.md 約200行以内 / rules"]',
  "</pre><figcaption>図1：強制力と文脈コストで指示の届け方を選ぶ。絶対規則は CLAUDE.md に書かない。</figcaption></figure>",
  '<h4>年末に出た『効果検証』— 利用は増えたが成果は横ばい</h4>',
  '<p>年末は2本の“効果検証”ニュースが出た。Anthropic×社会科学者の<strong>RCT</strong>（960人中400人に Claude Code を無償付与）では、常用率は<strong>付与群46% vs 対照27%</strong>と利用は明確に増え、31%が後に自費購入（対照14%）した一方、<strong>成果（論文産出）は+4%で信頼区間がゼロをまたぎ</strong>、AI採点の質差もゼロと区別不能だった。約60%が“データアクセス”を制約に挙げ、エージェントはそこを解消していない。IDC の企業調査（Anthropic後援）は作業時間<strong>▲46.7%</strong>・年間リリース<strong>+105%</strong>と派手だが、<strong>4社・対照群なし・聞き取り見積り・純ROI非開示</strong>で、別の Harvard ワーキングペーパーは PR+35.7% の裏でレビュー→マージが+56.1%とレビューのボトルネック化を指摘する。</p>',
  "<figure class='fig'><svg viewBox='0 0 600 188' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='0' y='0' width='600' height='188' fill='#faf5ff' rx='10'/><text x='300' y='22' text-anchor='middle' font-size='13' font-weight='bold' fill='#6b21a8'>年末の効果検証：利用は増えたが成果は横ばい</text><line x1='16' y1='32' x2='584' y2='32' stroke='#d6bcfa'/><text x='22' y='46' font-size='9' font-weight='bold' fill='#5b21b6'>出所・指標</text><text x='300' y='46' font-size='9' font-weight='bold' fill='#334155'>値</text><text x='430' y='46' font-size='9' font-weight='bold' fill='#334155'>注意</text><line x1='16' y1='54' x2='584' y2='54' stroke='#eaddfd'/><text x='22' y='73' font-size='8.4' fill='#0f172a'>RCT 常用率（付与群 vs 対照）</text><text x='300' y='73' font-size='8.4' fill='#15803d'>46% vs 27%</text><text x='430' y='73' font-size='8.4' fill='#334155'>利用は明確増</text><line x1='16' y1='83' x2='584' y2='83' stroke='#f1e9fe'/><text x='22' y='102' font-size='8.4' fill='#0f172a'>RCT 論文産出</text><text x='300' y='102' font-size='8.4' fill='#b91c1c'>+4%</text><text x='430' y='102' font-size='8.4' fill='#334155'>信頼区間がゼロまたぎ</text><line x1='16' y1='112' x2='584' y2='112' stroke='#f1e9fe'/><text x='22' y='131' font-size='8.4' fill='#0f172a'>IDC 作業時間 / 年間リリース</text><text x='300' y='131' font-size='8.4' fill='#15803d'>▲46.7% / +105%</text><text x='430' y='131' font-size='8.4' fill='#334155'>4社・対照群なし</text><line x1='16' y1='141' x2='584' y2='141' stroke='#f1e9fe'/><text x='22' y='160' font-size='8.4' fill='#0f172a'>Harvard WP（PR / マージ時間）</text><text x='300' y='160' font-size='8.4' fill='#b45309'>+35.7% / +56.1%</text><text x='430' y='160' font-size='8.4' fill='#334155'>レビューが隘路に</text><text x='300' y='180' text-anchor='middle' font-size='7.6' fill='#64748b'>※純ROIは非開示。利用増だけでは成果は増えない、が年末の実証知見。</text></svg><figcaption>図2：利用指標は伸びるが、成果指標はほぼ横ばい。前後の詰まりを一緒に解く必要。</figcaption></figure>",
  '<h4>自分が試すなら・ひとことまとめ</h4>',
  '<p>年始の宿題は明確だ——<strong>(1) 既定を 5.6 に上げ <code>/effort</code> を再設定</strong>（Sonnet は既定が黙って medium に）、<strong>(2) CI/IDE のモデルIDを <code>claude-opus-5-6</code>（ハイフン・ドット不可）で固定</strong>しサイレント移行を防ぐ、<strong>(3) 絶対規則を hooks/managed settings へ移す</strong>、<strong>(4) 算術系はコード・表計算に委ねる</strong>（ぽちょ研究所の請求書240行テストで Sonnet 5.6 は60/72と合計列で取りこぼした）。そして効果検証が示すのは「<strong>利用を増やすだけでは成果は増えない</strong>」——データアクセスやレビュー体制など“前後の詰まり”を一緒に解かないと ROI は出にくい、が今の実証知見だ。API 移行では thinking ブロックの再送が400・MCP名のコロン禁止・refusal は HTTP200＋stop_reason 判定、も併せて点検したい。</p>'
];

// ---- Article 2: Next.js ----
const a2 = [
  '<p>iOS の時刻・日付選択でおなじみの、回る<strong>3Dシリンダー（ドラム）から値を選ぶ</strong>ホイール・ピッカー。時刻/日付/数量/単位など「<strong>連続した有限の選択肢から1つ</strong>」を選ばせる場面に効く、触り心地のよい入力だ。注目点は、2025〜2026 で <code>scrollsnapchange</code>（Chrome 129+）など<strong>スナップ確定を拾う標準イベントが揃い</strong>、依存ゼロ・ネイティブ慣性のまま実装できるようになったこと。既存の「スクロールスナップ・イベント」紹介に対し、本稿は<strong>スナップ＋3D演出＋確定値取得＋a11y を一体化した作法</strong>に特化する。</p>',
  '<h4>土台はネイティブ scroll-snap（JS物理を自作しない）</h4>',
  '<p>各列を縦スクロールコンテナにし <code>scroll-snap-type: y mandatory</code> で行ごとにスナップ、指の慣性・ラバーバンド・ホイールを<strong>ブラウザ/OS に丸投げ</strong>するのが最も堅い土台だ（自作の慣性物理はエッジケースで必ず破綻する）。曲面の演出だけ <code>requestAnimationFrame</code> で <code>scrollTop</code> を読み、中央からの距離に応じて各行へ <code>perspective()rotateX()</code> と <code>opacity</code>/<code>scale</code> を重ね書きする“ネイティブスクロール＋rAF で各行 transform”のハイブリッドが扱いやすい。先頭/末尾も中央へ来させるため、リストの上下に<strong>スペーサー（各側の可視行数 × 行高）</strong>を置くのを忘れない。</p>',
  '<h4>確定値は3段フォールバック＋落とし穴</h4>',
  "<figure class='fig'><svg viewBox='0 0 600 172' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='0' y='0' width='600' height='172' fill='#eef5ff' rx='10'/><text x='300' y='22' text-anchor='middle' font-size='13' font-weight='bold' fill='#1e3a8a'>中央に来た項目の確定：3段フォールバック</text><line x1='16' y1='32' x2='584' y2='32' stroke='#93c5fd'/><text x='22' y='46' font-size='9' font-weight='bold' fill='#1d4ed8'>手段</text><text x='250' y='46' font-size='9' font-weight='bold' fill='#334155'>発火</text><text x='440' y='46' font-size='9' font-weight='bold' fill='#334155'>対応状況</text><line x1='16' y1='54' x2='584' y2='54' stroke='#dbeafe'/><text x='22' y='76' font-size='8.4' fill='#0f172a'>scrollsnapchange</text><text x='250' y='76' font-size='8' fill='#334155'>スナップ先が変わった時</text><text x='440' y='76' font-size='8' fill='#b91c1c'>Chrome 129+（未Baseline）</text><line x1='16' y1='86' x2='584' y2='86' stroke='#eff6ff'/><text x='22' y='108' font-size='8.4' fill='#0f172a'>scrollend</text><text x='250' y='108' font-size='8' fill='#334155'>慣性が完全に止まった時</text><text x='440' y='108' font-size='8' fill='#334155'>Chrome114+/FF109+/Safari26.2+</text><line x1='16' y1='118' x2='584' y2='118' stroke='#eff6ff'/><text x='22' y='140' font-size='8.4' fill='#0f172a'>scroll + アイドルtimer</text><text x='250' y='140' font-size='8' fill='#334155'>最後のscrollから約120ms</text><text x='440' y='140' font-size='8' fill='#15803d'>全環境フォールバック</text><line x1='16' y1='150' x2='584' y2='150' stroke='#eff6ff'/><text x='300' y='166' text-anchor='middle' font-size='7.6' fill='#64748b'>※supportsSnap で分岐し、無ければ scrollend か scroll+timer で Math.round(scrollTop/ROW)。</text></svg><figcaption>図1：環境で取得手段が変わるので3段で拾う。index は data-index か丸めで確定。</figcaption></figure>",
  '<p>落とし穴も多い。<strong>CSS の行高と JS の <code>ROW</code> 定数は必ず同一値から出す</strong>（ズレると演出も確定計算 <code>Math.round(scrollTop/ROW)</code> も崩れる）。中央オフセットは定数でなく実測 <code>clientHeight/2</code> を使う（box-sizing のボーダーぶん縮むため）。最も厄介なのが<strong>初期スクロール設定直後の誤発火</strong>——<code>scrollTop</code> を初期値へ入れた直後に <code>mandatory</code> スナップが<strong>意図しない中間値で <code>scrollsnapchange</code> を発火</strong>し 0 等に確定してしまう。<code>ready</code> フラグで初期化中の確定を無視し、2フレーム後に実スクロール位置から採り直す。ページ巻き込みは <code>overscroll-behavior: contain</code> で基本足りる。</p>',
  "<figure class='fig'><pre class='mermaid'>flowchart TD",
  '  A["列をスクロール"] --> B["rAFで各行に rotateX/opacity（演出のみ）"]',
  '  A --> C{"scrollsnapchange 対応?"}',
  '  C -->|"はい"| D["snapTargetBlock.dataset.index を確定"]',
  '  C -->|"いいえ"| E["scrollend か scroll+timer で round(scrollTop/ROW)"]',
  "</pre><figcaption>図2：スクロール位置はレイアウトで動かし、曲面は transform で重ねる。確定は別経路。</figcaption></figure>",
  '<h4>Next.js（App Router）での置き方・まとめ</h4>',
  '<p>ブラウザ専用イベント依存なので<strong>ホイール本体は <code>\'use client\'</code></strong>、選択肢の配列生成やデータ取得は <strong>RSC のまま props で注入</strong>し、ページ全体をクライアント化しない。<strong>SSR 一致</strong>のため初期 <code>selectedIndex</code> はサーバー値で決め打ちし、<code>scrollTop = index*ROW</code> の初期スクロールは <code>useEffect</code> 内で（cleanup で <code>cancelAnimationFrame</code>＋リスナ解除＝Strict Mode 二重マウント対策）。確定値を隠し <code>&lt;input type="hidden" name="time"&gt;</code> に反映すれば <code>&lt;form action={serverAction}&gt;</code> の <code>FormData</code> にそのまま乗る。<code>prefers-reduced-motion</code> では 3D 傾斜を外し、平坦リスト＋中央ハイライトで<strong>情報（選択位置）は保持</strong>する（WCAG 2.3.3）。要点は「<strong>物理はネイティブ任せ・確定は3段フォールバック・ROW は単一定数・初期化の誤発火を ready で無視・殻だけ use client</strong>」。</p>'
];

// ---- Article 3: Flutter ----
const a3 = [
  '<p>Flutter の版は年明けも standstill が続く（stable <strong>3.50.4</strong>/Dart 3.14.4＝12/21以降11日、beta <strong>3.52.0-0.2.pre</strong>/Dart 3.15.0＝12/19以降13日）。版が動かない正月こそ、現 stable でそのまま使える<strong>モノレポ機構 <code>pub workspaces</code></strong>（Dart 3.6.0 で導入・現 Dart 3.14.4 で当然利用可）の整理に向く。複数パッケージ（app＋複数 package）を1リポジトリに置くとき、従来は各パッケージで個別に <code>dart pub get</code> が走り依存解決もバラバラだったのを、<strong>ワークスペース全体を1回で解決</strong>する公式機構だ（melos のような外部ツール不要で pub 本体が束ねる）。</p>',
  "<figure class='fig'><svg viewBox='0 0 600 176' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='0' y='0' width='600' height='176' fill='#eefcff' rx='10'/><text x='300' y='24' text-anchor='middle' font-size='13' font-weight='bold' fill='#075985'>従来の個別解決 と pub workspaces</text><rect x='24' y='40' width='262' height='120' rx='10' fill='#fff' stroke='#fca5a5'/><text x='155' y='62' text-anchor='middle' font-size='10.5' font-weight='bold' fill='#b91c1c'>従来（各pkgで個別 pub get）</text><text x='40' y='88' font-size='8.6' fill='#334155'>pkg毎に pubspec.lock がバラバラ</text><text x='40' y='108' font-size='8.6' fill='#b91c1c'>同じ依存でも版がズレ得る</text><text x='40' y='132' font-size='8' fill='#64748b'>解決もアナライザ文脈も分断</text><rect x='314' y='40' width='262' height='120' rx='10' fill='#fff' stroke='#86efac'/><text x='445' y='62' text-anchor='middle' font-size='10.5' font-weight='bold' fill='#15803d'>pub workspaces</text><text x='330' y='88' font-size='8.6' fill='#334155'>ルートに単一 pubspec.lock</text><text x='330' y='108' font-size='8.6' fill='#334155'>単一 package_config.json</text><text x='330' y='132' font-size='8' fill='#15803d'>全pkgで版が一貫・文脈1つに集約</text></svg><figcaption>図1：解決を1回に束ね、依存バージョンを全パッケージで一貫させる。</figcaption></figure>",
  '<h4>設定はルート1枚＋メンバー1行</h4>',
  '<p>リポジトリ最上位に <code>pubspec.yaml</code> を1枚置き、<code>publish_to: none</code>・<code>environment: sdk: ^3.6.0</code> に加え <strong><code>workspace:</code></strong> にメンバーのパスを列挙する（<code>packages/shared</code> など／glob <code>packages/*</code> は Dart 3.11 以上）。各メンバーの <code>pubspec.yaml</code> には SDK 制約 <code>sdk: ^3.6.0</code> と <strong><code>resolution: workspace</code></strong> の1行を足すだけ＝「このパッケージは共有解決に属する」宣言になる。ワークスペース内で相互依存するパッケージは<strong>ローカルのコピーに解決</strong>される（外部では hosted 版）。</p>',
  '<h4>効果と注意</h4>',
  '<p><code>dart pub get</code> をどこで実行してもルートに<strong>単一の <code>pubspec.lock</code> と単一の <code>.dart_tool/package_config.json</code></strong> を作り、メンバー側の個別ロックは削除される＝依存バージョンが全パッケージで一貫する。裏返しに<strong>同じパッケージの2バージョン併存は不可</strong>で、競合は使用時でなく<strong>セットアップ時に顕在化</strong>する（公式いわく機能）。アナライザも<strong>コンテキストが1つに集約</strong>され大規模リポジトリのメモリ削減に効く。コマンドは <code>dart pub workspace list</code>・<code>dart pub -C packages/x publish</code>（移動なしで個別実行）、1メンバーだけ単独解決したい時は <code>pubspec_overrides.yaml</code> に空の <code>resolution:</code> を書く。</p>',
  "<figure class='fig'><pre class='mermaid'>flowchart TD",
  '  R["ルート pubspec.yaml（workspace: にメンバー列挙）"] --> A["packages/app（resolution: workspace）"]',
  '  R --> S["packages/shared（resolution: workspace）"]',
  '  R --> V["packages/server（resolution: workspace）"]',
  '  R --> L["単一 pubspec.lock / package_config.json"]',
  "</pre><figcaption>図2：ルートが workspace を宣言し、各メンバーが resolution: workspace で参加する。</figcaption></figure>",
  '<h4>ひとことまとめ</h4>',
  '<p>年明けの整備候補は「<strong>FVM で SDK を pin（12/30）しつつ pub workspaces で依存解決を束ねる</strong>」。app＋feature package＋shared を切る feature-first（12/19）や、client/server 共有の full-stack で効く。要点は「<strong>ルートに <code>workspace:</code>、メンバーに <code>resolution: workspace</code>、ロックは単一・2バージョン併存は不可・文脈は1つに集約</strong>」。現 stable Dart 3.14.4 でそのまま使えるので、版が止まっている今こそ整えておきたい。</p>'
];

// ---- Article 4: GitHub Trending ----
const a4 = [
  '<p>2027年最初に GitHub で勢い（当日増加÷総スター）があった注目3本は、<strong>クリエイティブコーディング・動画編集・サイバー防御</strong>と畑はばらばらだが、共通点は「<strong>公開数日で星が集まった新星</strong>」であること。言語も TypeScript／Rust／JavaScript と多様だ。各リポジトリを「<strong>解決したい課題</strong>」と「<strong>提供する機能</strong>」で読む。※スター・言語は GitHub Search API 実測、当日増加は公開日数からの平均の概算で、公開直後ゆえ完成度・安定性は要検証。</p>',
  "<figure class='fig'><svg viewBox='0 0 600 184' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif'><rect x='0' y='0' width='600' height='184' fill='#f0fdf4' rx='10'/><text x='300' y='22' text-anchor='middle' font-size='13' font-weight='bold' fill='#166534'>今日の3本：解決したい課題 → 提供する機能</text><line x1='14' y1='32' x2='586' y2='32' stroke='#86efac'/><text x='20' y='46' font-size='8.6' font-weight='bold' fill='#15803d'>repo（言語・⭐）</text><text x='210' y='46' font-size='8.6' font-weight='bold' fill='#991b1b'>解決したい課題</text><text x='400' y='46' font-size='8.6' font-weight='bold' fill='#1e40af'>提供する機能</text><line x1='14' y1='52' x2='586' y2='52' stroke='#bbf7d0'/><text x='20' y='72' font-size='8' fill='#0f172a' font-weight='bold'>anime-pilot</text><text x='20' y='84' font-size='7.2' fill='#64748b'>TS ⭐約1.4k</text><text x='210' y='72' font-size='7.4' fill='#334155'>画像/3Dスキャンなしで</text><text x='210' y='83' font-size='7.4' fill='#334155'>アニメを手続き生成できない</text><text x='400' y='72' font-size='7.4' fill='#334155'>Clay Engineだけでブラウザに</text><text x='400' y='83' font-size='7.4' fill='#334155'>アニメキャラを描画</text><line x1='14' y1='98' x2='586' y2='98' stroke='#dcfce7'/><text x='20' y='118' font-size='8' fill='#0f172a' font-weight='bold'>cancut</text><text x='20' y='130' font-size='7.2' fill='#64748b'>Rust ⭐約652</text><text x='210' y='118' font-size='7.4' fill='#334155'>無料・透かしなしの</text><text x='210' y='129' font-size='7.4' fill='#334155'>ネイティブ動画編集が少ない</text><text x='400' y='118' font-size='7.4' fill='#334155'>Rust製OSS動画エディタ＋</text><text x='400' y='129' font-size='7.4' fill='#334155'>Whisper字幕（Win/Android）</text><line x1='14' y1='144' x2='586' y2='144' stroke='#dcfce7'/><text x='20' y='164' font-size='8' fill='#0f172a' font-weight='bold'>Trapman</text><text x='20' y='176' font-size='7.2' fill='#64748b'>JS ⭐約1.3k</text><text x='210' y='164' font-size='7.4' fill='#334155'>AI攻撃ボットを弾くだけでは</text><text x='210' y='175' font-size='7.4' fill='#334155'>足止め・観測できない</text><text x='400' y='164' font-size='7.4' fill='#334155'>偽ページを無限生成しボットを</text><text x='400' y='175' font-size='7.4' fill='#334155'>迷路に閉じ込め観測</text></svg><figcaption>図1：3本の「課題→機能」対応。いずれも一点突破の割り切りが拡散要因。</figcaption></figure>",
  '<h4>andrewtdiz/anime-pilot（TypeScript・⭐約1.4k）</h4>',
  '<p><strong>解決したい課題：</strong>アニメキャラの造形と動きは通常、画像素材や3Dスキャンに依存し、“コードだけ”で手続き的に生成するのが難しい。<strong>提供する機能：</strong>独自の「<strong>Clay Engine</strong>」だけで、画像/3Dスキャンなしに<strong>アニメキャラクターをブラウザ上に描き出す</strong>デモ／フレームワーク。生成AI全盛の中で“手続き的に作る”方向の新規性が受けた。<strong>なぜ今：</strong>12/26公開から約6日で★約1.4k（平均約230★/日・fork約153）＝本日のモメンタム最上位。ただし公開当日以降コミットが止まっており、エンジンの汎用性・完成度は要検証（MIT）。</p>',
  '<h4>thumanggors/cancut（Rust・⭐約652）</h4>',
  '<p><strong>解決したい課題：</strong>手軽な動画編集ツールは透かし付き・有料・重い依存になりがちで、無料かつ透かしなしでネイティブに動くものが少ない。<strong>提供する機能：</strong><strong>透かしの付かない OSS 動画エディタ</strong>。Rust 製で egui/wgpu の UI、FFmpeg 処理、<strong>Whisper による字幕起こし</strong>に対応し Windows/Android で動く。<strong>なぜ今：</strong>12/28公開から約4日で★約652（平均約163★/日・fork約94・issue約54と活発）＝実用ツールの伸び。言語多様性（Rust）＋コンシューマ動画編集枠だが、初期段階で安定性・機能網羅は要検証（GPL-3.0）。</p>',
  '<h4>colombo-77/Trapman（JavaScript・⭐約1.3k）</h4>',
  '<p><strong>解決したい課題：</strong>LLM 駆動の攻撃エージェントや自動クローラが増え、単に弾くだけでなく“足止めして観測”する防御が求められている。<strong>提供する機能：</strong>AI の攻撃エージェントを<strong>“終わりのない迷路”に閉じ込める Node.js 製のハニーポット／ターピット</strong>。偽のページやリンクを延々と生成して自動化された攻撃ボットの時間とリソースを浪費させ、その挙動を観測する。<strong>なぜ今：</strong>12/28公開から約4日で★約1.3k（平均約326★/日・fork約172）。“捕まえて足止めする”サイバー・デセプションの新鮮さが防御側コミュニティで拡散（Apache-2.0）。本体はWeb公開前提の別アプリで、運用効果・リソース影響は要検証。</p>',
  '<h4>自分が試すなら</h4>',
  '<p>読み物として面白いのは <strong>Trapman</strong>——AIクローラ時代の“逆張り防御”の実装例として、各PJの前段に置く観測・脅威情報の実験材料になり得る（ただしWeb公開前提）。<strong>cancut</strong> は透かしなしOSS動画編集の実用枠（字幕起こし込み）、<strong>anime-pilot</strong> は手続き的キャラ生成の技術デモだ。いずれも公開数日の新星で、スター・主張値は実際に触って確かめてから触るのが安全だ。</p>'
];

const base = [
  {
    date: '2027-01-01',
    topic: 'Claude Code',
    title: '1/1 — 年末年始8日連続で更新停止（v2.1.358 据え置き）。年始は5.6移行点検＋『Steering』指示設計、そして“利用は増えたが成果は横ばい”の効果検証',
    lede: 'JST 1/1（金）も公式 CHANGELOG 最新は v2.1.358（米国12/24・Windows向け）のままで、12/25〜1/1 の8日連続で新規リリースなし。実質の最新は v2.1.354（12/21）の Opus 5.6／Sonnet 5.6 既定化で、1月は既存告知（米1/5 プロキシ経路変更・米1/6 ネイティブ版固定）の発効が控える。年始は新機能待ちより 5.6 移行点検と設定棚卸しの好機。公式ガイド『Steering Claude Code』の指示設計7種（絶対規則は hooks へ）を土台に、年末に出た2本の効果検証（Anthropic×社会科学者のRCT＝利用は倍増も成果は横ばい／IDCの企業調査＝作業時間▲46.7%だが4社・対照群なし）を読む。',
    articleHtml: a1.join('\n'),
    sources: [
      { title: 'Claude Code CHANGELOG（公式）', url: 'https://code.claude.com/docs/en/changelog' },
      { title: 'Steering Claude Code（Anthropic 公式ガイド）', url: 'https://claude.com/resources/articles/steering-claude-code-skills-hooks-rules-subagents-and-more' },
      { title: 'Opus 5.6 と 5.5 の違いを手元で実測（note・ぽちょ研究所）', url: 'https://note.com/pochanglab/n/n824bd3f12745' },
      { title: 'Opus 5.6 / Sonnet 5.6：使い分けと API 移行の落とし穴（Qiita）', url: 'https://qiita.com/Tadataka_Takahashi/items/071c62d7bcacd119ad04' },
      { title: 'Claude Code ベストプラクティス2026：Plan・Check・Enforce（God of Prompt）', url: 'https://godofprompt.ai/blog/claude-code-best-practices/' },
      { title: 'Anthropic×社会科学者のRCT：利用は倍増も成果は横ばい（beri.net）', url: 'https://www.beri.net/article/anthropic-mit-randomized-trial-claude-code-400-social-scientists-adoption-doubled-no-output-gain-early-adopters-27-percent-seat-rollout-metrics' },
      { title: 'The Business Value of Claude Code（IDC・Anthropic後援／Cyrus 解説）', url: 'https://www.atcyrus.com/stories/claude-code-idc-enterprise-value' }
    ]
  },
  {
    date: '2027-01-01',
    topic: 'Next.js',
    title: 'iOS風スクロールホイール・ピッカー（3Dシリンダー）— 物理はネイティブ scroll-snap 任せ、確定値は scrollsnapchange → scrollend → timer の3段フォールバック',
    lede: 'iOSの時刻・日付選択でおなじみの回る3Dドラムから1つ選ぶ入力。土台はネイティブ scroll-snap に丸投げし、曲面だけ rAF で rotateX/opacity を重ねる。2025〜2026 に scrollsnapchange（Chrome 129+）など確定イベントが揃い依存ゼロで組める。肝は ROW 定数の一致・clientHeight/2 の実測・初期化時の誤発火を ready で無視する点と、3段フォールバックでの確定値取得。Next.js では殻だけ use client、選択肢は RSC から props、確定値は hidden input で Server Action に乗せる。',
    articleHtml: a2.join('\n'),
    sources: [
      { title: 'Element: scrollsnapchange event（MDN）', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollsnapchange_event' },
      { title: 'Using scroll snap events（MDN）', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap/Using_scroll_snap_events' },
      { title: 'Scroll Snap Events（Chrome for Developers）', url: 'https://developer.chrome.com/blog/scroll-snap-events' },
      { title: 'React Wheel Picker: iOS Wheels for Times and Dates（DEV / wingo-ui）', url: 'https://dev.to/wingo-ui/react-wheel-picker-ios-wheels-for-times-and-dates-2e0a' },
      { title: 'tambour — iOS scroll-wheel picker for the web（GitHub）', url: 'https://github.com/jordankmars/tambour' }
    ]
  },
  {
    date: '2027-01-01',
    topic: 'Flutter',
    title: 'pub workspaces でモノレポの依存解決を1回に束ねる — ルートに workspace:、メンバーに resolution: workspace（版が止まる正月の整備に）',
    lede: '版は年明けも standstill（stable 3.50.4／Dart 3.14.4＝11日据え置き、beta 3.52.0-0.2.pre／Dart 3.15.0）。版が動かない今こそ、現 stable でそのまま使える pub workspaces（Dart 3.6.0 導入）の整理に向く。app＋複数 package を1リポジトリに置くとき、従来バラバラだった依存解決をワークスペース全体で1回に束ねる公式機構。ルートに workspace: でメンバー列挙、各メンバーに resolution: workspace の1行。単一 pubspec.lock に集約され版が一貫、2バージョン併存は不可、アナライザ文脈も1つに集約。FVM の SDK pin と組み合わせるのが年明けの定番。',
    articleHtml: a3.join('\n'),
    sources: [
      { title: 'Pub workspaces（公式 Dart）', url: 'https://dart.dev/tools/pub/workspaces' },
      { title: 'Announcing Dart 3.6（公式ブログ）', url: 'https://dart.cn/blog/announcing-dart-3-6' },
      { title: 'releases_macos.json（公式リリース manifest）', url: 'https://storage.googleapis.com/flutter_infra_release/releases/releases_macos.json' }
    ]
  },
  {
    date: '2027-01-01',
    topic: 'GitHub Trending',
    title: '1/1の話題リポジトリ — コードだけでアニメ描画(anime-pilot)・透かしなしOSS動画編集(cancut)・AIボットを迷路に閉じ込める(Trapman)',
    lede: '年明け最初に急上昇した3本は、クリエイティブコーディング・動画編集・サイバー防御とジャンルはバラバラだが、いずれも公開数日で星を集めた純粋なモメンタム枠。各リポジトリの『解決したい課題』と『提供する機能』を対で見る。',
    articleHtml: a4.join('\n'),
    sources: [
      { title: 'andrewtdiz/anime-pilot', url: 'https://github.com/andrewtdiz/anime-pilot' },
      { title: 'thumanggors/cancut', url: 'https://github.com/thumanggors/cancut' },
      { title: 'colombo-77/Trapman', url: 'https://github.com/colombo-77/Trapman' }
    ]
  }
];

// ===== validation of authored content =====
const topicSlugMap = { 'Claude Code':'claude-code', 'Next.js':'nextjs', 'Flutter':'flutter', 'GitHub Trending':'github-trending', 'はじめに':'intro' };
function checkTags(html, label){
  const pairs = [['<figure','</figure>'],['<svg','</svg>'],['<pre','</pre>'],['<p>','</p>'],['<h4>','</h4>']];
  for (const [o,c] of pairs){
    const no = (html.match(new RegExp(o.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g'))||[]).length;
    const nc = (html.match(new RegExp(c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g'))||[]).length;
    if (no !== nc) throw new Error(`${label}: tag mismatch ${o}=${no} ${c}=${nc}`);
  }
}
base.forEach(a => {
  if (a.date !== '2027-01-01') throw new Error('bad date '+a.date);
  if (!topicSlugMap[a.topic]) throw new Error('bad topic '+a.topic);
  checkTags(a.articleHtml, a.topic);
});
if (base.length !== 4) throw new Error('expected 4 articles');

// ===== build artifact insertion text (edit_version new_text) FIRST (no side effects) =====
let block = JSON.stringify(base, null, 2).replace(/<\//g, '<\\/');
let inner = block.replace(/^\[\n/, '').replace(/\n\]$/, '');   // 4 objects, 2-space indented, no trailing comma
// sanity: reverse the escape and JSON.parse to confirm validity
JSON.parse('[\n' + inner.replace(/<\\\//g,'</') + '\n]');
const START = '/*ARTICLES_START*/[';
const anchorTail = '\n  {\n    "date": "2026-12-31",\n    "topic": "Claude Code",';
const oldText = START + anchorTail;
const newText = START + '\n' + inner + ',' + anchorTail;

// ===== update web data/articles.json =====
const DATA = './articles.json';
const j = JSON.parse(fs.readFileSync(DATA, 'utf8'));
// backup
fs.writeFileSync('./articles.json.bak-run-2027-01-01', JSON.stringify(j, null, 2));

// dedup: drop any existing entries with same date+topic as today's
const newKeys = new Set(base.map(a => a.date + '|' + a.topic));
j.articles = j.articles.filter(a => !newKeys.has(a.date + '|' + a.topic));

// assign stable ids (collision -> -2,-3)
const existingIds = new Set(j.articles.map(a => a.id));
function makeId(a){
  let baseId = a.date + '-' + topicSlugMap[a.topic];
  let id = baseId, n = 1;
  while (existingIds.has(id)) { n++; id = baseId + '-' + n; }
  existingIds.add(id);
  return id;
}
const withId = base.map(a => ({ id: makeId(a), date:a.date, topic:a.topic, title:a.title, lede:a.lede, articleHtml:a.articleHtml, sources:a.sources }));

// prepend (newest first)
j.articles = withId.concat(j.articles);
j.schema = j.schema || 'tech-daily-reading/v1';
j.topics = ['Claude Code','Next.js','Flutter','GitHub Trending'];
j.generatedAt = new Date().toISOString();

const out = JSON.stringify(j, null, 2);
fs.writeFileSync(DATA, out);
// re-read validate
const chk = JSON.parse(fs.readFileSync(DATA, 'utf8'));
if (!Array.isArray(chk.articles) || chk.articles.length !== j.articles.length) throw new Error('articles.json write verify failed');

fs.writeFileSync('./_newtext.txt', newText);
fs.writeFileSync('./_oldtext.txt', oldText);

console.log('OK articles.json total =', chk.articles.length);
console.log('first6 =', chk.articles.slice(0,6).map(a=>a.date+' '+a.topic).join(' | '));
console.log('newIds =', withId.map(a=>a.id).join(', '));
console.log('generatedAt =', j.generatedAt);
console.log('newText.length =', newText.length, ' inner.length =', inner.length);
console.log('articleHtml lengths =', base.map(a=>a.articleHtml.length).join(', '));
