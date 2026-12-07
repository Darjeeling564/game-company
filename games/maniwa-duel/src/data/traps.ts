/**
 * 罠（道標 ＝ 兆し・合図）。SPEC 6.3。
 *
 * **v1 はすべて通常罠（trapType: 'normal'）で、開けるのは
 * 相手のバトルフェイズ・攻撃宣言時の1回だけ**（SPEC 11章）。
 * 永続罠とカウンター罠は型だけ用意して実装しない。カウンター罠は
 * チェーンが無いと無効にする対象そのものが生まれないため（SPEC 6.4）。
 *
 * 罠は**戦闘計算の前**に解決される。攻撃してきた姫神の攻撃力を下げる罠は、
 * その場の勝ち負けをひっくり返せる。
 *
 * 名前・ルビ・説明文・系統・レアリティ・イラストは maniwa-tcg と同じもので、
 * 効果だけを書き直している（SPEC 6.2）。
 *
 * **CLAUDE.md 7章5 に従い、まだ全26種ではない。**
 */
import type { TrapDef } from '../core/types.ts'

export const TRAPS: readonly TrapDef[] = [
  {
    id: 'a003', name: '交代の号令', ruby: 'こうたいのごうれい', kind: 'trap',
    trapType: 'normal',
    // 「下がれ」の合図なので、攻撃を止めて守りに回らせる
    flavor: '前線に響く一声。踏み込んだ足が、そのまま退きに変わる。',
    origin: 'china', rarity: 'common',
    onActivate: [
      { type: 'negateAttack' },
      { type: 'position', target: 'attacker', position: 'defense' },
    ],
  },
  {
    id: 'a004', name: '大癒しの祈り', ruby: 'だいいやしのいのり', kind: 'trap',
    trapType: 'normal',
    flavor: '傷は消えない。ただ、立ち上がるまでの時間だけが与えられる。',
    origin: 'india', rarity: 'common',
    onActivate: [{ type: 'lifeHeal', target: 'self', value: 1200 }],
  },
  {
    id: 'a006', name: '祟りの札', ruby: 'たたりのふだ', kind: 'trap',
    trapType: 'normal',
    // 攻撃してきた相手を弱らせる。戦闘計算の前に効くので勝敗がひっくり返る
    flavor: '踏み込んだ者にだけ貼りつく。振り上げた腕が、急に重くなる。',
    origin: 'japan', rarity: 'rare',
    onActivate: [{ type: 'atkChange', target: 'attacker', value: -1000 }],
  },
  {
    id: 'a008', name: '焦土の誓い', ruby: 'しょうどのちかい', kind: 'trap',
    trapType: 'normal',
    flavor: '退くときは、何ひとつ残さない。自分の畑も、井戸も。',
    origin: 'mesopotamia', rarity: 'common',
    onActivate: [{ type: 'lifeDamage', target: 'opponent', value: 900 }],
  },
  {
    id: 'a012', name: '神罰', ruby: 'しんばつ', kind: 'trap',
    trapType: 'normal',
    // 踏み越えた者が撃たれる。攻撃してきた1体を破壊する
    flavor: '越えてはならぬ線を越えた者に下る。理由は告げられない。',
    origin: 'greece', rarity: 'rare',
    onActivate: [{ type: 'negateAttack' }, { type: 'destroy', target: 'attacker' }],
  },
  {
    id: 'a013', name: '運命の三女神', ruby: 'うんめいのさんじょしん', kind: 'trap',
    trapType: 'normal',
    flavor: '一人が糸を紡ぎ、一人が長さを測り、一人が断つ。三人の手は止まらない。',
    origin: 'norse', rarity: 'superRare',
    onActivate: [{ type: 'draw', value: 2 }],
  },
  {
    id: 'a019', name: '金翅鳥の急襲', ruby: 'こんじちょうのきゅうしゅう', kind: 'trap',
    trapType: 'normal',
    flavor: '空の一点から落ちてくる。見上げたときには、もう爪が届いている。',
    origin: 'india', rarity: 'rare',
    onActivate: [
      { type: 'atkChange', target: 'attacker', value: -600 },
      { type: 'lifeDamage', target: 'opponent', value: 300 },
    ],
  },
  {
    id: 'a023', name: 'ギャラルホルン', kind: 'trap',
    trapType: 'normal',
    // 「攻めが来たことを告げる角笛」なので、止めて備えさせる
    flavor: '世界の終わりを告げる角笛。鳴った以上、誰も知らぬふりはできない。',
    origin: 'norse', rarity: 'superRare',
    onActivate: [{ type: 'negateAttack' }, { type: 'search', kind: 'monster' }],
  },

  // --------------------------------- 2026-10-01 追加（待ち行列5・1晩目）
  {
    id: 'a002', name: '招雷の儀', ruby: 'しょうらいのぎ', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は attachEnergy 2。こちらにエネルギーは無いので「二重の力」は
    // 表せない。雷を呼び下ろす側を採り、攻撃を止めてから場を薙ぐ形にした。
    // 罠の UR はこれが初（これまで C3 / R3 / SR2 で UR が無かった）。
    // 相手モンスター全体を破壊する札も初なので、最上位の1枚にふさわしい
    flavor: '雷を呼び下ろす秘儀。触れた者の内に、二重の力が満ちる。',
    origin: 'india', rarity: 'ultra',
    onActivate: [
      { type: 'negateAttack' },
      { type: 'destroy', target: 'opponentMonsterAll' },
    ],
  },
  {
    id: 'a007', name: '封印の陣', ruby: 'ふういんのじん', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は discardEnergy 2。「踏み入った者から力を吸い上げる」ので、
    // 攻撃を止めたうえで手札を1枚取り上げる形にした
    flavor: '地に描いた八角の陣。踏み入った者は力を吸い上げられる。',
    origin: 'china', rarity: 'rare',
    onActivate: [
      { type: 'negateAttack' },
      { type: 'discard', target: 'opponent', value: 1 },
    ],
  },

  // --------------------------------- 2026-10-02 追加（待ち行列5・2晩目）
  {
    id: 'a005', name: '招集の祈り', ruby: 'しょうしゅうのいのり', kind: 'trap',
    trapType: 'normal',
    // 攻められた側が応援を呼ぶ形。攻撃は止めない（止める罠は既に3種あるので、
    // 「受けてから立て直す」側を増やす）
    flavor: '八百万を呼び集める祝詞。応じた者が一柱、列に加わる。',
    origin: 'japan', rarity: 'common',
    onActivate: [
      { type: 'search', kind: 'monster' },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'a010', name: '双龍の采配', ruby: 'そうりゅうのさいはい', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は attachEnergy ownBenchAll。エネルギーが無いので「控えの列すべてに
    // 気が通る」を自分の姫神全体の攻撃力に読み替えた。
    // **攻撃力を上げる向きの atkChange はこれが初**（既存は相手を下げるものだけ）。
    // ターン終了で戻るので、迎え撃つ一度きりの采配になる
    flavor: '二頭の龍を従えた将の指示。控えの列すべてに気が通る。',
    origin: 'china', rarity: 'superRare',
    onActivate: [{ type: 'atkChange', target: 'ownMonsterAll', value: 600 }],
  },

  // --------------------------------- 2026-10-03 追加（待ち行列5・3晩目）
  {
    id: 'a009', name: '巫女の舞', ruby: 'みこのまい', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は gainEnergy + draw 1。エネルギーが無いので「場が清まる」側を採り、
    // 攻撃を無効にしてから引く形にした
    flavor: '鈴を鳴らして舞う奉納。場が清まり、力の巡りが早くなる。',
    origin: 'japan', rarity: 'superRare',
    onActivate: [
      { type: 'negateAttack' },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'a020', name: 'セルケトの針', ruby: 'セルケトのはり', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は applyStatus（毒）+ discardEnergy。どちらも姫神戦記には無いので、
    // 「毒に痺れて力の巡りが止まる」を**攻撃してきた姫神の弱体化と手札の剥がし**に
    // 読み替えた。attacker を狙う罠は a006 / a019 に続いて3種目
    flavor: '死者の内臓を守る蠍の女神。刺された者は毒に痺れ、力の巡りが止まる。',
    origin: 'egypt', rarity: 'rare',
    onActivate: [
      { type: 'atkChange', target: 'attacker', value: -800 },
      { type: 'discard', target: 'opponent', value: 1 },
    ],
  },

  // --------------------------------- 2026-10-04 追加（待ち行列5・4晩目）
  {
    id: 'a015', name: '死者の書', ruby: 'ししゃのしょ', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は heal ownBenchAll + searchCreature。控えという概念が無いので、
    // 「道案内」の側を採って自分のライフを戻し、次の一柱を呼ぶ形にした
    flavor: '棺に納める道案内の巻物。冥界の門番の名と、通るための言葉が記してある。',
    origin: 'egypt', rarity: 'rare',
    onActivate: [
      { type: 'lifeHeal', target: 'self', value: 600 },
      { type: 'search', kind: 'monster' },
    ],
  },
  {
    id: 'a024', name: 'レテの水', ruby: 'レテのみず', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は discardEnergy + draw 2。エネルギーが無いので「握っていた力の名前を
    // 思い出せなくなる」を**攻撃してきた姫神が攻撃を忘れる**＝無効化に読み替えた
    flavor: '冥府を流れる忘却の川。ひと口飲んだ者は、握っていた力の名前を思い出せなくなる。',
    origin: 'greece', rarity: 'rare',
    onActivate: [
      { type: 'negateAttack' },
      { type: 'draw', value: 2 },
    ],
  },

  // --------------------------------- 2026-10-05 追加（待ち行列5・5晩目）
  {
    id: 'a001', name: '天啓', ruby: 'てんけい', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg と同じ draw 3。攻撃を受けた側が次の道を示される形になる。
    // 止めない罠なので、受けてから立て直す側に入る
    flavor: '神託所に降りる啓示。問うた者の前に、進むべき道が三つ示される。',
    origin: 'greece', rarity: 'common',
    onActivate: [{ type: 'draw', value: 3 }],
  },
  {
    id: 'a014', name: '二羽の渡り', ruby: 'フギンとムニン', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は draw 2 + searchCreature。こちらでも「見聞きしたすべてを
    // 主の耳に囁く」ので、引いたうえで次の一柱を呼ぶ
    flavor: '思考と記憶の名を持つ双烏。世界を巡り、見聞きしたすべてを主の耳に囁く。',
    origin: 'norse', rarity: 'rare',
    onActivate: [
      { type: 'draw', value: 2 },
      { type: 'search', kind: 'monster' },
    ],
  },

  // --------------------------------- 2026-10-06 追加（待ち行列5・6晩目）
  {
    id: 'a018', name: '七つの門', ruby: 'ななつのもん', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は discardEnergy + switchOpponent。エネルギーが無いので
    // 「身につけたものを一つ剥ぎ取る」を手札に当て、くぐらされるほうは
    // **攻撃してきた者を守備に伏せる**形で残した
    flavor: '冥界へ下るには七つの門をくぐる。門番は一つくぐるごとに、身につけたものを一つ剥ぎ取る。',
    origin: 'mesopotamia', rarity: 'rare',
    onActivate: [
      { type: 'discard', target: 'opponent', value: 1 },
      { type: 'position', target: 'attacker', position: 'defense' },
    ],
  },
  {
    id: 'a026', name: 'ヘカの言葉', ruby: 'ヘカのことば', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は switchOpponent + damage 30 + discardEnergy。
    // 「逆らうことも隠れることもできない」ので、攻撃してきた者を伏せ、
    // ライフを削り、手札を1枚落とす。3つの働きをそのまま移した
    flavor: '魔法そのものを司る神。正しい名で呼ばれた者は、逆らうことも隠れることもできない。',
    origin: 'egypt', rarity: 'ultra',
    onActivate: [
      { type: 'position', target: 'attacker', position: 'defense' },
      { type: 'lifeDamage', target: 'opponent', value: 600 },
      { type: 'discard', target: 'opponent', value: 1 },
    ],
  },

  // --------------------------------- 2026-10-08 追加（待ち行列5・8晩目）
  {
    id: 'a022', name: '深淵の呼び声', ruby: 'しんえんのよびごえ', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は damage 20 + discardEnergy。エネルギーが無いので
    // 「応えた者は、二度と浮かんでこない」側を採り、**呼びかけに応えた者**
    // ＝攻撃してきた姫神を沈める形にした。罠なので attacker を指せる
    flavor: '海の底から呼ばれている。応えた者は、二度と浮かんでこない。',
    origin: 'cthulhu', rarity: 'superRare',
    onActivate: [
      { type: 'destroy', target: 'attacker' },
      { type: 'lifeDamage', target: 'opponent', value: 400 },
    ],
  },
  {
    id: 'a025', name: 'ドゥルガーの凱旋', ruby: 'ドゥルガーのがいせん', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は damage 30 + heal 20。姫神へのダメージはライフへ移る。
    // 回復のほうは「倒れていた者も、その姿を見て立ち上がった」をそのまま採り、
    // 墓地から1体を立たせる形にした
    flavor: '水牛の魔神を討ち取った女神が、十の腕に武器を提げて帰ってくる。倒れていた者も、その姿を見て立ち上がった。',
    origin: 'india', rarity: 'superRare',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 600 },
      { type: 'revive' },
    ],
  },
  {
    id: 'a017', name: '星からの色', ruby: 'ほしからのいろ', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は damage opponentBenchRandom 40 + draw。控えという概念が無いので、
    // 「畑の隅から順に、生きているものの色が抜けていく」を**相手の場全体から
    // 力が抜ける**形にした。40×20 = 800 を場全体に散らすので -400 とする。
    // **atkChange で opponentMonsterAll を指すのは罠で初**（attacker 3 / ownMonsterAll 1 だった）
    flavor: '隕石とともに落ちてきた、名前のない色。畑の隅から順に、生きているものの色が抜けていく。',
    origin: 'cthulhu', rarity: 'rare',
    onActivate: [
      { type: 'atkChange', target: 'opponentMonsterAll', value: -400 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'a027', name: '天命', ruby: 'てんめい', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は gainEnergy + draw 2 + discardEnergy。エネルギーの2つが
    // 意味を失うので、「天が王を選び直す。与えられていた力は静かに離れ、
    // 別の手のひらへ移っていく」をそのまま**選び直し**として書いた。
    // 相手の姫神1体が退き、こちらの墓地から1体が立つ。
    // **destroy で opponentMonsterOne を指すのは罠で初**（attacker 2 /
    // opponentMonsterAll 1 だった）。revive も罠では1種しかなかった
    flavor: '天が王を選び直す。与えられていた力は静かに離れ、別の手のひらへ移っていく。',
    origin: 'china', rarity: 'ultra',
    onActivate: [
      { type: 'destroy', target: 'opponentMonsterOne' },
      { type: 'revive' },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'a011', name: '犠牲の契約', ruby: 'ぎせいのけいやく', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は selfDamage 20 + draw 3。自傷はライフへそのまま移せるので、
    // ×20 で 400 にしただけである（SPEC 6.1）。骨格は元のまま
    flavor: '正気と引き換えに知識を得る契約。署名の墨は、いつも赤い。',
    origin: 'cthulhu', rarity: 'common',
    onActivate: [
      { type: 'lifeDamage', target: 'self', value: 400 },
      { type: 'draw', value: 3 },
    ],
  },
  {
    id: 'a021', name: '星辰の囁き', ruby: 'せいしんのささやき', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は draw 2 + applyStatus（どく）。状態異常が無いので、
    // 「囁きは誰にでも聞こえる。ただし意味は分からない」の**分からない**ほうを
    // 手札を1枚手放す形にした。
    // **discard の target に self を指すのは初**（魔法・罠とも opponent しか無かった）
    flavor: '星が正しい位置に並ぶ夜、囁きは誰にでも聞こえる。ただし意味は分からない。',
    origin: 'cthulhu', rarity: 'rare',
    onActivate: [
      { type: 'draw', value: 2 },
      { type: 'discard', target: 'self', value: 1 },
    ],
  },
  {
    id: 'a030', name: '大祓', ruby: 'おおはらえ', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は heal ownBenchAll 40 + heal ownActive 40 + draw 3。
    // ライフは1つしか無いので、前衛と控えへの回復は同じところに向く。
    // **二重に足さない。** a015 死者の書 が heal ownBenchAll 30 を lifeHeal 600 に
    // 移した先例にならい、1体あたりの値 40 を ×20 して 800 にした
    flavor: '半年ぶんの穢れを川に流す神事。負うた傷も、負わせた咎も、水に溶けて海へ下る。',
    origin: 'japan', rarity: 'ultra',
    onActivate: [
      { type: 'lifeHeal', target: 'self', value: 800 },
      { type: 'draw', value: 3 },
    ],
  },
  {
    id: 'a031', name: 'ティタノマキア', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は damage 40 + damage opponentBenchAll 20 + selfDamage 15。
    // 控えへのぶんを前衛ぶんに足して 60 とし、×20 して 1200。
    // 「勝った側も無傷では済まなかった」を自分のライフへの 300 に移した
    flavor: 'ティタン神族と十年を争った戦。天も地も割れ、勝った側も無傷では済まなかった。',
    origin: 'greece', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 1200 },
      { type: 'lifeDamage', target: 'self', value: 300 },
    ],
  },
  {
    id: 'a032', name: 'ラグナロク', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は damage opponentBenchAll 25 + heal ownBenchAll 20 + draw 2。
    // 控えが無いのでどちらもライフに向く（25×20 = 500 / 20×20 = 400）。
    // 「焼けた大地から、新しい芽がふたたび伸びる」の順に効果を並べてある
    flavor: '神々と巨人が相討ちに果てる終わりの日。焼けた大地から、新しい芽がふたたび伸びる。',
    origin: 'norse', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 500 },
      { type: 'lifeHeal', target: 'self', value: 400 },
      { type: 'draw', value: 2 },
    ],
  },
  {
    id: 'a029', name: '天命の粘土板', ruby: 'てんめいのねんばん', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は damage opponentBenchAll 30 + draw 2。控えが無いのでライフへ ×20。
    // **効果を増やしていない。** 元が2つなのでこちらも2つにした
    // （「聞いた者は等しく従わされる」を position で足したくなるが、それは移植ではなく創作になる）
    flavor: '神々の序列を定める板。掲げた者が天の命を読み上げ、聞いた者は等しく従わされる。',
    origin: 'mesopotamia', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 600 },
      { type: 'draw', value: 2 },
    ],
  },
  {
    id: 'a016', name: 'イシュタルの門', ruby: 'イシュタルのもん', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は damage opponentBenchRandom 30。控えという概念が無いので
    // ライフへ移し、×20 で 600 にした（SPEC 6.1）。
    // 「くぐるたび、身に着けた物をひとつずつ奪われる」は手札落としで表す
    flavor: '冥界へ下る七つの門。くぐるたび、身に着けた物をひとつずつ奪われる。',
    origin: 'mesopotamia', rarity: 'common',
    onActivate: [
      { type: 'discard', target: 'opponent', value: 1 },
      { type: 'lifeDamage', target: 'opponent', value: 600 },
    ],
  },
  {
    id: 'a028', name: '星辰正しき刻', ruby: 'せいしんただしきとき', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は damage opponentBenchAll 25 + applyStatus + draw。
    // 控えも状態異常も無いので、「囁きは意味を持ちはじめ、控えていた者まで
    // 巻き込んでいく」の**控えていた者**を墓地の姫神と読み替えた。
    // **revive は罠に2種しか無かった**。u006 星辰再臨 と同じ星辰の並びの札である
    flavor: '星が正しい位置に戻る刻。囁きは意味を持ちはじめ、控えていた者まで巻き込んでいく。',
    origin: 'cthulhu', rarity: 'ultra',
    onActivate: [
      { type: 'revive' },
      { type: 'lifeDamage', target: 'opponent', value: 400 },
      { type: 'draw', value: 1 },
    ],
  },

  // --------------------------------- 2026-10-20 追加（待ち行列5）
  {
    id: 'a033', name: '開口の儀', ruby: 'かいこうのぎ', kind: 'trap',
    trapType: 'normal',
    /*
     * maniwa-tcg は coinFlip 2回（1回以上の表で searchCreature + 自分60回復 +
     * 控え全体20回復）+ draw 2。コインも控えも無いので書き直す。
     *
     * 回復は**期待値を足して ×20 する**（u020 終わりなき夜 と同じ足し方）。
     *   60 + 20×1.5（控えぶんの慣例）= 90
     *   2回投げて1回以上表が出るのは 3/4 なので 90 × 0.75 = 67.5 → ライフへ 1350
     *
     * **draw 2 は落とした。** 理由を残す。
     * search は確率で割れないので丸ごと残すしかなく、元より確実になる。
     * 回復・search・draw の3つを全部載せた版を実測すると **+22.6pt** で、
     * **UR の罠7種の最大（a030 大祓 +22.3pt）さえ上回った**（SR の最大は
     * a022 深淵の呼び声 +19.2pt）。draw を1枚に減らしても +20.4pt で収まらない。
     * 落として2効果にした版が **+18.3pt** で、ようやく SR の帯の中に入る。
     *
     * **効果の数でも、これが正しい形だった。** 既存の罠で3効果なのは
     * a026 / a027 / a032 / a028 の4種で、**全部 UR である**。SR の罠6種は
     * すべて1〜2効果なので、SR で3効果なのは a033 だけになってしまっていた。
     *
     * a015 死者の書（egypt / R）が「回復＋次の一柱を呼ぶ」まったく同じ形なので、
     * これはその SR 版にあたる（回復が 600 → 1350）。
     */
    flavor: '亡骸の口を開き、息と言葉を返す儀。声が戻れば、死者はふたたび自分の名を呼べる。',
    origin: 'egypt', rarity: 'superRare',
    onActivate: [
      { type: 'lifeHeal', target: 'self', value: 1350 },
      { type: 'search', kind: 'monster' },
    ],
  },
  {
    id: 'a034', name: 'アヌンナキの裁定', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は damagePerHeads 10×7回（期待値35）+ draw 1。コインが無いので
    // 期待値をそのまま固定ダメージにし、×20 で 700 にした（SPEC 6.1）。
    // **効果を増やしていない。** 元が2つなのでこちらも2つ。
    // 「うなずいた数だけ罰が降る」の揺れは、固定値にした時点で失われる。
    // 揺れを残す効果タイプがこちらに無いので、揺れより期待値の一致を取った。
    flavor: '七柱の裁き手が並び、ひとりずつ是非を述べる。うなずいた数だけ罰が降る。',
    origin: 'mesopotamia', rarity: 'superRare',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 700 },
      { type: 'draw', value: 1 },
    ],
  },

  // --------------------------------- 2026-11-30 追加（待ち行列5）
  {
    id: 'a035', name: '鳴鏑', ruby: 'なりかぶら', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は damage opponentBenchRandom 50 + draw 1。
    //   控えへの 50 → ライフへ ×20 で 1000（SPEC 6.2）
    //   「隠れていた者の影が立つ」ので、i038 アンズーの風切羽 と同じく
    //   **表へ引き出す**形を足せるが、**元が2つなので効果は増やさない**（a034 と同じ方針）
    flavor: '鳴りながら飛ぶ矢。音の落ちた先に、隠れていた者の影が立つ。',
    origin: 'japan', rarity: 'rare',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 1000 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'a036', name: '不死の甘露', ruby: 'ふしのかんろ', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は heal ownBenchAll 20 + draw 1。控えという場所が無いので
    // 回復はライフへ移る（SPEC 6.2）。20 → ×20 で 400。
    // **i041 霊芝 と同じ中身になる**が、元の2枚も同じ効果なので揃えてよい
    flavor: '攪拌の果てに浮かんだ一滴。控えの者たちの傷から順に、ゆっくりと塞がっていく。',
    origin: 'india', rarity: 'common',
    onActivate: [
      { type: 'lifeHeal', target: 'self', value: 400 },
      { type: 'draw', value: 1 },
    ],
  },

  // --------------------------------- 2026-12-01 追加（待ち行列5）
  {
    id: 'a037', name: 'オーズレリル', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は draw 2 + heal ownActive 10。
    //   draw はそのまま。回復 10 → ライフへ ×20 で 200（SPEC 6.2）
    flavor: '詩の蜜酒を湛えた釜。一口含めば言葉が溢れ、傷の痛みも遠のくという。',
    origin: 'norse', rarity: 'common',
    onActivate: [
      { type: 'draw', value: 2 },
      { type: 'lifeHeal', target: 'self', value: 200 },
    ],
  },
  {
    id: 'a038', name: '熱砂の渦', ruby: 'ねっさのうず', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は switchOpponent + damagePerHeads 10×1。
    //   入れ替えは i036 / i038 と同じく position に移した。**「前に出た者から順に
    //   退かされ」**なので、向きは i038 の attack ではなく **defense**
    //   硬貨1回は期待値 10 ÷ 2 = 5 → ライフへ ×20 で 100
    flavor: '地平から立ちのぼる砂の柱。前に出た者から順に退かされ、肌を灼かれる。',
    origin: 'egypt', rarity: 'common',
    onActivate: [
      { type: 'position', target: 'opponentMonsterOne', position: 'defense' },
      { type: 'lifeDamage', target: 'opponent', value: 100 },
    ],
  },
  {
    id: 'a039', name: 'プロメテウスの火', ruby: 'プロメテウスのひ', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は attachEnergy ownBenchAll + gainEnergy + selfDamage 20。
    //   **エネルギーが2つとも意味を失う**（SPEC 6.2）ので、惹句の
    //   **「配り続けた」**側を採り、手札を増やす形にした（i011 / i035 と同じ考え方）。
    //   自傷 20 → 自分のライフへ ×20 で 400。**渡した者が罰を負う形は残す**
    flavor: '天から盗んだ火を、鎖に繋がれてなお人へ配り続けた。渡した者の肝は、毎朝ついばまれる。',
    origin: 'greece', rarity: 'superRare',
    onActivate: [
      { type: 'draw', value: 3 },
      { type: 'lifeDamage', target: 'self', value: 400 },
    ],
  },
  {
    id: 'a040', name: '羿の射日', ruby: 'げいのしゃじつ', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は damagePerHeads 10×9 + damage opponentBenchAll 10。
    //   硬貨9回は期待値 10 × 9 ÷ 2 = 45 → ライフへ ×20 で 900
    //   （a034 アヌンナキの裁定 と同じく、揺れより期待値の一致を取る）
    //   控え全体への 10 → i034 / u023 と同じく**場の全員の攻撃力**へ（10 → -200）
    flavor: '十の日が同時に昇り、地は焼けた。弓の名手が九つを射落とし、ひとつだけを残した。',
    origin: 'china', rarity: 'ultra',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 900 },
      { type: 'atkChange', target: 'opponentMonsterAll', value: -200 },
    ],
  },

  // --------------------------------- 2026-12-02 追加（待ち行列5の罠はこれで終わり）
  {
    id: 'a041', name: '因果の目', ruby: 'いんがのめ', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は coinFlip（damage 20 + draw 1）。
    //   **内側がダメージなので期待値**（11-29 に決めた分け方）。
    //   20 ÷ 2 = 10 → ライフへ ×20 で 200。draw も半分にはできないので、
    //   **引くほうは残して1枚**にした（0.5枚は表せない）
    flavor: '為したことは、賽の目のように巡って返る。いつ返るかだけが誰にも読めない。',
    origin: 'india', rarity: 'common',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 200 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'a042', name: 'ミストルティンの枝', ruby: 'ミストルティンのえだ', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は damage opponentBenchRandom 40 + selfDamage 10。
    //   控えへの 40 → ライフへ ×20 で 800
    //   自傷 10 → 自分のライフへ ×20 で 200。**投げた者が罰を負う形は残す**（a039 と同じ）
    flavor: '誓いを立てさせ忘れた、ただ一本の若枝。目の見えぬ手に握らせれば、狙わずとも当たる。',
    origin: 'norse', rarity: 'common',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 800 },
      { type: 'lifeDamage', target: 'self', value: 200 },
    ],
  },
  {
    id: 'a043', name: 'エレウシスの秘儀', ruby: 'エレウシスのひぎ', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は draw 2 + searchCreature + heal 10 + damage 20 の**4つ**。
    //   draw と search はそのまま。回復 10 → ライフへ 200、ダメージ 20 → ライフへ 400
    //   **効果4つの罠はこれが初めて**（姫神戦記の罠は1〜3つだった）
    flavor: '語ることを禁じられた儀。松明を手に幾段も降りた者だけが、麦の穂の意味を知って戻る。',
    origin: 'greece', rarity: 'superRare',
    onActivate: [
      { type: 'draw', value: 2 },
      { type: 'search', kind: 'monster' },
      { type: 'lifeHeal', target: 'self', value: 200 },
      { type: 'lifeDamage', target: 'opponent', value: 400 },
    ],
  },
  {
    id: 'a044', name: '羊肝の兆し', ruby: 'ようかんのきざし', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は coinFlip（gainEnergy + draw 1）。
    //   **内側が search 寄りなので、惹句の別の側を採る**（11-29 に決めた分け方の片方。
    //   i015 亀甲の卜 / i017 筊杯 と同じ）。エネルギーは意味を失うので、
    //   **「明日の戦を決める」**ほうを採って引き当てる形にした
    flavor: '犠牲の羊から取り出した肝を、粘土の模型と見比べて読む。皺の一本が明日の戦を決める。',
    origin: 'mesopotamia', rarity: 'rare',
    onActivate: [
      { type: 'search', kind: 'monster' },
      { type: 'draw', value: 1 },
    ],
  },

  // --------------------------------- 2026-12-07 追加（待ち行列5）
  {
    id: 'a045', name: '盟神探湯', ruby: 'くかたち', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は damagePerHeads 15×2回（期待値 15）。コインが無いので
    // **期待値をそのまま固定ダメージにし、×20 で 300**（a035 / a040 と同じ足し方。SPEC 6.1）。
    flavor: '熱湯に手を入れさせ、爛れたかどうかで真偽を分ける古い裁き。偽りを述べた者だけが爛れるという。',
    origin: 'japan', rarity: 'common',
    onActivate: [{ type: 'lifeDamage', target: 'opponent', value: 300 }],
  },
  {
    id: 'a046', name: '狂気の山脈', ruby: 'きょうきのさんみゃく', kind: 'trap',
    trapType: 'normal',
    // maniwa-tcg は coinFlip（damage 70 + どく）。
    //   **内側がダメージ寄りなので期待値を採る**（11-29 に決めた分け方のもう片方）。
    //   中身が2種類に混ざっているので、**数えられる両方を半分にする**（12-02 の a041 の続き）。
    //     damage 70 → 期待値 35 → ライフへ ×20 で 700
    //     どく（評価値 15）→ 期待値 7.5 → ×20 で 150。継続の毒は第2層（SPEC 6.4）なので
    //     攻撃力の低下に読み替える（i013 / i034 / i042 / i044 と同じ）
    flavor: '南極の奥に、人より古い都市の壁が立っている。踏み込んだ隊のうち、正気で戻った者はいない。',
    origin: 'cthulhu', rarity: 'superRare',
    onActivate: [
      { type: 'lifeDamage', target: 'opponent', value: 700 },
      { type: 'atkChange', target: 'opponentMonsterOne', value: -150 },
    ],
  },
]
