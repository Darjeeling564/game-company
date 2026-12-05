/**
 * 魔法（神具 ＝ 物 / 絶技 ＝ 技）。SPEC 6.3。
 *
 * **v1 はすべて通常魔法（spellType: 'normal'）。** 永続・装備・フィールド・速攻は
 * 型だけ用意して実装しない（SPEC 6.4）。
 *
 * 名前・ルビ・説明文・系統・レアリティ・イラストは maniwa-tcg と同じもので、
 * **効果だけを書き直している**（SPEC 6.2）。エネルギーが無いので
 * gainEnergy / attachEnergy / discardEnergy は意味を失い、damage も
 * 「姫神へのダメージ」から「ライフへのダメージ」に意味が変わるためである。
 *
 * 数値は maniwa-tcg の ×20（攻撃力と同じ倍率。SPEC 6.1）を目安に置いた**たたき台**で、
 * tools/sim.ts で測ってから確定する。
 *
 * **CLAUDE.md 7章5 に従い、ここはまだ全44種ではない。** v1 のデッキ2つを
 * 回すのに要る分だけを置き、ロジックとテストが安定してから残りを足す。
 */
import type { SpellDef } from '../core/types.ts'

export const SPELLS: readonly SpellDef[] = [
  // ------------------------------------------------ 神具（物）
  {
    id: 'i001', name: '神饌の香', ruby: 'しんせんのこう', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    flavor: '供物とともに焚かれる香。煙が立ちのぼるあいだ、神は人の側にいる。',
    origin: 'japan', rarity: 'common',
    onActivate: [{ type: 'lifeHeal', target: 'self', value: 800 }],
  },
  {
    id: 'i002', name: '供物の果実', ruby: 'くもつのかじつ', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    flavor: '祭壇に積まれた初物。捧げた者にだけ、次の実りが約束される。',
    origin: 'greece', rarity: 'common',
    onActivate: [{ type: 'draw', value: 1 }, { type: 'lifeHeal', target: 'self', value: 300 }],
  },
  {
    id: 'i003', name: '神託の石版', ruby: 'しんたくのせきばん', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    flavor: '問うべき言葉だけが刻まれている。答えは、読む者の側にある。',
    origin: 'mesopotamia', rarity: 'common',
    onActivate: [{ type: 'search', kind: 'monster' }],
  },
  {
    id: 'i007', name: '呪詛の釘', ruby: 'じゅそのくぎ', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // 相手1体に打ち込む札なので、ライフではなく姫神を弱らせる形にした
    flavor: '藁に打てば人に届く。打った者の名も、同じだけ削られていく。',
    origin: 'japan', rarity: 'common',
    onActivate: [{ type: 'atkChange', target: 'opponentMonsterOne', value: -700 }],
  },
  {
    id: 'i010', name: '双面の鏡', ruby: 'そうめんのかがみ', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // 「向きを変えさせる」札なので、表示形式を守備に倒す
    flavor: '覗けば裏の顔が映る。どちらが本当かは、鏡だけが知っている。',
    origin: 'china', rarity: 'common',
    onActivate: [{ type: 'position', target: 'opponentMonsterOne', position: 'defense' }],
  },
  {
    id: 'i012', name: '豊穣の壺', ruby: 'ほうじょうのつぼ', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    flavor: '底の見えない壺。汲んでも汲んでも、翌朝には満ちている。',
    origin: 'egypt', rarity: 'common',
    onActivate: [{ type: 'lifeHeal', target: 'self', value: 1000 }],
  },
  {
    id: 'i019', name: 'アグニの火箭', ruby: 'アグニのかせん', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    flavor: '火の神の矢。放たれた先で、供物も敵も同じように燃える。',
    origin: 'india', rarity: 'rare',
    onActivate: [{ type: 'lifeDamage', target: 'opponent', value: 800 }],
  },
  {
    id: 'i021', name: 'グングニル', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // 「必ず当たる槍」なので、数値比べではなく破壊にした
    flavor: '狙った的を外さぬと定められた槍。投げた者にも、もう戻らない。',
    origin: 'norse', rarity: 'ultra',
    onActivate: [{ type: 'destroy', target: 'opponentMonsterOne' }],
  },
  {
    id: 'i022', name: 'パンドラの匣', ruby: 'パンドラのはこ', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // 開ければ双方に災いが出る。最後に希望が残る、を回復で表した
    flavor: '開けてはならぬと言われた箱。災いが出尽くしたあと、底に希望が残った。',
    origin: 'greece', rarity: 'superRare',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 1000 },
      { type: 'lifeDamage', target: 'self', value: 400 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'i026', name: '黄金の林檎', ruby: 'おうごんのりんご', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    flavor: '「最も美しい者へ」と刻まれ、宴のただ中に投げ込まれた。誰の手に落ちるかで、戦は始まった。',
    origin: 'greece', rarity: 'rare',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 500 },
      { type: 'draw', value: 1 },
    ],
  },

  // ------------------------------------------------ 絶技（技）
  // requires は maniwa-tcg の UltimateCard.requires をそのまま引き継いでいる。
  // 遊戯王の「自分フィールドに《X》が存在する場合に発動できる」と同じ形（SPEC 6.3）。
  {
    id: 'u001', name: '天叢焼', ruby: 'あめのむらやき', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 'f002',
    flavor: '生まれた瞬間に母を焼いた火が、そのまま戦場を舐める。カグツチEXの極み。',
    origin: 'japan', rarity: 'ultra',
    onActivate: [{ type: 'lifeDamage', target: 'opponent', value: 1600 }],
  },
  {
    id: 'u011', name: '焼き払う剣', ruby: 'やきはらうつるぎ', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 'f003',
    flavor: '世界の果てで振るわれる炎の剣。振り下ろされた後には、灰しか残らない。',
    origin: 'norse', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 1000 },
      { type: 'destroy', target: 'opponentMonsterOne' },
    ],
  },
  {
    id: 'u016', name: '血より生る神', ruby: 'ちよりなるかみ', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 'f001',
    // 「斬られた体から神々が生まれた」話なので、墓地から戻す形にした
    flavor: '切り裂かれた体から、次々と神が生まれ落ちる。終わりが始まりに変わる瞬間。',
    origin: 'japan', rarity: 'ultra',
    onActivate: [{ type: 'lifeDamage', target: 'opponent', value: 600 }, { type: 'revive' }],
  },
  {
    id: 'u006', name: '星辰再臨', ruby: 'せいしんさいりん', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 'w002',
    flavor: '星が正しい位置に戻るとき、海の底で待つものが目を覚ます。',
    origin: 'cthulhu', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 1400 },
      { type: 'lifeDamage', target: 'self', value: 300 },
    ],
  },
  {
    id: 'u010', name: '大地震', ruby: 'おおなゐ', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 'w001',
    // 「地を揺らす」ものなので、場全体に効く形にした
    flavor: '三叉の矛が海底を突くと、陸がまるごと揺れる。地を揺らすのも海の神の業である。',
    origin: 'greece', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 800 },
      { type: 'atkChange', target: 'opponentMonsterAll', value: -600 },
    ],
  },
  {
    id: 'u019', name: '千の御名', ruby: 'せんのみな', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 'w010',
    flavor: '千の名で呼ばれる者。名を呼ぶたび、違う姿でそこにいる。',
    origin: 'india', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 900 },
      { type: 'draw', value: 1 },
      { type: 'lifeHeal', target: 'self', value: 400 },
    ],
  },

  // --------------------------------- 2026-10-01 追加（待ち行列5・1晩目）
  {
    id: 'i009', name: '生贄の刃', ruby: 'いけにえのやいば', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は selfDamage 10 + draw 2。こちらは姫神ではなくライフが削れる
    flavor: '己の血を捧げる儀式刀。痛みと引き換えに知恵を得る。',
    origin: 'mesopotamia', rarity: 'common',
    onActivate: [
      { type: 'lifeDamage', target: 'self', value: 200 },
      { type: 'draw', value: 2 },
    ],
  },
  {
    id: 'i011', name: '冥府の渡し銭', ruby: 'めいふのわたしせん', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は discardEnergy。こちらにエネルギーは無いので、
    // 「渡し銭を払えない」側を採り、手札から1枚を取り上げる形にした。
    // discard を使う最初のカードになる
    flavor: '死者の口に含ませる銭。払えぬ者は岸で立ち尽くす。',
    origin: 'norse', rarity: 'common',
    onActivate: [{ type: 'discard', target: 'opponent', value: 1 }],
  },

  // --------------------------------- 2026-10-02 追加（待ち行列5・2晩目）
  {
    id: 'i006', name: '不死の霊薬', ruby: 'ふしのれいやく', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は heal 30。姫神ではなくライフが戻る。「量は限られている」ので
    // a004 大癒しの祈り（1200）より控えめに置く
    flavor: '仙人が練り上げた丹薬。飲めば傷は塞がるが、量は限られている。',
    origin: 'china', rarity: 'rare',
    onActivate: [{ type: 'lifeHeal', target: 'self', value: 600 }],
  },
  {
    id: 'i016', name: '銀の鍵', ruby: 'ぎんのかぎ', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は switchOpponent + searchCreature。入れ替えが無いので
    // 「門を開く」側だけを採り、開ける先を魔法にした。
    // search kind: 'spell' を使う最初のカードになる
    flavor: '幾つもの門を開く鍵。持つ者は、いま立つ世界の外側へ踏み出せる。',
    origin: 'cthulhu', rarity: 'rare',
    onActivate: [
      { type: 'search', kind: 'spell' },
      { type: 'draw', value: 1 },
    ],
  },

  // --------------------------------- 2026-10-03 追加（待ち行列5・3晩目）
  {
    id: 'u002', name: '世界樹の恵み', ruby: 'せかいじゅのめぐみ', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 's001',
    // maniwa-tcg は damage 100 + heal self 20。×20 でライフに置き換える。
    // 回復800はダメージ2000より小さい（SPEC 8.2 と同じ趣旨）
    flavor: '枝が天を覆い、根が泉を汲み上げる。傷つきながらも立ち続ける大樹の力。',
    origin: 'norse', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 2000 },
      { type: 'lifeHeal', target: 'self', value: 800 },
    ],
  },
  {
    id: 'u005', name: '神威の雷', ruby: 'しんいのいかずち', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 't003',
    // maniwa-tcg は damage 120 + selfDamage 20。反動はライフへの自傷になる。
    // 対応姫神のゼウスEX は召喚時に場を薙ぐので、こちらは真正面からの一撃にした
    flavor: '天が裂け、逆らう者の上にだけ落ちる。神々の王が下す最後の答え。',
    origin: 'greece', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 2400 },
      { type: 'lifeDamage', target: 'self', value: 400 },
    ],
  },

  // --------------------------------- 2026-10-04 追加（待ち行列5・4晩目）
  {
    id: 'i013', name: '劫初の猛毒', ruby: 'ごうしょのもうどく', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は damage 10 + 毒。姫神戦記に継続の毒は無い（SPEC 6.4 の第2層）ので、
    // 「飲み干すまで効き続ける」側を**攻撃力の低下**に読み替えた。
    // 相手の姫神すべてに効くのは、海ごと毒された話だから
    flavor: '乳海を攪拌したとき、甘露より先に湧き出た毒。世界を焼くまえに飲み干された。',
    origin: 'india', rarity: 'rare',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 200 },
      { type: 'atkChange', target: 'opponentMonsterAll', value: -400 },
    ],
  },
  {
    id: 'i023', name: '八尺瓊勾玉', ruby: 'やさかにのまがたま', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は heal 30 + attachEnergy。エネルギーが無いので「隠れた光を招き出す」側を
    // 採り、墓地から1体を呼び戻す形にした。回復と復活を組むのは魔法では初
    flavor: '三種の神器のひとつ。岩戸の前に掲げられ、隠れた光を招き出した玉。',
    origin: 'japan', rarity: 'ultra',
    onActivate: [
      { type: 'lifeHeal', target: 'self', value: 600 },
      { type: 'revive' },
    ],
  },

  // --------------------------------- 2026-10-05 追加（待ち行列5・5晩目）
  {
    id: 'i014', name: '真理の羽根', ruby: 'しんりのはね', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は discardEnergy + draw 1。エネルギーが無いので
    // 「偽りを載せた皿は重く傾く」を**相手の手札を落とす**側に読み替えた。
    // 釣り合わせる話なので、こちらは1枚引いて枚数を戻す
    flavor: '死者の心臓と釣り合わせる一枚。偽りを載せた皿は、必ず重く傾く。',
    origin: 'egypt', rarity: 'rare',
    onActivate: [
      { type: 'discard', target: 'opponent', value: 1 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'i020', name: 'ウシャブティ', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は attachEnergy ownBenchAll。エネルギーが無いので
    // 「名を呼ばれた数だけ起き上がる」側を採り、墓地から1体を立たせる形にした。
    // 代わりに働く人形なので、立たせるだけで打点は持たない
    flavor: '墓に納める従者の人形。死者の代わりに畑を耕すよう、名を呼ばれた数だけ起き上がる。',
    origin: 'egypt', rarity: 'superRare',
    onActivate: [{ type: 'revive' }],
  },

  // --------------------------------- 2026-10-06 追加（待ち行列5・6晩目）
  {
    id: 'i024', name: '天の牡牛の角', ruby: 'あめのおうしのつの', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は damage opponentBenchAll + discardEnergy。控えもエネルギーも
    // 無いので、「踏み荒らされた地は七年のあいだ実らない」側を採り、
    // **相手の場の全員を弱らせる**形に読み替えた。剥ぎ取るほうは手札に当てる
    flavor: '天から降された牡牛の角。踏み荒らされた地は七年のあいだ実らない。',
    origin: 'mesopotamia', rarity: 'superRare',
    onActivate: [
      { type: 'atkChange', target: 'opponentMonsterAll', value: -400 },
      { type: 'discard', target: 'opponent', value: 1 },
    ],
  },
  {
    id: 'i028', name: 'ウジャトの眼', ruby: 'ウジャトのめ', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は damage 35 + heal 20 + searchCreature。姫神へのダメージが
    // ライフへ移るだけで、3つの働き（射抜く・癒す・見通す）はそのまま残る。
    // 回復はダメージより小さく保つ（SPEC 8.2 と同じ向き）
    flavor: '抉り取られ、月の数だけ欠けたのち、ふたたび満ちた眼。見通し、癒し、そして射抜く。',
    origin: 'egypt', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 700 },
      { type: 'lifeHeal', target: 'self', value: 400 },
      { type: 'search', kind: 'monster' },
    ],
  },

  // --------------------------------- 2026-10-08 追加（待ち行列5・8晩目）
  {
    id: 'i004', name: '聖油の壺', ruby: 'せいゆのつぼ', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は gainEnergy。エネルギーが無いので「注がれた者は、その日に限り
    // 二度の力を得る」側を採った。atkChange は**ターン終了で戻る**ので、
    // 「その日に限り」がそのまま効果の寿命になる
    flavor: '王の戴冠に用いる香油。注がれた者は、その日に限り二度の力を得る。',
    origin: 'egypt', rarity: 'rare',
    onActivate: [{ type: 'atkChange', target: 'ownMonsterOne', value: 600 }],
  },
  {
    id: 'i027', name: 'ネクロノミコン', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は draw 4 + gainEnergy + attachEnergy + selfDamage 20。
    // エネルギー2つは意味を失うが、「読み解いた者は世界の裏側を知り、
    // 知った量だけ正気を手放す」という骨格は draw と自傷だけで立つ
    flavor: '狂えるアラブ人が書き遺した書。読み解いた者は世界の裏側を知り、知った量だけ正気を手放す。',
    origin: 'cthulhu', rarity: 'ultra',
    onActivate: [
      { type: 'draw', value: 4 },
      { type: 'lifeDamage', target: 'self', value: 400 },
    ],
  },
  {
    id: 'i015', name: '亀甲の卜', ruby: 'きっこうのぼく', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は coinFlip + draw。コイン判定が無いので、「罅で吉凶を読み、
    // 王はこれに従って兵を出した」のうち**読んで備える**側を採った。
    // **search の kind に trap を指すのは魔法で初**（monster 2 / spell 1 だった）
    flavor: '亀の甲を焼き、生じた罅で吉凶を読む。王はこれに従って兵を出した。',
    origin: 'china', rarity: 'rare',
    onActivate: [
      { type: 'search', kind: 'trap' },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'i018', name: '狂気の囁き', ruby: 'きょうきのささやき', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は damagePerHeads value20 count2（期待値20）。コインが無いので
    // 期待値をそのまま固定ダメージにし、×20 で 400 にした（SPEC 6.1）。
    // 「聞き取れた回数だけ正気が削れる」の削れるほうは手札落としで表す。
    // discard は魔法で3種しかない薄い効果である
    flavor: '深海の底で眠る者が漏らす寝言。意味を成さない音だが、聞き取れた回数だけ正気が削れる。',
    origin: 'cthulhu', rarity: 'rare',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 400 },
      { type: 'discard', target: 'opponent', value: 1 },
    ],
  },
  {
    id: 'i008', name: '星辰の羅針', ruby: 'せいしんのらしん', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は draw + gainEnergy。エネルギーが無いので、
    // 「指す先を見た者は帰らない」のほうを骨格に採った。針が指した姫神は帰らない。
    // **destroy は魔法に2種しかない薄い効果である。**
    // 覗いた側も無事では済まないので、自分のライフを 200 払う
    flavor: '星の位置が正しいときだけ針が動く。指す先を見た者は帰らない。',
    origin: 'cthulhu', rarity: 'superRare',
    onActivate: [
      { type: 'destroy', target: 'opponentMonsterOne' },
      { type: 'lifeDamage', target: 'self', value: 200 },
    ],
  },
  {
    id: 'i017', name: '筊杯', ruby: 'きょうはい', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は coinFlip（gainEnergy）+ draw。コイン判定が無いので、
    // 「神意を問い、吉と出た者にだけ力が下りる」の**問うて引き当てる**側を採った
    flavor: '神前に投げる三日月形の木片。表と裏の出方で神意を問い、吉と出た者にだけ力が下りる。',
    origin: 'china', rarity: 'rare',
    onActivate: [
      { type: 'search', kind: 'monster' },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'u007', name: '天岩戸開', ruby: 'あまのいわとびらき', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 'l001',
    // maniwa-tcg は damage 100 + draw 2。打点はライフへ移して ×20（SPEC 6.1）。
    // 「隠れていたものがすべて見える」は **position を 'attack' にする**のがそのまま合う。
    // effects.ts の position は裏側のモンスターを表にしてから向きを変えるので、
    // 伏せた札が全部めくれる。**position に 'attack' を指すのは初**（既存はすべて 'defense'）
    flavor: '閉ざされた岩戸が開き、世界に光が戻る。隠れていたものがすべて見える。',
    origin: 'japan', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 1800 },
      { type: 'position', target: 'opponentMonsterAll', position: 'attack' },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'u012', name: '九歩の雷', ruby: 'きゅうほのいかずち', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 't004',
    // maniwa-tcg は damage 90 + selfDamage 10。どちらもライフへそのまま移せるので
    // ×20 しただけである。「返り血の毒を浴び、九歩あゆんで倒れる」が自傷にあたる
    flavor: '大蛇の頭を砕いた槌。返り血の毒を浴び、九歩あゆんで倒れると知りながら振るう。',
    origin: 'norse', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 1800 },
      { type: 'lifeDamage', target: 'self', value: 200 },
    ],
  },
  {
    id: 'u013', name: '五色の石', ruby: 'ごしきのいし', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 'e009',
    // maniwa-tcg は damage 80 + heal self 20。姫神への回復はライフの回復に移る。
    // 「世界が繕われるあいだ、己の傷もまた閉じていく」がそのまま残る
    flavor: '崩れた天の裂け目を、練り上げた五色の石で塞ぐ。世界が繕われるあいだ、己の傷もまた閉じていく。',
    origin: 'china', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 1600 },
      { type: 'lifeHeal', target: 'self', value: 400 },
    ],
  },
  {
    id: 'u020', name: '終わりなき夜', ruby: 'おわりなきよる', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 'd010',
    // maniwa-tcg は damage 75 + damagePerHeads 20×3（期待値30）。コイン判定が無いので
    // 期待値を足した 105 を ×20 して 2100 にした（SPEC 6.1）。
    // 「斬られても翌日にはまた地平へ戻り、夜ごと同じ戦いが繰り返される」は
    // **墓地から戻す**のがそのまま合う。revive は魔法に3種しかない薄い効果でもある
    flavor: '日輪の船を待ち伏せる大蛇。斬られても翌日にはまた地平へ戻り、夜ごと同じ戦いが繰り返される。',
    origin: 'egypt', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 2100 },
      { type: 'revive' },
    ],
  },
  {
    id: 'u009', name: '光芒一閃', ruby: 'こうぼういっせん', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 'l009',
    // maniwa-tcg は damage 120 + discardEnergy。打点はライフへ移して ×20。
    // エネルギーが無いので、剥がしは手札落としに置き換える（i018 と同じ扱い）
    flavor: '影が追いつくより先に、光は直線を抜けきっている。並んだ者はもう見えない。',
    origin: 'original', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 2400 },
      { type: 'discard', target: 'opponent', value: 1 },
    ],
  },
  {
    id: 'u015', name: 'アメン＝ラーの顕現', ruby: 'アメン＝ラーのけんげん', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 'k009',
    // maniwa-tcg は damage 100 のみ。×20 してライフへ移すだけで形が変わらない
    flavor: '隠れていた風が姿を現し、王として立つ。名を知られた瞬間、その息はすべてを薙ぎ払う。',
    origin: 'egypt', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 2000 },
    ],
  },
  {
    id: 'u021', name: '指南車', ruby: 'しなんしゃ', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 'e011',
    // maniwa-tcg は switchOpponent + damage 100。入れ替えという概念が無いので、
    // 「隠れた者は引きずり出され、帝の正面に立たされる」を
    // **1体だけ表の攻撃表示にする**形にした。
    // **position で opponentMonsterOne に 'attack' を指すのは初**
    // （既存は opponentMonsterOne/defense・opponentMonsterAll/attack・attacker/defense）
    flavor: '霧に巻かれても南を指しつづける車。隠れた者は引きずり出され、帝の正面に立たされる。',
    origin: 'china', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 2000 },
      { type: 'position', target: 'opponentMonsterOne', position: 'attack' },
    ],
  },
  {
    id: 'u022', name: '原初の海', ruby: 'げんしょのうみ', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 'w011',
    // maniwa-tcg は damage 90 + damage opponentBenchAll 20。控えが無いので、
    // 控えへのぶんを期待値どおり足して 90 + 20×1.5 = 120 とし、×20 して 2400 にした
    flavor: '真水と塩水が分かれる前の海。すべてはここから生まれ、呑まれれば元のひとつに戻る。',
    origin: 'mesopotamia', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 2400 },
    ],
  },
  {
    id: 'u003', name: '黄の印', ruby: 'きいろのしるし', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 'k006',
    // maniwa-tcg は damage 120 + discardEnergy 1。エネルギーが無いので剥がしは意味を失う。
    // 「読めた者から崩れていく」を姫神1体の破壊に移した。u011 焼き払う剣が
    // 同じ damage + discardEnergy を lifeDamage + destroy に移した先例に合わせ、
    // 破壊のぶんライフを 2400 → 2000 に落としてある。
    // **discardEnergy を discard（手札破壊）に移すと u009 光芒一閃 と効果が1バイト違わず重なる**
    flavor: '風がかたちを変え、見てはならない印を空に描く。読めた者から崩れていく。',
    origin: 'cthulhu', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 2000 },
      { type: 'destroy', target: 'opponentMonsterOne' },
    ],
  },
  {
    id: 'u004', name: '地底の眠り', ruby: 'ちていのねむり', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 'e008',
    // maniwa-tcg は damage 100 + damage opponentBenchAll 10。控えが無いので、
    // 控えへのぶんを「泥に沈んで動きが鈍る」= 相手全体の攻撃力低下に移した。
    // **単体寄り**（100 / 控え10）の配分をそのまま保つため、ライフは ×20 の 2000 を据え置き、
    // 全体への弱体は u014 四方の風（全体寄り）より小さい -400 にしてある
    flavor: '黒い泥が洞窟から溢れ出す。沈んだものは二度と形を取り戻さない。',
    origin: 'cthulhu', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 2000 },
      { type: 'atkChange', target: 'opponentMonsterAll', value: -400 },
    ],
  },
  {
    id: 'u008', name: '這い寄る混沌', ruby: 'はいよるこんとん', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 'd001',
    // maniwa-tcg は damage 100 + applyStatus poisoned。毒が無いので、
    // 「千の貌のどれが本物か」を**相手全体を守備表示に倒す**形に移した。
    // 毒を atkChange に移す先例（i013 / a020）もあるが、それだと u004 地底の眠り と
    // 同じ形になる。貌が入れ替わる札なので position のほうが素直である
    flavor: '千の貌のどれが本物か、誰も言い当てられない。答えを探した者から壊れる。',
    origin: 'cthulhu', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 2000 },
      { type: 'position', target: 'opponentMonsterAll', position: 'defense' },
    ],
  },
  {
    id: 'u014', name: '四方の風', ruby: 'しほうのかぜ', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 't009',
    // maniwa-tcg は damage 70 + damage opponentBenchAll 15。**全体寄り**の配分なので、
    // ライフは ×20 の 1400 に留め、四方の風が全体を縛るぶんを -600 に寄せた。
    // u004 地底の眠り（単体寄り・2000 / -400）と逆の重みづけで、元の配分を保っている
    flavor: '四方から呼んだ風で大蛇の腹を膨らませ、動けなくしてから射抜く。裂けた体は天と地に分けられた。',
    origin: 'mesopotamia', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 1400 },
      { type: 'atkChange', target: 'opponentMonsterAll', value: -600 },
    ],
  },
  {
    id: 'u025', name: '千匹の仔', ruby: 'せんびきのこ', kind: 'spell',
    spellType: 'normal', form: 'art', requires: 's003',
    // maniwa-tcg は damage 70 + damage opponentBenchAll 10。控えが無いので、
    // 控えへのぶんを期待値どおり足して 70 + 10×1.5 = 85 とし、×20 して 1700 にした
    // （u022 原初の海 と同じ足し方）。森の底を埋め尽くす札なので、逃げ場をなくす形で
    // ライフに一度に通す
    flavor: '黒山羊の胎から仔が溢れ、森の底を埋め尽くす。踏み分けて進む隙間は、もうどこにも無い。',
    origin: 'cthulhu', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 1700 },
    ],
  },
  {
    id: 'i029', name: '軒轅剣', ruby: 'けんえんけん', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は damage 35 + damage opponentBenchRandom 20 + discardEnergy 1。
    // 3つの効果をそれぞれ1対1で移した。
    //   前衛へのダメージ 35 → ライフへ ×20
    //   控えへのダメージ → **「構えた力を削ぎ落とす」**ので相手全体の攻撃力低下
    //     （a017 星からの色 が benchRandom を atkChange opponentMonsterAll に移した先例）
    //   エネルギー剥がし → 手札破壊（既存の多数派）
    flavor: '黄帝が蚩尤を討ったときの剣。抜けば刃の光が後ろに控える者まで届き、構えた力を削ぎ落とす。',
    origin: 'china', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 700 },
      { type: 'atkChange', target: 'opponentMonsterAll', value: -400 },
      { type: 'discard', target: 'opponent', value: 1 },
    ],
  },
  {
    id: 'i030', name: '運命の粘土板', ruby: 'うんめいのねんどばん', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は switchOpponent + discardEnergy 2 + draw 3。こちらも1対1で移した。
    //   入れ替え → 「立つ場所が入れ替わる」ので表示形式を倒す
    //   エネルギー剥がし2 → 手札破壊2
    //   draw 3 はそのまま
    // **神具の position はこれで2種目**（それまで i010 双面の鏡 の1種だけだった）
    flavor: '天の定めが刻まれた板。書き換えられた者は、立つ場所も蓄えた力も、気づかぬうちに入れ替わっている。',
    origin: 'mesopotamia', rarity: 'ultra',
    onActivate: [
      { type: 'position', target: 'opponentMonsterOne', position: 'defense' },
      { type: 'discard', target: 'opponent', value: 2 },
      { type: 'draw', value: 3 },
    ],
  },
  {
    id: 'i005', name: '護符の紐', ruby: 'ごふのひも', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は attachEnergy。エネルギーが無いので、「結び目のひとつひとつが
    // 力を宿す」の**結び目の数だけ力が乗る**ほうを採り、場の全員に乗せる形にした。
    // **atkChange で ownMonsterAll を指すのは魔法で初**
    // （opponentMonsterOne / opponentMonsterAll / ownMonsterOne はあった）。
    // 祈りの紐なので、自分のライフも少し戻る
    flavor: '手首に結ぶ祈りの紐。結び目のひとつひとつが力を宿す。',
    origin: 'india', rarity: 'superRare',
    onActivate: [
      { type: 'atkChange', target: 'ownMonsterAll', value: 400 },
      { type: 'lifeHeal', target: 'self', value: 400 },
    ],
  },
  {
    id: 'i025', name: '九鼎', ruby: 'きゅうてい', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は gainEnergy + draw + searchCreature。エネルギーが意味を失うので、
    // 「天下が定まったことの証し」のほうを採った。鼎が据わると場が動かなくなる。
    // **position は魔法に1種しか無かった**（opponentMonsterOne を守備にするもの）。
    // ここで場全体に広げる
    flavor: '禹が九州の金を集めて鋳た九つの鼎。王朝が移るたびに運ばれ、天下が定まったことの証しとされた。',
    origin: 'china', rarity: 'superRare',
    onActivate: [
      { type: 'position', target: 'opponentMonsterAll', position: 'defense' },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'i031', name: 'アイギス', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は damagePerHeads 30×3 + heal ownActive 30 + draw 1。
    // コインが無いので**期待値を足して ×20 する**（u020 終わりなき夜 と同じ足し方）。
    //   damagePerHeads 30×3 の期待値は 45 → ライフへ 900
    //   前衛への回復 30 → 自分のライフへ 600
    //   draw 1 はそのまま
    // 3つの効果を1対1で移してあり、数を増やしていない
    flavor: '女神の胸甲。縁に据えたゴルゴンの首が、覗き込んだ者の足を縫い止める。',
    origin: 'greece', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 900 },
      { type: 'lifeHeal', target: 'self', value: 600 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'i032', name: 'スダルシャナ', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は damage 40 + damage opponentBenchRandom 30 + draw 1。
    //   前衛へのダメージ 40 → ライフへ ×20 で 800
    //   控えへの一撃 → **「隠れていた首も落ちている」**ので姫神1体の破壊に移した。
    //     i029 軒轅剣 では同じ控えへの一撃を atkChange に移したが、あちらの惹句は
    //     「構えた力を削ぎ落とす」で、こちらは首が落ちる札なので破壊のほうが素直
    //   draw 1 はそのまま
    flavor: '円盤は投げた者の手に必ず戻る。飛び去るあいだに、狙った首も、隠れていた首も落ちている。',
    origin: 'india', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 800 },
      { type: 'destroy', target: 'opponentMonsterOne' },
      { type: 'draw', value: 1 },
    ],
  },

  // --------------------------------- 2026-11-28 追加（待ち行列5）
  {
    id: 'i033', name: '八咫鏡', ruby: 'やたのかがみ', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は searchCreature + heal ownActive 40 + draw 1。
    //   姫神のサーチはそのまま search kind: 'monster'
    //   前衛の回復 40 → ライフへ ×20 で 800（i006 不死の霊薬 と同じ読み替え）
    //   draw 1 はそのまま
    flavor: '岩戸の前に掲げられた鏡。覗き込んだ者は、自分が何であったかを思い出す。',
    origin: 'japan', rarity: 'superRare',
    onActivate: [
      { type: 'search', kind: 'monster' },
      { type: 'lifeHeal', target: 'self', value: 800 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'i034', name: 'シギュンの鉢', ruby: 'シギュンのはち', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は 毒 + damage opponentBenchAll 20。
    //   継続の毒は無い（SPEC 6.4 の第2層）ので、i013 劫初の猛毒 と同じく
    //   **攻撃力の低下**に読み替えた。鉢を離れた隙に滴るので、落ちる先は場の全員
    //   控えへの 20 → ライフへ ×20 で 400（SPEC 6.2 のとおり damage はライフへ移る）
    flavor: '縛められた者の上で蛇が滴らせる毒を、妻が受け止めつづける鉢。空けに離れた隙だけ、毒は落ちる。',
    origin: 'norse', rarity: 'superRare',
    onActivate: [
      { type: 'atkChange', target: 'opponentMonsterAll', value: -400 },
      { type: 'lifeDamage', target: 'opponent', value: 400 },
    ],
  },
  {
    id: 'i035', name: '神楽鈴', ruby: 'かぐらすず', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は discardEnergy + heal ownActive 20。
    //   エネルギーが無いので、i011 冥府の渡し銭 と同じく手札を1枚取り上げる形にした。
    //   「まとわりついた穢れがどこにも留まれない」ので、落ちるのは相手の手元
    //   前衛の回復 20 → ライフへ ×20 で 400
    flavor: '舞い手が振る十二の鈴。音の渡るあいだ、まとわりついた穢れはどこにも留まれない。',
    origin: 'japan', rarity: 'rare',
    onActivate: [
      { type: 'discard', target: 'opponent', value: 1 },
      { type: 'lifeHeal', target: 'self', value: 400 },
    ],
  },
  {
    id: 'i036', name: '聖甲虫の護符', ruby: 'せいこうちゅうのごふ', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は switchOpponent + draw 1。
    //   i016 銀の鍵 では入れ替えを落としたが、**こちらは position で素直に表せる。**
    //   惹句が「昼と夜が入れ替わるように、向かい合う者も入れ替わる」なので、
    //   相手の姫神1体の表示形式を変える形に移した
    //   draw 1 はそのまま
    flavor: '日輪を転がす甲虫を象った護符。昼と夜が入れ替わるように、向かい合う者も入れ替わる。',
    origin: 'egypt', rarity: 'common',
    onActivate: [
      { type: 'position', target: 'opponentMonsterOne', position: 'defense' },
      { type: 'draw', value: 1 },
    ],
  },

  // --------------------------------- 2026-11-29 追加（待ち行列5）
  {
    id: 'i037', name: 'ドラウプニル', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は draw 3 + searchCreature。**どちらも姫神戦記にそのままある**ので、
    // 読み替えの要らない珍しい1枚になる
    flavor: '九夜ごとに八つの指輪を滴らせる腕輪。手にした者のまわりには、いつも余りがある。',
    origin: 'norse', rarity: 'rare',
    onActivate: [
      { type: 'draw', value: 3 },
      { type: 'search', kind: 'monster' },
    ],
  },
  {
    id: 'i038', name: 'アンズーの風切羽', ruby: 'アンズーのかざきりばね', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は damage opponentBenchRandom 30 + switchOpponent。
    //   控えへの 30 → ライフへ ×20 で 600（SPEC 6.2）
    //   入れ替えは i036 聖甲虫の護符 と同じく position に移した。ただし惹句が
    //   **「隠れていたものが引きずり出される」**なので、向きは defense ではなく attack
    flavor: '天命の書を奪った大鷲の風切羽。ひと煽りで、隠れていたものが引きずり出される。',
    origin: 'mesopotamia', rarity: 'rare',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 600 },
      { type: 'position', target: 'opponentMonsterOne', position: 'attack' },
    ],
  },
  {
    id: 'i039', name: 'アルジュナの箭筒', ruby: 'アルジュナのやづつ', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は damagePerHeads 10×2 + draw 1。硬貨判定が無いので**期待値**を採った。
    //   10 × 2 ÷ 2 = 10 → ライフへ ×20 で 200
    flavor: '汲んでも尽きぬ矢を蓄えた箭筒。番えた数だけ、狙いは分かれて飛ぶ。',
    origin: 'india', rarity: 'common',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 200 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'i040', name: 'ユゴスの黒石', ruby: 'ユゴスのこくせき', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は coinFlip（damage 30）。i015 亀甲の卜 / i017 筊杯 では
    // **惹句の別の側（読む・問う）を採って search にした**が、
    // **こちらは内側がダメージなので、同じ手は使えない。** 期待値で移す。
    //   30 ÷ 2 = 15 → ライフへ ×20 で 300
    flavor: '星間を越えて届いた黒い石。覗き込んで呼べば、ときどき何かが応える。',
    origin: 'cthulhu', rarity: 'common',
    onActivate: [{ type: 'lifeDamage', target: 'opponent', value: 300 }],
  },

  // --------------------------------- 2026-11-30 追加（待ち行列5）
  {
    id: 'i041', name: '霊芝', ruby: 'れいし', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は heal ownBenchAll 20 + draw 1。控えという場所が無いので、
    // 回復はライフへ移る（SPEC 6.2）。20 → ×20 で 400
    flavor: '仙境の岩陰にだけ生える瑞草。欠片を分け合えば、控えの者まで息を吹き返す。',
    origin: 'china', rarity: 'common',
    onActivate: [
      { type: 'lifeHeal', target: 'self', value: 400 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'i042', name: 'アペプの吐息', ruby: 'アペプのといき', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は どく。継続の毒は第2層（SPEC 6.4）なので v1 に無く、
    // i013 劫初の猛毒 / i034 シギュンの鉢 と同じく**攻撃力の低下**に読み替えた。
    // 毒の評価値 15 → ×20 で 300。相手1体にだけ吐きかける札なので対象は1体
    flavor: '日輪を呑む大蛇が闇の底で吐く息。触れた者は陽の下に戻っても毒が抜けない。',
    origin: 'egypt', rarity: 'common',
    onActivate: [{ type: 'atkChange', target: 'opponentMonsterOne', value: -300 }],
  },

  // --------------------------------- 2026-12-05 追加（待ち行列5）
  {
    id: 'i043', name: 'ヒュギエイアの杯', ruby: 'ヒュギエイアのさかずき', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は heal ownBenchAll 30 + draw 2。控えという場所が無いので
    // 回復はライフへ移る（SPEC 6.2）。30 → ×20 で 600。i041 霊芝 と同じ読み替え。
    // 惹句の「控えの者」はこちらに無い言葉だが、**5項目は原典と一致させる決まり**なので
    // そのまま持ってきている（i041 も同じ）
    flavor: '医神の娘が捧げ持つ杯。蛇が口をつけた薬は、控えの者まで一口ずつ行き渡る。',
    origin: 'greece', rarity: 'rare',
    onActivate: [
      { type: 'lifeHeal', target: 'self', value: 600 },
      { type: 'draw', value: 2 },
    ],
  },
  {
    id: 'i044', name: 'ロキの戒め', ruby: 'ロキのいましめ', kind: 'spell',
    spellType: 'normal', form: 'artifact',
    // maniwa-tcg は discardEnergy 1 + どく。エネルギーが無いので discard に読み替え
    // （i011 冥府の渡し銭 と同じ）、継続の毒は第2層なので攻撃力の低下に読み替えた
    // （i013 / i034 / i042 と同じ）。毒の評価値 15 → ×20 で 300。
    // **i034 シギュンの鉢 と対になる札**で、あちらは毒を受け止める鉢、こちらは滴る側
    flavor: '子の腸で岩に縛られた神。頭上の蛇から滴る毒を、妻が鉢で受け止め続けている。',
    origin: 'norse', rarity: 'rare',
    onActivate: [
      { type: 'discard', target: 'opponent', value: 1 },
      { type: 'atkChange', target: 'opponentMonsterOne', value: -300 },
    ],
  },
]
