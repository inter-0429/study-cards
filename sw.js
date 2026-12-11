// 電波がなくても動くように、アプリのファイルをすべて iPhone の中に保存する。
// v15: 地理総合を足した（data/chiri/）
// v17: プレイヤーのレベルを Lv 1〜100 にした
// v18: レベルの上限を Lv 1000 にした
// v19: 野球モード（試合とスカウト）を足した
// v25: 設定に「いまの版」と「更新する」、新しい版が届いたらお知らせ
// v24: スカウト券10枚のプレゼント（1回だけ）
// v23: ランクを B・A・S の3段階に（S 5%）
// v22: スカウトの演出を豪華に（照明・段階演出・フラッシュ・カードめくり・紙吹雪）
// v21: オーダー（打順）・選手の成績・強い選手は打球が伸びる
// v20: 野球モードの効果音（打球音・歓声・アウト・スカウト）
// v29: 英語コミュⅡ（単語・熟語・文法）を足した（data/eigo/）
// v30: 生物基礎に五次〜八次（体温・水分、血液凝固、循環、肝臓と腎臓）を足した
// v31: 生物基礎 五次〜八次を各10問にしぼった
// v32: 生物基礎 五次〜八次を各20問にもどした
// v33: 論理・表現Ⅱ（準動詞・使役/知覚動詞・仮定法）を足した（data/ronpyo/）
// v34: 英単語（基本）1150語を足した（data/tango/）
// v35: やり直しの決まりを変えた（1回まちがえたらヴィラン・別の日に2回正解で撃破・書いて倒す・練習の少ない単元を先に）
// v36: 地理総合に13問（FAO・トレーサビリティ・フードマイレージ・インフォーマルセクター・ジェントリフィケーション・インフラ・LRT・クルド人・ロヒンギャ など）
// v37: 「生物 テスト対策」を別の教科として足した（data/seitest/。体温・腎臓・血液・免疫 61問）
const CACHE = 'hero-study-v37';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './manifest.webmanifest',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './js/app.js',
  './js/engine.js',
  './js/store.js',
  './js/sync.js',
  './js/boss.js',
  './js/baseball.js',
  './js/bbsound.js',
  './js/version.js',
  './js/sound.js',
  './data/index.js',
  './data/units.js',
  './data/u01.js',
  './data/u02.js',
  './data/u03.js',
  './data/u04.js',
  './data/u05.js',
  './data/u06.js',
  './data/u07.js',
  './data/u08.js',
  './data/u09.js',
  './data/subjects.js',
  './data/yomi.js',
  './data/ura.js',
  './data/players.js',
  './data/why/index.js',
  './data/why/rekishi.js',
  './data/why/kagaku.js',
  './data/why/seibutsu.js',
  './data/why/butsuri.js',
  './data/why/suugaku.js',
  './data/why/suugakua.js',
  './data/why/suugaku2.js',
  './data/why/chiri.js',
  './data/why/eigo.js',
  './data/why/ronpyo.js',
  './data/why/seitest.js',
  './data/why/tango.js',
  './data/kagaku/units.js',
  './data/kagaku/index.js',
  './data/kagaku/k01.js',
  './data/kagaku/k02.js',
  './data/kagaku/k03.js',
  './data/kagaku/k04.js',
  './data/kagaku/k05.js',
  './data/kagaku/k06.js',
  './data/kagaku/k07.js',
  './data/kagaku/iikae.js',
  './data/seibutsu/units.js',
  './data/seibutsu/index.js',
  './data/seibutsu/s01.js',
  './data/seibutsu/s02.js',
  './data/seibutsu/s03.js',
  './data/seibutsu/s04.js',
  './data/seibutsu/s05.js',
  './data/seibutsu/s06.js',
  './data/seibutsu/s07.js',
  './data/seibutsu/s08.js',
  './data/seibutsu/iikae.js',
  './data/butsuri/units.js',
  './data/butsuri/index.js',
  './data/butsuri/b01.js',
  './data/butsuri/b02.js',
  './data/butsuri/b03.js',
  './data/butsuri/b04.js',
  './data/butsuri/b05.js',
  './data/butsuri/iikae.js',
  './data/suugaku/units.js',
  './data/suugaku/index.js',
  './data/suugaku/m01.js',
  './data/suugaku/m02.js',
  './data/suugaku/m03.js',
  './data/suugaku/m04.js',
  './data/suugaku/m05.js',
  './data/suugaku/m06.js',
  './data/suugaku/m07.js',
  './data/suugaku/m08.js',
  './data/suugaku/m09.js',
  './data/suugakua/units.js',
  './data/suugakua/index.js',
  './data/suugakua/a01.js',
  './data/suugakua/a02.js',
  './data/suugakua/a03.js',
  './data/suugakua/a04.js',
  './data/suugakua/a05.js',
  './data/suugakua/a06.js',
  './data/suugakua/a07.js',
  './data/suugakua/a08.js',
  './data/suugakua/a09.js',
  './data/suugaku2/units.js',
  './data/suugaku2/index.js',
  './data/suugaku2/t01.js',
  './data/suugaku2/t02.js',
  './data/suugaku2/t03.js',
  './data/suugaku2/t04.js',
  './data/suugaku2/t05.js',
  './data/suugaku2/t06.js',
  './data/suugaku2/t07.js',
  './data/suugaku2/iikae.js',
  './data/chiri/units.js',
  './data/chiri/index.js',
  './data/chiri/c01.js',
  './data/chiri/c02.js',
  './data/chiri/c03.js',
  './data/chiri/c04.js',
  './data/chiri/c05.js',
  './data/chiri/c06.js',
  './data/eigo/units.js',
  './data/eigo/index.js',
  './data/eigo/e01.js',
  './data/eigo/e02.js',
  './data/eigo/e03.js',
  './data/eigo/e04.js',
  './data/eigo/e05.js',
  './data/seitest/units.js',
  './data/seitest/index.js',
  './data/seitest/v01.js',
  './data/seitest/v02.js',
  './data/seitest/v03.js',
  './data/ronpyo/units.js',
  './data/ronpyo/index.js',
  './data/ronpyo/r01.js',
  './data/ronpyo/r02.js',
  './data/ronpyo/r03.js',
  './data/ronpyo/r04.js',
  './data/ronpyo/r05.js',
  './data/tango/units.js',
  './data/tango/index.js',
  './data/tango/w01.js',
  './data/tango/w02.js',
  './data/tango/w03.js',
  './data/tango/w04.js',
  './data/tango/w05.js',
  './data/tango/w06.js',
  './data/tango/w07.js',
  './data/tango/w08.js',
  './data/tango/w09.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)),
  );
});
