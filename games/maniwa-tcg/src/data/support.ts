/**
 * キャラ以外のカード定義。アイテム・行動・絶技（SPEC 16章）。
 *
 * 効果はすべてデータで表現し、関数や switch は書かない（CLAUDE.md 4章）。
 * 解釈は core/effects.ts に一元化されているので、ここに足すだけで動く。
 *
 * 系統は8神話に散らす。イラストの題材にするため、どの神話の道具・儀式なのかを
 * 必ず決めておく。絶技は対応するキャラと同じ系統にそろえる。
 *
 * 回復量はダメージ量より小さくする（SPEC 8.2）。同値以上にすると互いに削れない
 * 膠着が生まれ、ターン上限まで試合が終わらなくなる。アイテムと行動にも同じ制約を
 * 適用する。
 */
import type { ActionCard, ItemCard, UltimateCard } from '../core/types.ts'

// ------------------------------------------------ アイテム（1ターンに何枚でも）

export const ITEMS: readonly ItemCard[] = [
  {
    id: 'i001', name: '神饌の香', ruby: 'しんせんのこう', kind: 'item', origin: 'japan', rarity: 'common',
    flavor: '神前に供える香。焚けば傷が癒え、荒ぶる心も鎮まるという。',
    effects: [{ type: 'heal', target: 'ownActive', value: 20 }],
  },
  {
    id: 'i002', name: '供物の果実', ruby: 'くもつのかじつ', kind: 'item', origin: 'greece', rarity: 'common',
    flavor: '祭壇に積まれた果実。分け与えられた者には次の一手が見えるという。',
    effects: [{ type: 'draw', value: 2 }],
  },
  {
    id: 'i003', name: '神託の石版', ruby: 'しんたくのせきばん', kind: 'item', origin: 'mesopotamia', rarity: 'common',
    flavor: '運命が刻まれた粘土板。読み解けば、来たるべき者の名が浮かぶ。',
    effects: [{ type: 'searchCreature' }],
  },
  {
    id: 'i004', name: '聖油の壺', ruby: 'せいゆのつぼ', kind: 'item', origin: 'egypt', rarity: 'rare',
    flavor: '王の戴冠に用いる香油。注がれた者は、その日に限り二度の力を得る。',
    effects: [{ type: 'gainEnergy' }],
  },
  {
    id: 'i005', name: '護符の紐', ruby: 'ごふのひも', kind: 'item', origin: 'india', rarity: 'superRare',
    flavor: '手首に結ぶ祈りの紐。結び目のひとつひとつが力を宿す。',
    effects: [{ type: 'attachEnergy', target: 'ownActive', value: 1 }],
  },
  {
    id: 'i006', name: '不死の霊薬', ruby: 'ふしのれいやく', kind: 'item', origin: 'china', rarity: 'rare',
    flavor: '仙人が練り上げた丹薬。飲めば傷は塞がるが、量は限られている。',
    effects: [{ type: 'heal', target: 'ownActive', value: 30 }],
  },
  {
    id: 'i007', name: '呪詛の釘', ruby: 'じゅそのくぎ', kind: 'item', origin: 'japan', rarity: 'common',
    flavor: '丑の刻に打ち込む釘。憎しみの分だけ深く刺さる。',
    effects: [{ type: 'damage', target: 'opponentActive', value: 10 }],
  },
  {
    id: 'i008', name: '星辰の羅針', ruby: 'せいしんのらしん', kind: 'item', origin: 'cthulhu', rarity: 'superRare',
    flavor: '星の位置が正しいときだけ針が動く。指す先を見た者は帰らない。',
    effects: [{ type: 'draw', value: 1 }, { type: 'gainEnergy' }],
  },
  {
    id: 'i009', name: '生贄の刃', ruby: 'いけにえのやいば', kind: 'item', origin: 'mesopotamia', rarity: 'common',
    flavor: '己の血を捧げる儀式刀。痛みと引き換えに知恵を得る。',
    effects: [{ type: 'selfDamage', value: 10 }, { type: 'draw', value: 2 }],
  },
  {
    id: 'i010', name: '双面の鏡', ruby: 'そうめんのかがみ', kind: 'item', origin: 'greece', rarity: 'common',
    flavor: '覗き込んだ者と映った者が入れ替わる。どちらが本物かは誰も知らない。',
    effects: [{ type: 'switchOpponent' }],
  },
  {
    id: 'i011', name: '冥府の渡し銭', ruby: 'めいふのわたしせん', kind: 'item', origin: 'norse', rarity: 'common',
    flavor: '死者の口に含ませる銭。払えぬ者は岸で立ち尽くす。',
    effects: [{ type: 'discardEnergy', target: 'opponentActive', value: 1 }],
  },
  {
    id: 'i012', name: '豊穣の壺', ruby: 'ほうじょうのつぼ', kind: 'item', origin: 'norse', rarity: 'common',
    flavor: '汲んでも尽きぬ蜜酒の壺。控えの者たちにも等しく回される。',
    effects: [{ type: 'heal', target: 'ownBenchAll', value: 10 }],
  },
  {
    id: 'i013', name: '劫初の猛毒', ruby: 'ごうしょのもうどく', kind: 'item', origin: 'india', rarity: 'rare',
    flavor: '乳海を攪拌したとき、甘露より先に湧き出た毒。世界を焼くまえに飲み干された。',
    effects: [
      { type: 'damage', target: 'opponentActive', value: 10 },
      { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' },
    ],
  },
  {
    id: 'i014', name: '真理の羽根', ruby: 'しんりのはね', kind: 'item', origin: 'egypt', rarity: 'rare',
    flavor: '死者の心臓と釣り合わせる一枚。偽りを載せた皿は、必ず重く傾く。',
    effects: [
      { type: 'discardEnergy', target: 'opponentActive', value: 1 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'i015', name: '亀甲の卜', ruby: 'きっこうのぼく', kind: 'item', origin: 'china', rarity: 'rare',
    flavor: '亀の甲を焼き、生じた罅で吉凶を読む。王はこれに従って兵を出した。',
    effects: [
      { type: 'coinFlip', count: 1, min: 1, then: [{ type: 'gainEnergy' }, { type: 'draw', value: 1 }] },
    ],
  },
  {
    id: 'i016', name: '銀の鍵', ruby: 'ぎんのかぎ', kind: 'item', origin: 'cthulhu', rarity: 'rare',
    flavor: '幾つもの門を開く鍵。持つ者は、いま立つ世界の外側へ踏み出せる。',
    effects: [
      { type: 'switchOpponent' },
      { type: 'searchCreature' },
    ],
  },
  {
    id: 'i017', name: '筊杯', ruby: 'きょうはい', kind: 'item', origin: 'china', rarity: 'rare',
    flavor: '神前に投げる三日月形の木片。表と裏の出方で神意を問い、吉と出た者にだけ力が下りる。',
    effects: [
      { type: 'coinFlip', count: 1, min: 1, then: [{ type: 'gainEnergy' }] },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'i018', name: '狂気の囁き', ruby: 'きょうきのささやき', kind: 'item', origin: 'cthulhu', rarity: 'rare',
    flavor: '深海の底で眠る者が漏らす寝言。意味を成さない音だが、聞き取れた回数だけ正気が削れる。',
    effects: [{ type: 'damagePerHeads', target: 'opponentActive', value: 20, count: 2 }],
  },
  {
    id: 'i019', name: 'アグニの火箭', ruby: 'アグニのかせん', kind: 'item', origin: 'india', rarity: 'rare',
    flavor: '火神の放つ無数の矢。狙いは定めず、控えて待つ者たちの頭上へ等しく降りそそぐ。',
    // 神具で opponentBenchAll を使うのは初。控えを一度に削る手段が神具に無かった
    effects: [{ type: 'damage', target: 'opponentBenchAll', value: 20 }],
  },
  {
    id: 'i020', name: 'ウシャブティ', kind: 'item', origin: 'egypt', rarity: 'superRare',
    flavor: '墓に納める従者の人形。死者の代わりに畑を耕すよう、名を呼ばれた数だけ起き上がる。',
    // 神具で ownBenchAll にエネルギーを配るのは初。控えの立ち上がりを早める役割
    effects: [{ type: 'attachEnergy', target: 'ownBenchAll', value: 1 }],
  },
  /*
   * **神具は3種別のうち唯一 UR が0種だった**（神具 C8 R9 SR3 UR0 に対し、
   * 道標は UR1）。i021 でその穴を埋める。
   */
  {
    id: 'i021', name: 'グングニル', kind: 'item', origin: 'norse', rarity: 'ultra',
    flavor: '投げれば必ず的を貫く槍。射抜かれた者は、立っていた場所から引きずり出される。',
    // 神具で damage + switchOpponent を組むのは初。i010 は入れ替えのみ、i007 は打点のみ
    effects: [
      { type: 'damage', target: 'opponentActive', value: 45 },
      { type: 'switchOpponent' },
    ],
  },
  {
    id: 'i022', name: 'パンドラの匣', ruby: 'パンドラのはこ', kind: 'item', origin: 'greece', rarity: 'superRare',
    flavor: '開けた者の手から災いが飛び散り、底には希望だけが残る。',
    // 神具で damage + heal を組むのは初。災いは控えへ散り、希望は前に立つ者を癒す。
    // 回復15はダメージ20より小さい（SPEC 8.2）
    effects: [
      { type: 'damage', target: 'opponentBenchAll', value: 20 },
      { type: 'heal', target: 'ownActive', value: 15 },
    ],
  },
  {
    id: 'i023', name: '八尺瓊勾玉', ruby: 'やさかにのまがたま', kind: 'item', origin: 'japan', rarity: 'ultra',
    flavor: '三種の神器のひとつ。岩戸の前に掲げられ、隠れた光を招き出した玉。',
    // 神具の UR は i021 グングニル の1種だけだった。あちらが攻めの UR なので、
    // こちらは支えの UR にする。回復と付与を組むのは神具では初
    effects: [
      { type: 'heal', target: 'ownActive', value: 30 },
      { type: 'attachEnergy', target: 'ownActive', value: 1 },
    ],
  },
  {
    id: 'i024', name: '天の牡牛の角', ruby: 'あめのおうしのつの', kind: 'item', origin: 'mesopotamia', rarity: 'superRare',
    flavor: '天から降された牡牛の角。踏み荒らされた地は七年のあいだ実らない。',
    // 控えへの範囲打撃とエネルギー剥がしを組むのは神具では初。
    // 牡牛は地を荒らし（控えへ）、旱魃で蓄えを奪う（エネルギー）
    effects: [
      { type: 'damage', target: 'opponentBenchAll', value: 20 },
      { type: 'discardEnergy', target: 'opponentActive', value: 1 },
    ],
  },
  {
    id: 'i025', name: '九鼎', ruby: 'きゅうてい', kind: 'item', origin: 'china', rarity: 'superRare',
    flavor: '禹が九州の金を集めて鋳た九つの鼎。王朝が移るたびに運ばれ、天下が定まったことの証しとされた。',
    // 中国の神具は3種すべてが R で、8系統で唯一レアリティが1つに固まっていた（2026-09-25 実測）。
    // あわせて**効果を3つ持つ神具は0種**だったので、ここで初めて作る。
    // 鼎は集めて容れるものなので、エネルギー・手札・人の3つを集める形にした
    effects: [
      { type: 'gainEnergy' },
      { type: 'draw', value: 1 },
      { type: 'searchCreature' },
    ],
  },
  {
    id: 'i026', name: '黄金の林檎', ruby: 'おうごんのりんご', kind: 'item', origin: 'greece', rarity: 'rare',
    flavor: '「最も美しい者へ」と刻まれ、宴のただ中に投げ込まれた。誰の手に落ちるかで、戦は始まった。',
    // ギリシアの神具は C2 / SR1 で R が無かった（2026-09-25 実測）。
    // あわせて**opponentBenchRandom を使う神具も0種**だったので、ここで初めて使う。
    // 誰に当たるか分からない林檎なので、控えの1体を無作為に選ぶ形がそのまま合う
    effects: [
      { type: 'damage', target: 'opponentBenchRandom', value: 40 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'i027', name: 'ネクロノミコン', kind: 'item', origin: 'cthulhu', rarity: 'ultra',
    flavor: '狂えるアラブ人が書き遺した書。読み解いた者は世界の裏側を知り、知った量だけ正気を手放す。',
    // 神具の UR は norse と japan の2系統だけだった（2026-10-01 実測。china / cthulhu /
    // egypt / greece / india / mesopotamia に無い）。ここで cthulhu に1枚置く。
    // あわせて**効果を4つ持つ支援カードは0種**だったので、ここで初めて作る（i025 の3つが最多だった）。
    // selfDamage は神具で1種しか使っていない効果でもある。
    // 禁書は何もかもを前借りさせる代わりに正気を削るので、引く・前借り・直付けの3つに
    // 反動を添えた形がそのまま合う
    effects: [
      { type: 'draw', value: 4 },
      { type: 'gainEnergy' },
      { type: 'attachEnergy', target: 'ownActive', value: 1 },
      { type: 'selfDamage', value: 20 },
    ],
  },
  {
    id: 'i028', name: 'ウジャトの眼', ruby: 'ウジャトのめ', kind: 'item', origin: 'egypt', rarity: 'ultra',
    flavor: '抉り取られ、月の数だけ欠けたのち、ふたたび満ちた眼。見通し、癒し、そして射抜く。',
    // 同じく UR の空いていた egypt に置く。前夜に足した k010 ホルスEX の眼にあたるので、
    // 既存カードとの関係でも据わりがよい。
    // damage + heal + searchCreature を組むのは支援カードでは初。
    // 回復20はダメージ35より小さい（SPEC 8.2）
    effects: [
      { type: 'damage', target: 'opponentActive', value: 35 },
      { type: 'heal', target: 'ownActive', value: 20 },
      { type: 'searchCreature' },
    ],
  },
  {
    id: 'i029', name: '軒轅剣', ruby: 'けんえんけん', kind: 'item', origin: 'china', rarity: 'ultra',
    flavor: '黄帝が蚩尤を討ったときの剣。抜けば刃の光が後ろに控える者まで届き、構えた力を削ぎ落とす。',
    // 神具の UR が無い系統は china / greece / india / mesopotamia の4つだった（2026-10-09 実測）。
    // ここで china を埋める。既存カードとの関係では e011 黄帝EX の剣にあたる。
    // **ダメージ効果を2つ持つ支援カードは0種だった**ので、ここで初めて作る。
    // あわせて opponentBenchRandom は神具で1種しか使っていない最も薄い対象である
    // （opponentActive 9 / ownActive 8 に対して1）。
    effects: [
      { type: 'damage', target: 'opponentActive', value: 35 },
      { type: 'damage', target: 'opponentBenchRandom', value: 20 },
      { type: 'discardEnergy', target: 'opponentActive', value: 1 },
    ],
  },
  {
    id: 'i030', name: '運命の粘土板', ruby: 'うんめいのねんどばん', kind: 'item', origin: 'mesopotamia', rarity: 'ultra',
    flavor: '天の定めが刻まれた板。書き換えられた者は、立つ場所も蓄えた力も、気づかぬうちに入れ替わっている。',
    // 同じく UR の空いていた mesopotamia に置く。w011 ティアマトEX が持ち、
    // t009 マルドゥク が奪った板なので、既存カード2枚との関係で据わりがよい。
    // switchOpponent + discardEnergy + draw を組むのは支援カードでは初
    // （a026 ヘカの言葉 は switchOpponent + damage + discardEnergy、a018 七つの門 は
    //  discardEnergy + switchOpponent の2つ）。
    effects: [
      { type: 'switchOpponent' },
      { type: 'discardEnergy', target: 'opponentActive', value: 2 },
      { type: 'draw', value: 3 },
    ],
  },
  {
    id: 'i031', name: 'アイギス', kind: 'item', origin: 'greece', rarity: 'ultra',
    flavor: '女神の胸甲。縁に据えたゴルゴンの首が、覗き込んだ者の足を縫い止める。',
    // 神具の UR が無い系統は greece と india の2つだけだったので、両方を埋める。
    // 効果は実測でいちばん薄い damagePerHeads（神具では i018 狂気の囁き の1種だけ）を使う。
    // 「覗き込んだ者だけが縫い止められる」ので、当たるかどうかを投げる形が据わる。
    effects: [
      { type: 'damagePerHeads', target: 'opponentActive', value: 30, count: 3 },
      { type: 'heal', target: 'ownActive', value: 30 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'i032', name: 'スダルシャナ', kind: 'item', origin: 'india', rarity: 'ultra',
    flavor: '円盤は投げた者の手に必ず戻る。飛び去るあいだに、狙った首も、隠れていた首も落ちている。',
    // india の UR 枠。w010 ヴィシュヌ が持つ円盤なので、既存カードとの関係で据わりがよい。
    // opponentBenchRandom は神具で2種しか無かった薄い対象（i022 パンドラの匣 / i026 黄金の林檎）。
    // 「隠れていた首も落ちている」を控えへの一撃に充てている。
    effects: [
      { type: 'damage', target: 'opponentActive', value: 40 },
      { type: 'damage', target: 'opponentBenchRandom', value: 30 },
      { type: 'draw', value: 1 },
    ],
  },

  // --------------------------------- 2026-10-25 追加（神具の番）
  /*
   * **神具の SR は8系統中6系統にしか無く、空いていたのは japan と norse だった**
   * （今夜その場で数えた）。しかも**この2系統だけ R と SR の両方が空**で、
   * 空きが2つある系統は他に無い。ここを埋めると **SR の列が8系統そろう**
   * （道標が 10-19 に同じ形で揃ったのと同じ節目）。
   *
   * 残る空きは R（japan / mesopotamia / norse）と C（china / india / egypt / cthulhu）。
   */
  {
    id: 'i033', name: '八咫鏡', ruby: 'やたのかがみ', kind: 'item',
    origin: 'japan', rarity: 'superRare',
    /*
     * **i023 八尺瓊勾玉（japan / UR）と対になる。** あちらの説明文が
     * 「岩戸の前に掲げられ、隠れた光を招き出した玉」なので、
     * **同じ場面のもう一方**をここに置く。三種の神器の2つ目にあたる。
     *
     * 「隠れた者を映して招き出す」を `searchCreature` に、
     * 「顔を映されて我に返る」を回復に充てた。
     * **ドローは2枚で書いて、1枚に減らした。** 2枚の版（評価値42 / 総合力151.2）は
     * card-value の実測が **+6.1pt** で、**既存の SR 神具6種の最大（i025 九鼎 +3.4pt）を
     * 2.7pt 上回った**。帯の判定は SR を通っていたので、実測だけがずれていた
     * （10-19 に道標 a034 で踏んだのと同じ形）。
     * 1枚にして評価値 8 + 40×0.6 + 5 = 37 → 総合力 133.2、実測 +3.7pt。
     * 効果3つは神具32種のうち6種しか無い薄い形である。
     *
     * ダメージを持たない神具なので SPEC 8.2 は字義どおりには当てられない（SPEC 16.7）。
     * 健全さはターン上限到達率 0% で見る（2026-10-03 の a030 大祓 が先例）。
     */
    flavor: '岩戸の前に掲げられた鏡。覗き込んだ者は、自分が何であったかを思い出す。',
    effects: [
      { type: 'searchCreature' },
      { type: 'heal', target: 'ownActive', value: 40 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'i034', name: 'シギュンの鉢', ruby: 'シギュンのはち', kind: 'item',
    origin: 'norse', rarity: 'superRare',
    /*
     * 縛られたロキの上で蛇が毒を滴らせ、妻シギュンが鉢で受け止める。
     * **鉢を空けに離れるあいだだけ毒が落ちる**という話なので、
     * 「毒」と「周りへ降りかかる」が札の形になる。
     *
     * **`applyStatus` は神具32種で1種（i013 劫初の猛毒）しか使っていない最少の効果。**
     * 的も `opponentBenchAll` が3種だけで薄い（i019 / i022 / i024）。両方を埋める。
     *
     * 評価値 15 + 20×1.5 = 45 → 総合力 162.0。
     * 既存の SR 神具6種（35〜45）の上端と並ぶ。
     */
    flavor: '縛められた者の上で蛇が滴らせる毒を、妻が受け止めつづける鉢。空けに離れた隙だけ、毒は落ちる。',
    effects: [
      { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' },
      { type: 'damage', target: 'opponentBenchAll', value: 20 },
    ],
  },
  {
    id: 'i035', name: '神楽鈴', ruby: 'かぐらすず', kind: 'item',
    origin: 'japan', rarity: 'rare',
    /*
     * **japan の神具に R が1種も無かったので埋める。** その場で数えた内訳:
     * japan の神具は C2 / SR1 / UR1 で R が0。支援カード全体で見ても japan の R は
     * 1種しかなく、mesopotamia と並んで8系統の最少。系統の総数も japan 23 で、
     * 同じく R が1種の mesopotamia 25 より薄いので、こちらを先に埋めた。
     *
     * 神楽の舞い手が振る鈴。鳴らすこと自体が祓いで、音が渡るあいだは穢れが留まれない。
     * 「相手に付いているものを落とす」を `discardEnergy` に、
     * 「場が鎮まる」を回復に充てた。
     *
     * **`discardEnergy:opponentActive` と `heal:ownActive` を両方持つ札は、
     * 支援96種で0種だった。** 単体なら i011 冥府の渡し銭 / i001 神饌の香 があるが、
     * 組んだものは無い。効果は2つに留めた——神具で3効果を持つ8種は UR7種と SR1種
     * （i033 八咫鏡）だけで、**効果数がレアリティの段差になっている**ため、
     * R で3効果にするとこの並びを壊す。
     *
     * 評価値 15 + 20×0.6 = 27 → 総合力 97.2。R 帯（16.67〜31.9）の上寄り。
     *
     * **最初は『布都御魂』として回復2種で書き、測って捨てた。** 熊野で倒れた軍勢が
     * 剣の到着で一斉に目を覚ます話を `heal:ownActive` + `heal:ownBenchAll` に当てた札で、
     * この形も支援96種で0種だったが、6万戦プールの寄与が 20/20 で **−2.2pt**、
     * 30/30 に上げても **−1.7pt**。R 神具10種の帯（−2.0〜+6.6pt / 平均 +1.4pt）の
     * 下端に貼り付く。**この game では回復そのものが弱い**（i012 豊穣の壺 −0.8pt /
     * i006 不死の霊薬 −0.1pt / i001 神饌の香 +0.7pt と、回復だけの神具3種が全部
     * 平均以下）ので、回復を2つ重ねても足りない。ドロー1枚を足した版は +0.3pt まで
     * 戻ったが、それは上に書いた3効果の禁を破る。回復2種の形は、UR か SR の枠が
     * 空いたときに回す。
     */
    flavor: '舞い手が振る十二の鈴。音の渡るあいだ、まとわりついた穢れはどこにも留まれない。',
    effects: [
      { type: 'discardEnergy', target: 'opponentActive', value: 1 },
      { type: 'heal', target: 'ownActive', value: 20 },
    ],
  },
  {
    id: 'i036', name: '聖甲虫の護符', ruby: 'せいこうちゅうのごふ', kind: 'item',
    origin: 'egypt', rarity: 'common',
    /*
     * **egypt は支援カード13種が全部 R 以上で、C が1種も無かった。**
     * 8系統のなかで C が0なのは egypt だけ（japan 3 / mesopotamia 4 /
     * greece 3 / norse 2 / china 1 / india 1 / cthulhu 1）。
     * 神具の C も0なので、ここを埋めるのが一番効く。
     *
     * ケプリは日輪を転がして昼と夜を入れ替える甲虫の神。
     * **「転がして入れ替える」がそのまま `switchOpponent`** になる。
     * egypt の支援13種は `switchOpponent` を1度も使っていなかった。
     *
     * `switchOpponent` + `draw` の形も支援96種で0種。
     * （単体なら a003 交代の号令 / i010 双面の鏡 があるが、引く札は付いていない。）
     *
     * 評価値 10 + 1×5 = 15 → 総合力 54.0。
     * C 帯（16.67 未満）の上端で、i011 冥府の渡し銭（15）と同じ高さ。
     */
    flavor: '日輪を転がす甲虫を象った護符。昼と夜が入れ替わるように、向かい合う者も入れ替わる。',
    effects: [
      { type: 'switchOpponent' },
      { type: 'draw', value: 1 },
    ],
  },
  {
    /*
     * ★ 神具の系統×レアリティを数え直した（2026-11-11 実測）。
     * UR は8系統すべてに1枚ずつ入った（2026-10-03 の「china / greece / india /
     * mesopotamia に無い」はもう古い）。**いま空いているのは R である。**
     * 北欧とメソポタミアが R=0 で、どちらも4種しかない（他は5種）。そこを埋める。
     *
     * 総合力 82.8（評価23 × 3.6）。R 帯は 60〜115 で、既存の R は 63.0〜108.0。
     * ちょうど真ん中あたりに置く。
     *
     * 9夜ごとに8つの指輪が滴る輪なので、**増える**形にした。
     * 引く（draw）だけだと `a001 天啓`（コモン・draw3）の上位互換になるので、
     * 山から1体連れてくる（searchCreature・支援での使用は5件と薄い）を足して形を変える。
     */
    id: 'i037', name: 'ドラウプニル', kind: 'item',
    origin: 'norse', rarity: 'rare',
    flavor: '九夜ごとに八つの指輪を滴らせる腕輪。手にした者のまわりには、いつも余りがある。',
    effects: [
      { type: 'draw', value: 3 },
      { type: 'searchCreature' },
    ],
  },
  {
    /*
     * メソポタミアの R を埋める（上と同じ数え上げによる）。
     *
     * 総合力 90.0（評価25 × 3.6）。
     *
     * 既存の `t010 アンズーEX` と対にした（SPEC 16 の「既存カードとの関係で選ぶ」）。
     * 風を起こす大鷲の羽なので、**奥の1体を攫って、前の1体を押しのける**形にする。
     * `opponentBenchRandom` は支援での使用が3件しかない薄い対象（2026-11-11 実測）。
     */
    id: 'i038', name: 'アンズーの風切羽', ruby: 'アンズーのかざきりばね', kind: 'item',
    origin: 'mesopotamia', rarity: 'rare',
    flavor: '天命の書を奪った大鷲の風切羽。ひと煽りで、隠れていたものが引きずり出される。',
    effects: [
      { type: 'damage', target: 'opponentBenchRandom', value: 30 },
      { type: 'switchOpponent' },
    ],
  },
  {
    /*
     * 2026-11-19 追加。系統 × レアリティで **india と cthulhu のコモンが0種**だった
     * （どちらも神具は4種で最少。他の6系統は5種ずつ）。この2枚で両方を埋める。
     *
     * `damagePerHeads` は神具での使用が2件しかない薄い効果（i018 が 20×2、
     * i031 が 30×3）。**10×2 の版は無い**ので、コモンの持ち点に収まる形で足す。
     * 多腕・多矢の神話は india に多いので、系統とも噛み合う。
     *
     * スダルシャナ（i032・india の UR）はヴィシュヌの円盤なので、
     * **同じ射手の道具**を下の帯に置く形にした。
     */
    id: 'i039', name: 'アルジュナの箭筒', ruby: 'アルジュナのやづつ', kind: 'item',
    origin: 'india', rarity: 'common',
    flavor: '汲んでも尽きぬ矢を蓄えた箭筒。番えた数だけ、狙いは分かれて飛ぶ。',
    effects: [
      { type: 'damagePerHeads', target: 'opponentActive', value: 10, count: 2 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    /*
     * 2026-11-19 追加。cthulhu のコモンを埋める（上と同じ理由）。
     *
     * `coinFlip` は神具では **china の2種（i015 亀甲の卜 / i017 筊杯）だけ**が
     * 使っていて、「占い＝china」に寄っていた。**運否天賦は cthulhu の芯**なので、
     * ここで帯を広げる。
     *
     * 当たりの中身は素のダメージ1つだけにして、i015 / i017（エネルギーと引き）
     * とは別方向にする。
     */
    id: 'i040', name: 'ユゴスの黒石', ruby: 'ユゴスのこくせき', kind: 'item',
    origin: 'cthulhu', rarity: 'common',
    flavor: '星間を越えて届いた黒い石。覗き込んで呼べば、ときどき何かが応える。',
    effects: [
      {
        type: 'coinFlip', count: 1, min: 1,
        then: [{ type: 'damage', target: 'opponentActive', value: 30 }],
      },
    ],
  },
  {
    id: 'i041', name: '霊芝', ruby: 'れいし', kind: 'item', origin: 'china', rarity: 'common',
    flavor: '仙境の岩陰にだけ生える瑞草。欠片を分け合えば、控えの者まで息を吹き返す。',
    // 控え全体を癒す神具は i012 豊穣の壺 に次いで2枚目。ownBenchAll は神具40種で2件しか無かった
    effects: [
      { type: 'heal', target: 'ownBenchAll', value: 20 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'i042', name: 'アペプの吐息', ruby: 'アペプのといき', kind: 'item', origin: 'egypt', rarity: 'common',
    flavor: '日輪を呑む大蛇が闇の底で吐く息。触れた者は陽の下に戻っても毒が抜けない。',
    // d010 アペプ と対にした札。どくを与える神具は i013（R）と i034（SR）だけで、common は初
    effects: [{ type: 'applyStatus', target: 'opponentActive', status: 'poisoned' }],
  },
  {
    /*
     * 2026-12-05 追加。神具は系統ごとの合計が china 6 / egypt 6 に対し他の6系統は5で、
     * さらに **rare が1種しか無い系統が greece / japan / mesopotamia / norse の4つ**
     * あった（その場で実測）。合計5かつ rare 1 の系統に rare を置く。
     *
     * 効果の組み合わせは **ownBenchAll**。神具42種で target 別に数えると
     * opponentActive 18 に対し ownBenchAll は3件しか無く、いちばん薄い。
     *
     * 総合力 22.0 × 3.6 = 79.2（rare は 60 以上 115 未満）。
     * `heal ownBenchAll 30` は 30×0.4 = 12、`draw 2` は 10。
     *
     * ダメージを持たない回復札なので SPEC 8.2 は字義どおりには当たらない（SPEC 16.7）。
     * 健全さは**ターン上限到達率 0%** で見る（a030 大祓 と同じ扱い）。
     */
    id: 'i043', name: 'ヒュギエイアの杯', ruby: 'ヒュギエイアのさかずき', kind: 'item', origin: 'greece', rarity: 'rare',
    flavor: '医神の娘が捧げ持つ杯。蛇が口をつけた薬は、控えの者まで一口ずつ行き渡る。',
    effects: [
      { type: 'heal', target: 'ownBenchAll', value: 30 },
      { type: 'draw', value: 2 },
    ],
  },
  {
    /*
     * 2026-12-05 追加。norse も合計5・rare 1 の系統だった。
     *
     * **i034 シギュンの鉢 と対になる札**。あちらは「毒を受け止める鉢」で、
     * こちらは「毒が滴る側の戒め」である（2026-09-23 に d008 の相手として e011 を
     * 置いたのと同じ据え方）。
     *
     * 総合力 30.0 × 3.6 = 108.0（rare は 60 以上 115 未満）。
     * `discardEnergy 1` は 15、`applyStatus` は 15。
     * **どくを与える神具は i013（R）/ i034（SR）/ i042（C）に次いで4枚目。**
     */
    id: 'i044', name: 'ロキの戒め', ruby: 'ロキのいましめ', kind: 'item', origin: 'norse', rarity: 'rare',
    flavor: '子の腸で岩に縛られた神。頭上の蛇から滴る毒を、妻が鉢で受け止め続けている。',
    effects: [
      { type: 'discardEnergy', target: 'opponentActive', value: 1 },
      { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' },
    ],
  },
]

// ------------------------------------------------ 行動（1ターンに1枚）

export const ACTIONS: readonly ActionCard[] = [
  {
    id: 'a001', name: '天啓', ruby: 'てんけい', kind: 'action', origin: 'greece', rarity: 'common',
    flavor: '神託所に降りる啓示。問うた者の前に、進むべき道が三つ示される。',
    effects: [{ type: 'draw', value: 3 }],
  },
  {
    id: 'a002', name: '招雷の儀', ruby: 'しょうらいのぎ', kind: 'action', origin: 'india', rarity: 'ultra',
    flavor: '雷を呼び下ろす秘儀。触れた者の内に、二重の力が満ちる。',
    effects: [{ type: 'attachEnergy', target: 'ownActive', value: 2 }],
  },
  {
    id: 'a003', name: '交代の号令', ruby: 'こうたいのごうれい', kind: 'action', origin: 'china', rarity: 'common',
    flavor: '陣を組み替える一声。前に立つ者と控える者が、瞬時に入れ替わる。',
    effects: [{ type: 'switchOpponent' }],
  },
  {
    id: 'a004', name: '大癒しの祈り', ruby: 'おおいやしのいのり', kind: 'action', origin: 'egypt', rarity: 'rare',
    flavor: '女神が死者の体を繋ぎ合わせた祈り。裂けた傷も元の形に戻る。',
    effects: [{ type: 'heal', target: 'ownActive', value: 40 }],
  },
  {
    id: 'a005', name: '招集の祈り', ruby: 'しょうしゅうのいのり', kind: 'action', origin: 'japan', rarity: 'common',
    flavor: '八百万を呼び集める祝詞。応じた者が一柱、列に加わる。',
    effects: [{ type: 'searchCreature' }, { type: 'draw', value: 1 }],
  },
  {
    id: 'a006', name: '祟りの札', ruby: 'たたりのふだ', kind: 'action', origin: 'japan', rarity: 'superRare',
    flavor: '恨みを封じた呪符。貼られた者は、じわじわと蝕まれてゆく。',
    effects: [
      { type: 'damage', target: 'opponentActive', value: 20 },
      { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' },
    ],
  },
  {
    id: 'a007', name: '封印の陣', ruby: 'ふういんのじん', kind: 'action', origin: 'china', rarity: 'rare',
    flavor: '地に描いた八角の陣。踏み入った者は力を吸い上げられる。',
    effects: [{ type: 'discardEnergy', target: 'opponentActive', value: 2 }],
  },
  {
    id: 'a008', name: '焦土の誓い', ruby: 'しょうどのちかい', kind: 'action', origin: 'mesopotamia', rarity: 'common',
    flavor: '進軍の前に土地を焼き払う誓い。控える者にまで熱が届く。',
    effects: [{ type: 'damage', target: 'opponentBenchAll', value: 10 }],
  },
  {
    id: 'a009', name: '巫女の舞', ruby: 'みこのまい', kind: 'action', origin: 'japan', rarity: 'superRare',
    flavor: '鈴を鳴らして舞う奉納。場が清まり、力の巡りが早くなる。',
    effects: [{ type: 'gainEnergy' }, { type: 'draw', value: 1 }],
  },
  {
    id: 'a010', name: '双龍の采配', ruby: 'そうりゅうのさいはい', kind: 'action', origin: 'china', rarity: 'superRare',
    flavor: '二頭の龍を従えた将の指示。控えの列すべてに気が通る。',
    effects: [{ type: 'attachEnergy', target: 'ownBenchAll', value: 1 }],
  },
  {
    id: 'a011', name: '犠牲の契約', ruby: 'ぎせいのけいやく', kind: 'action', origin: 'cthulhu', rarity: 'common',
    flavor: '正気と引き換えに知識を得る契約。署名の墨は、いつも赤い。',
    effects: [{ type: 'selfDamage', value: 20 }, { type: 'draw', value: 3 }],
  },
  {
    id: 'a012', name: '神罰', ruby: 'しんばつ', kind: 'action', origin: 'norse', rarity: 'rare',
    flavor: '天から下る裁き。避けようとした者にこそ、まっすぐ落ちる。',
    effects: [
      { type: 'coinFlip', count: 1, min: 1, then: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
    ],
  },
  {
    id: 'a013', name: '運命の三女神', ruby: 'モイライ', kind: 'action', origin: 'greece', rarity: 'superRare',
    flavor: '糸を紡ぐ者、長さを測る者、断つ者。三姉妹の手が揃ったとき、寿命が決まる。',
    effects: [
      { type: 'damagePerHeads', target: 'opponentActive', value: 30, count: 3 },
    ],
  },
  {
    id: 'a014', name: '二羽の渡り', ruby: 'フギンとムニン', kind: 'action', origin: 'norse', rarity: 'rare',
    flavor: '思考と記憶の名を持つ双烏。世界を巡り、見聞きしたすべてを主の耳に囁く。',
    effects: [
      { type: 'draw', value: 2 },
      { type: 'searchCreature' },
    ],
  },
  {
    id: 'a015', name: '死者の書', ruby: 'ししゃのしょ', kind: 'action', origin: 'egypt', rarity: 'rare',
    flavor: '棺に納める道案内の巻物。冥界の門番の名と、通るための言葉が記してある。',
    effects: [
      { type: 'heal', target: 'ownBenchAll', value: 30 },
      { type: 'searchCreature' },
    ],
  },
  {
    id: 'a016', name: 'イシュタルの門', ruby: 'イシュタルのもん', kind: 'action', origin: 'mesopotamia', rarity: 'common',
    flavor: '冥界へ下る七つの門。くぐるたび、身に着けた物をひとつずつ奪われる。',
    effects: [
      { type: 'damage', target: 'opponentBenchRandom', value: 30 },
    ],
  },
  {
    id: 'a017', name: '星からの色', ruby: 'ほしからのいろ', kind: 'action', origin: 'cthulhu', rarity: 'rare',
    flavor: '隕石とともに落ちてきた、名前のない色。畑の隅から順に、生きているものの色が抜けていく。',
    effects: [
      { type: 'damage', target: 'opponentBenchRandom', value: 40 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'a018', name: '七つの門', ruby: 'ななつのもん', kind: 'action', origin: 'mesopotamia', rarity: 'rare',
    flavor: '冥界へ下るには七つの門をくぐる。門番は一つくぐるごとに、身につけたものを一つ剥ぎ取る。',
    effects: [
      { type: 'discardEnergy', target: 'opponentActive', value: 1 },
      { type: 'switchOpponent' },
    ],
  },
  {
    id: 'a019', name: '金翅鳥の急襲', ruby: 'こんじちょうのきゅうしゅう', kind: 'action', origin: 'india', rarity: 'rare',
    flavor: '蛇を狙って舞い降りる霊鳥。掴み上げられた者は、否応なく前へ引き出される。',
    // 道標で switchOpponent + damage を組むのは初。a003 は入れ替えのみ、a018 は剥奪と入れ替え
    effects: [
      { type: 'switchOpponent' },
      { type: 'damage', target: 'opponentActive', value: 20 },
    ],
  },
  {
    id: 'a020', name: 'セルケトの針', ruby: 'セルケトのはり', kind: 'action', origin: 'egypt', rarity: 'rare',
    flavor: '死者の内臓を守る蠍の女神。刺された者は毒に痺れ、力の巡りが止まる。',
    // 道標で applyStatus + discardEnergy を組むのは初。a006 は毒と打点、a007 は剥奪のみ
    effects: [
      { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' },
      { type: 'discardEnergy', target: 'opponentActive', value: 1 },
    ],
  },
  /*
   * a021 / a022 は**先に絵があってあとからカードを作った**、この2枚だけの経緯を持つ。
   * 2026-09-06 に、カードデータを記憶から作文して存在しないカードの絵を2枚頼み、
   * 出来上がった絵を捨てずに済ませるため、その作文どおりのカードを新規に起こした。
   * 番号は、当時 a019 / a020 が未マージの夜間ブランチで埋まっていたので a021 から取った
   * （その a019 / a020 は 2026-09-10 に取り込んで、いまは上に並んでいる）。
   */
  {
    id: 'a021', name: '星辰の囁き', ruby: 'せいしんのささやき', kind: 'action', origin: 'cthulhu', rarity: 'rare',
    flavor: '星が正しい位置に並ぶ夜、囁きは誰にでも聞こえる。ただし意味は分からない。',
    // 道標で draw + applyStatus を組むのは初。a006 は打点と毒、a005 は探索とドロー
    effects: [
      { type: 'draw', value: 2 },
      { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' },
    ],
  },
  {
    id: 'a022', name: '深淵の呼び声', ruby: 'しんえんのよびごえ', kind: 'action', origin: 'cthulhu', rarity: 'superRare',
    flavor: '海の底から呼ばれている。応えた者は、二度と浮かんでこない。',
    // 道標で damage + discardEnergy を組むのは初。a007 は剥奪のみ、a018 は剥奪と入れ替え
    effects: [
      { type: 'damage', target: 'opponentActive', value: 20 },
      { type: 'discardEnergy', target: 'opponentActive', value: 1 },
    ],
  },
  /*
   * a023 / a024 は 2026-09-11 の夜間ジョブで追加した。**手薄な系統と対象を埋める。**
   * 追加前の道標22種は、系統が 北欧2 / インド2 / ギリシア2 で最小、対象は
   * `opponentBenchAll` が a008 焦土の誓い の1件だけだった。
   */
  {
    id: 'a023', name: 'ギャラルホルン', kind: 'action', origin: 'norse', rarity: 'superRare',
    flavor: '終末を告げる角笛。鳴り渡れば、奥に控えていた者まで残らず引き出される。',
    // 道標で opponentBenchAll + searchCreature を組むのは初。a008 は控えへの打点のみ、
    // a015 は控えの回復と探索。角笛が「控えを起こす」ことを、両側の控えに効かせて表した
    effects: [
      { type: 'damage', target: 'opponentBenchAll', value: 20 },
      { type: 'searchCreature' },
    ],
  },
  {
    id: 'a024', name: 'レテの水', ruby: 'レテのみず', kind: 'action', origin: 'greece', rarity: 'rare',
    flavor: '冥府を流れる忘却の川。ひと口飲んだ者は、握っていた力の名前を思い出せなくなる。',
    // 道標で discardEnergy + draw を組むのは初。a007 は剥奪のみ、a018 は剥奪と入れ替え、
    // a020 は毒と剥奪、a022 は打点と剥奪。忘れさせる側と思い出す側を1枚に収めた
    effects: [
      { type: 'discardEnergy', target: 'opponentActive', value: 1 },
      { type: 'draw', value: 2 },
    ],
  },
  {
    id: 'a025', name: 'ドゥルガーの凱旋', ruby: 'ドゥルガーのがいせん', kind: 'action',
    origin: 'india', rarity: 'superRare',
    flavor: '水牛の魔神を討ち取った女神が、十の腕に武器を提げて帰ってくる。倒れていた者も、その姿を見て立ち上がった。',
    /*
     * 道標で damage + heal を組むのは初（神具では i022 パンドラの匣がある）。
     * インド系統の道標は a002 と a019 の2種しか無く、8系統で唯一2種だったので
     * ここを3種にそろえる。india/superRare の枠も空いていた。
     *
     * SPEC 8.2 のとおり回復量(20)はダメージ量(30)より小さくする。
     * 評価値は 30 + 20×0.6 = 42 → 総合力 151.2 で SR の帯（115〜190）の中。
     */
    effects: [
      { type: 'damage', target: 'opponentActive', value: 30 },
      { type: 'heal', target: 'ownActive', value: 20 },
    ],
  },
  {
    id: 'a026', name: 'ヘカの言葉', ruby: 'ヘカのことば', kind: 'action',
    origin: 'egypt', rarity: 'ultra',
    flavor: '魔法そのものを司る神。正しい名で呼ばれた者は、逆らうことも隠れることもできない。',
    /*
     * 道標の UR は a002 招雷の儀の1種しか無かったので、ここを2種にする。
     * エジプトの道標は a004 / a015 / a020 がすべて R で、**1系統まるごと単一レアリティ**
     * だったのもここで崩れる。
     *
     * **支援カードで効果を3つ持つのはこれが初**（神具24種・道標24種とも、これまで最大2つ）。
     * 名を呼んで引き出し（switchOpponent）、声で討ち（damage）、持っていた力を落とさせる
     * （discardEnergy）。UR の1枚ぶんの手数として3つを1枚に収める。
     *
     * 評価値は 10 + 30 + 15 = 55 → 総合力 198.0。UR の帯（190以上）で、
     * 同じ 198.0 の i021 グングニルと並ぶ。
     */
    effects: [
      { type: 'switchOpponent' },
      { type: 'damage', target: 'opponentActive', value: 30 },
      { type: 'discardEnergy', target: 'opponentActive', value: 1 },
    ],
  },
  {
    id: 'a027', name: '天命', ruby: 'てんめい', kind: 'action',
    origin: 'china', rarity: 'ultra',
    flavor: '天が王を選び直す。与えられていた力は静かに離れ、別の手のひらへ移っていく。',
    /*
     * 道標の UR は egypt と india の2系統にしか無く、**6系統が空いていた**
     * （2026-09-25 の報告で「次に支援カードの番が来たときは、系統の空きではなく
     * UR の空きを埋めるのが効きそう」と提案したもの）。
     * 中国の道標は C1 / R1 / SR1 で、**空いているのが UR だけ**なので、ここを埋めると
     * 分布がちょうど揃う。
     *
     * 効果を3つ持つ支援カードは a026 ヘカの言葉の1種だけだった。ここで2種目にする。
     *
     * 天命は「与える側と奪う側が同時に動く」話なので、こちらが受け取り
     * （gainEnergy / draw）、相手が落とす（discardEnergy）形にした。
     *
     * 評価値は 30 + 10 + 15 = 55 → 総合力 198.0。UR の帯（190以上）で、
     * 同じ 198.0 の a026 ヘカの言葉と並ぶ。最上位の a002 招雷の儀（252.0）には届かない。
     */
    effects: [
      { type: 'gainEnergy' },
      { type: 'draw', value: 2 },
      { type: 'discardEnergy', target: 'opponentActive', value: 1 },
    ],
  },
  {
    id: 'a028', name: '星辰正しき刻', ruby: 'せいしんただしきとき', kind: 'action',
    origin: 'cthulhu', rarity: 'ultra',
    flavor: '星が正しい位置に戻る刻。囁きは意味を持ちはじめ、控えていた者まで巻き込んでいく。',
    /*
     * クトゥルフの道標は C1 / R2 / SR1 で、こちらも**空いているのが UR だけ**。
     *
     * **a021 星辰の囁きの続き**として置いた。囁き（R・draw + 毒）が聞こえる夜の、
     * その先にある刻。同じ系統の既存カードと対にすると据わりがよい（2026-09-23 の例）。
     *
     * あわせて**対象の偏りを埋める**。道標26種の対象は opponentActive 15 に対して
     * opponentBenchAll は2しかない。控えている者まで巻き込む話なので、ここで3つ目にする。
     *
     * 評価値は 25×1.5 + 15 + 5 = 57.5 → 総合力 207.0。UR の帯の中。
     */
    effects: [
      { type: 'damage', target: 'opponentBenchAll', value: 25 },
      { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'a029', name: '天命の粘土板', ruby: 'てんめいのねんばん', kind: 'action',
    origin: 'mesopotamia', rarity: 'ultra',
    flavor: '神々の序列を定める板。掲げた者が天の命を読み上げ、聞いた者は等しく従わされる。',
    /*
     * メソポタミアの道標は C2 / R1 で、**SR も UR も無い唯一の系統**だった
     * （2026-10-03 実測）。道標の UR が無いのは greece / japan / mesopotamia / norse の
     * 4系統で、今夜はそのうち mesopotamia と japan を埋める。
     *
     * あわせて**対象の偏りを埋める**。道標28種の対象は opponentActive 17 に対して
     * opponentBenchAll は3しかない。読み上げは居並ぶ者すべてに届くので、ここで4つ目にする。
     *
     * 評価値は 30×1.5 + 2×5 = 55 → 総合力 198.0。UR の帯（190以上）の中。
     */
    effects: [
      { type: 'damage', target: 'opponentBenchAll', value: 30 },
      { type: 'draw', value: 2 },
    ],
  },
  {
    id: 'a030', name: '大祓', ruby: 'おおはらえ', kind: 'action',
    origin: 'japan', rarity: 'ultra',
    flavor: '半年ぶんの穢れを川に流す神事。負うた傷も、負わせた咎も、水に溶けて海へ下る。',
    /*
     * 日本の道標は C1 / SR2 で、R も UR も無かった。UR を埋める。
     *
     * **相手を見ない道標は初めてである。** 道標28種の対象は opponentActive に17も
     * 寄っていて、ownBenchAll は2しかない。祓いは自分の側を清める神事なので、
     * 控えまで含めて戻す形がそのまま合う。
     *
     * **ダメージを持たない回復専用なので、8.2 の「回復 < ダメージ」は字義どおりには
     * 適用できない**（SPEC 16.7）。健全さは**ターン上限到達率 0%** で見る。
     * a004 大癒しの祈り（回復のみ・R）が先例。
     *
     * 評価値は 40×0.4 + 40×0.6 + 3×5 = 55 → 総合力 198.0。UR の帯の中。
     */
    effects: [
      { type: 'heal', target: 'ownBenchAll', value: 40 },
      { type: 'heal', target: 'ownActive', value: 40 },
      { type: 'draw', value: 3 },
    ],
  },
  {
    id: 'a031', name: 'ティタノマキア', kind: 'action',
    origin: 'greece', rarity: 'ultra',
    flavor: 'ティタン神族と十年を争った戦。天も地も割れ、勝った側も無傷では済まなかった。',
    /*
     * 道標の UR が無い系統は greece と norse の2つだけだった（2026-10-11 実測。
     * 2026-10-03 に mesopotamia と japan を埋めた残り）。ここで greece を埋める。
     *
     * **ダメージを2つ持つ道標は初めてである**（支援カード全体でも i029 軒轅剣 に次いで2種目）。
     * あわせて `selfDamage` は道標に a011 犠牲の契約 の1種しかない薄い効果で、
     * `damage + damage + selfDamage` の組は支援カード全体で初になる。
     * 十年の戦なので、場の全員を巻き込み、こちらも削れる形がそのまま合う。
     *
     * 評価値は 40 + 20×1.5 − 15 = 55 → 総合力 198.0。UR の帯の中
     * （既存の UR 道標は 198.0〜252.0）。
     */
    effects: [
      { type: 'damage', target: 'opponentActive', value: 40 },
      { type: 'damage', target: 'opponentBenchAll', value: 20 },
      { type: 'selfDamage', value: 15 },
    ],
  },
  {
    id: 'a032', name: 'ラグナロク', kind: 'action',
    origin: 'norse', rarity: 'ultra',
    flavor: '神々と巨人が相討ちに果てる終わりの日。焼けた大地から、新しい芽がふたたび伸びる。',
    /*
     * 同じく UR の空いていた norse に置く。**a023 ギャラルホルン（終末を告げる角笛）が
     * 鳴ったあとに来る出来事**なので、既存カードとの関係でも据わりがよい。
     *
     * 「終わり」と「再生」を両方持たせる。`ownBenchAll` は道標で3種しか使っていない
     * 薄い対象で、`damage opponentBenchAll + heal ownBenchAll + draw` の組は初。
     *
     * **回復20はダメージ25より小さい**（SPEC 8.2）。
     * 評価値は 25×1.5 + 20×0.4 + 2×5 = 55.5 → 総合力 199.8。
     */
    effects: [
      { type: 'damage', target: 'opponentBenchAll', value: 25 },
      { type: 'heal', target: 'ownBenchAll', value: 20 },
      { type: 'draw', value: 2 },
    ],
  },
  {
    id: 'a033', name: '開口の儀', ruby: 'かいこうのぎ', kind: 'action', origin: 'egypt', rarity: 'superRare',
    flavor: '亡骸の口を開き、息と言葉を返す儀。声が戻れば、死者はふたたび自分の名を呼べる。',
    // 道標の SR が無い系統は egypt と mesopotamia の2つだけだったので、両方を埋める。
    // 効果は実測でいちばん薄い coinFlip（道標では a012 神罰 の1種だけ）を使う。
    // 「声が戻るかどうか」を投げる形にし、戻ったときだけ墓から1体を探す。
    effects: [
      { type: 'coinFlip', count: 2, min: 1, then: [{ type: 'searchCreature' }, { type: 'heal', target: 'ownActive', value: 60 }, { type: 'heal', target: 'ownBenchAll', value: 20 }] },
      { type: 'draw', value: 2 },
    ],
  },
  {
    id: 'a034', name: 'アヌンナキの裁定', kind: 'action', origin: 'mesopotamia', rarity: 'superRare',
    flavor: '七柱の裁き手が並び、ひとりずつ是非を述べる。うなずいた数だけ罰が降る。',
    // mesopotamia の SR 枠。効果は damagePerHeads（道標では a013 運命の三女神 の1種だけ）。
    // 「うなずいた数だけ罰が降る」がそのまま投げる回数になる。
    // a029 天命の粘土板 と同じ系統で、板に刻まれた天命を読み上げる側の札である。
    //
    // 最初は 30×3（評価値50）で書いたが、card-value の実測が +10.4pt で、
    // **既存の SR 道標6種の最大（a013 運命の三女神 +6.7pt）を上回った**。
    // 帯の判定（総合力180.0）は SR のままなので rarity --diff は通っていた。
    // 回数を7・1回分を10に割り直して評価値40（総合力144.0）に落としている。
    // 7回は道標・姫神を通じて最多（これまでの最多は3回）。「七柱」がそのまま回数になる。
    effects: [
      { type: 'damagePerHeads', target: 'opponentActive', value: 10, count: 7 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'a035', name: '鳴鏑', ruby: 'なりかぶら', kind: 'action',
    origin: 'japan', rarity: 'rare',
    /*
     * japan の R 枠。**道標34枚で R が空いていたのは japan だけ**だった（実測）。
     *
     * 対象の偏りも一緒に埋める。道標の対象は opponentActive 19 に対し
     * opponentBenchRandom は2しか無い（a016 / a017）。ここを3つめにする。
     *
     * ★ 最初は「返し矢」として
     *   `damage opponentBenchRandom 60` ＋ `selfDamage 10`（評価値20）で書いた。
     * 天若日子の鏑矢が投げ返される話をそのまま形にしたものだったが、
     * 6万戦プールの実測が **−1.9pt** で、**既存の R 道標11種の最小（a015 −0.1pt）を
     * 1.8pt 下回った**。70 に上げても −1.1pt にしかならない。
     * **ベンチの無作為狙いはこのゲームでは通りが悪い**（既存で最も強い
     * a017 星からの色 でも +2.9pt で、それもドローが付いている形である）。
     * 自傷を外し、同じ話の「射る側」の札として書き直した。
     *
     * 評価値 50×0.5 + 5 = 30 → 総合力 108.0（R は 60〜189 ＝ 評価値 16.7〜31.9）。
     * **効果3つは道標では6種あるが6種とも UR** なので、R では2つに留める。
     */
    flavor: '鳴りながら飛ぶ矢。音の落ちた先に、隠れていた者の影が立つ。',
    effects: [
      { type: 'damage', target: 'opponentBenchRandom', value: 50 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'a036', name: '不死の甘露', ruby: 'ふしのかんろ', kind: 'action',
    origin: 'india', rarity: 'common',
    /*
     * india の C 枠。道標の C は5系統しか埋まっておらず、空いているのは
     * norse / egypt / india の3つ。**india は道標が3枚で系統のなかで最少**なので、
     * レアリティの穴と枚数の偏りを同時に埋められる。
     *
     * 乳海攪拌で得たアムリタ。a002 招雷の儀（UR）・a019 金翅鳥の急襲（R）・
     * a025 ドゥルガーの凱旋（SR）に続く4枚目で、india の道標が4段そろう。
     *
     * 対象は ownBenchAll（道標では4つしか使っていない）。
     * 評価値 20×0.4 + 5 = 13 → 総合力 46.8（C は 60 未満）。a005 招集の祈り と同点。
     *
     * ダメージを持たない回復の札なので SPEC 8.2 は字義どおりには当てられない（SPEC 16.7）。
     * 健全さはターン上限到達率 0% で見る（2026-10-03 の a030 大祓 が先例）。
     */
    flavor: '攪拌の果てに浮かんだ一滴。控えの者たちの傷から順に、ゆっくりと塞がっていく。',
    effects: [
      { type: 'heal', target: 'ownBenchAll', value: 20 },
      { type: 'draw', value: 1 },
    ],
  },
  {
    id: 'a037', name: 'オーズレリル', kind: 'action',
    origin: 'norse', rarity: 'common',
    /*
     * **道標の C が無い系統は norse と egypt の2つだけだった**（その場で数えた。
     * ほかの6系統は1枚以上ある）。a037 と a038 でその行が埋まる。
     *
     * オーズレリルは詩の蜜酒を湛えた釜。一口で言葉が溢れる。
     * 「言葉が溢れる」をドロー2枚に、「痛みが遠のく」を小さな回復に当てた。
     *
     * **`draw` と `heal:ownActive` を組んだ札は、支援98種で0種だった。**
     * （i033 八咫鏡 が searchCreature 付きの3効果で持っているが、2つだけの組は無い。）
     *
     * 評価値 2×5 + 10×0.6 = 16 → 総合力 57.6。C 帯（16.67 未満）の上端。
     *
     * **★ 最初は『エイトルの滴り』として毒を置くだけの札で書き、測って捨てた。**
     * 原初の毒エイトルを `applyStatus` 単独に当てた札で、**この形も支援98種で0種**
     * だったが、6万戦プールの寄与が **−2.0pt**。C 道標7種の帯（−0.8〜+6.2pt /
     * 平均 +1.5pt）の下に落ちる。**毒は単独では効かない**——既存の毒札5種は
     * すべて何かと組んでいる（i013 damage / i034 benchAll / a006 damage /
     * a020 discardEnergy / a021 draw）。
     * 次に `searchCreature` + 回復10 を試したが **−1.5pt** でまだ帯の下だった。
     * C 帯で効いているのはドローの札である（a011 +6.2 / a001 +4.3 / a005 +2.1）。
     */
    flavor: '詩の蜜酒を湛えた釜。一口含めば言葉が溢れ、傷の痛みも遠のくという。',
    effects: [
      { type: 'draw', value: 2 },
      { type: 'heal', target: 'ownActive', value: 10 },
    ],
  },
  {
    id: 'a038', name: '熱砂の渦', ruby: 'ねっさのうず', kind: 'action',
    origin: 'egypt', rarity: 'common',
    /*
     * egypt の道標も C が0だった。5種すべてが R 以上で、
     * **いちばん安い札でも R**（a004 / a015 / a020）という偏りがあった。
     *
     * 砂嵐は前に立つ者を退かせ、運が悪ければ削る。
     * 「退かせる」を `switchOpponent`、「運が悪ければ」を `damagePerHeads` に当てた。
     *
     * **`switchOpponent` と `damagePerHeads` を組んだ札は、支援98種で0種。**
     * egypt の道標で `switchOpponent` を使っているのは a026 ヘカの言葉（UR）だけで、
     * そちらは入れ替えたうえで殴って剥がす3効果の札。**こちらは2効果に留める。**
     *
     * 評価値 10 + 10×1÷2 = 15 → 総合力 54.0。
     */
    flavor: '地平から立ちのぼる砂の柱。前に出た者から順に退かされ、肌を灼かれる。',
    effects: [
      { type: 'switchOpponent' },
      { type: 'damagePerHeads', target: 'opponentActive', value: 10, count: 1 },
    ],
  },
  {
    id: 'a039', name: 'プロメテウスの火', ruby: 'プロメテウスのひ', kind: 'action',
    origin: 'greece', rarity: 'superRare',
    /*
     * 2026-11-13 実測。道標は38種あって、**系統ごとの数がいちばん少ないのは
     * china / india / greece の4種**（他は5〜6種）。系統×レアリティの表は
     * 72通りすべてが1種以上で埋まっているので、空白ではなく**薄いところ**を見る。
     * レアリティの行は UR 8 < C 9 = SR 9 < R 12 で、**SR と UR がいちばん薄い。**
     * この札で greece を5種にし、SR の行を10にする。
     *
     * 効果タイプも道標では薄いものから選ぶ（attachEnergy 2 / gainEnergy 2 /
     * selfDamage 2 / coinFlip 2 が同率で最少）。**前の3つを1枚に組む。**
     * `attachEnergy + gainEnergy + selfDamage` の組は**支援102種で初**である
     * （i027 ネクロノミコンは4効果の中に3つとも含むが、同じ組だけの札は無い）。
     *
     * **a002 招雷の儀（india/UR・attachEnergy ownActive 2）の下位互換にしない。**
     * 配る先を控え全体（ownBenchAll）にし、「もう一度つけられる」を足して、
     * 代わりに自分が裂かれる形にした。火を人に渡した者の話なので、
     * 受け取るのは前に立つ1体ではなく控えの全員のほうが据わりがよい。
     *
     * 評価値 35 + 30 − 20 = 45 → 総合力 162.0。SR の帯（115〜190）の中。
     * **既存 SR 道標の上端と同じ値**なので、追加後に card-value で実測して
     * 同レアリティ・同種別の平均と突き合わせる（a034 アヌンナキの裁定の先例）。
     */
    flavor: '天から盗んだ火を、鎖に繋がれてなお人へ配り続けた。渡した者の肝は、毎朝ついばまれる。',
    effects: [
      { type: 'attachEnergy', target: 'ownBenchAll', value: 1 },
      { type: 'gainEnergy' },
      { type: 'selfDamage', value: 20 },
    ],
  },
  {
    id: 'a040', name: '羿の射日', ruby: 'げいのしゃじつ', kind: 'action',
    origin: 'china', rarity: 'ultra',
    /*
     * もう1枚は china を5種にし、UR の行を9にする（上の a039 と同じ実測から）。
     *
     * **`damagePerHeads` と `damage: opponentBenchAll` を組んだ札は支援102種で初。**
     * 十の日が昇ったので九つを射落とした、という話がそのまま2つの効果になる。
     * 射るほうは当たり外れがあるので `damagePerHeads`、
     * 落ちた日が地を焼くので控え全体へ `damage` が乗る。
     *
     * **count は9。** これまでの最多は a034 アヌンナキの裁定の7で、
     * 姫神のワザは最多3である。「九つ射落とす」がそのまま回数になる。
     * `damagePerHeads` の評価値は value×count÷2 で、**期待値と一致する**
     * （9回の表の期待値は 4.5 回）。盛っても削ってもいない。
     *
     * **亀卜・筊杯の形（coinFlip）は china では取らない。** i015 亀甲の卜 と
     * i017 筊杯 がすでに同じ占いの札で、3枚目になってしまう（2026-11-13 実測）。
     *
     * 評価値 10×9÷2 + 10×1.5 = 60 → 総合力 216.0。
     * UR 道標の帯（既存は 198.0〜252.0）の中ほど。
     */
    flavor: '十の日が同時に昇り、地は焼けた。弓の名手が九つを射落とし、ひとつだけを残した。',
    effects: [
      { type: 'damagePerHeads', target: 'opponentActive', value: 10, count: 9 },
      { type: 'damage', target: 'opponentBenchAll', value: 10 },
    ],
  },
  {
    /*
     * 2026-11-21 追加。道標は系統 × レアリティが全部埋まっているので、数の偏りで選ぶ。
     * **india が4種で最少**（他は5種、egypt は6種）だったので、ここを5種にする。
     *
     * 効果タイプは **coinFlip が2種で道標では最少**（a012 神罰 / a033 開口の儀）。
     * **コモンの coinFlip は1枚も無い**ので、そこに置く。
     *
     * **`count: 1, min: 1` にする理由。** `expectedDamage` は coinFlip を
     * 中身の半分で数えるが、これが実態と一致するのは**1枚投げて1枚表**のときだけ
     * である（2枚投げて1枚以上なら実際は 75%）。判断10 が未決のあいだは、
     * **持ち点と実態がずれない形だけを使う。**
     *
     * 当たりの中身を2つにしたのは、a012（素のダメージ1つ）と別方向にするため。
     * 因果は返ってくるか返ってこないかで、返ってきたときは**打点と気付き**を同時に得る。
     *
     * 評価値 (20 + 5) ÷ 2 = 12.5 → 総合力 45.0。コモンの帯（60未満）の中ほど
     * （既存の道標コモンは −18.0〜57.6）。
     */
    id: 'a041', name: '因果の目', ruby: 'いんがのめ', kind: 'action',
    origin: 'india', rarity: 'common',
    flavor: '為したことは、賽の目のように巡って返る。いつ返るかだけが誰にも読めない。',
    effects: [
      {
        type: 'coinFlip', count: 1, min: 1,
        then: [
          { type: 'damage', target: 'opponentActive', value: 20 },
          { type: 'draw', value: 1 },
        ],
      },
    ],
  },
  {
    /*
     * 2026-11-21 追加。対象では **opponentBenchRandom が3件で最少**
     * （a016 イシュタルの門 / a017 星からの色 / a035 鳴鏑）。
     * 効果タイプでも **selfDamage が3件**と薄い。**この2つを1枚で埋める。**
     *
     * **盲の射手が投げ、狙っていない者に当たる**話なので、控えの1体を無作為に
     * 撃つ形がそのまま筋になる。投げた者が罰を負うので `selfDamage` が付く。
     *
     * **a016 の形（素の opponentBenchRandom 1つ）の2枚目にしない。**
     * 自傷を付けて打点を上げ、同じ対象でも別の使いどころにする。
     * norse のコモンは a037 オーズレリル の1種だけだったので、ここも2種になる。
     *
     * 評価値 40×0.5 − 10 = 10 → 総合力 36.0。コモンの帯の中。
     */
    id: 'a042', name: 'ミストルティンの枝', ruby: 'ミストルティンのえだ', kind: 'action',
    origin: 'norse', rarity: 'common',
    flavor: '誓いを立てさせ忘れた、ただ一本の若枝。目の見えぬ手に握らせれば、狙わずとも当たる。',
    effects: [
      { type: 'damage', target: 'opponentBenchRandom', value: 40 },
      { type: 'selfDamage', value: 10 },
    ],
  },
  {
    id: 'a043', name: 'エレウシスの秘儀', ruby: 'エレウシスのひぎ', kind: 'action',
    origin: 'greece', rarity: 'superRare',
    flavor: '語ることを禁じられた儀。松明を手に幾段も降りた者だけが、麦の穂の意味を知って戻る。',
    /*
     * **効果が4個の道標は0種だった**（1個11種 / 2個24種 / 3個7種）。
     * 神具には1種ある（2026-11-29 に数えた）。ここを埋める。
     *
     * 幾段もの儀を踏んで初めて見えるものがある話なので、
     * **小さな効果を4つ並べる**形がそのまま筋になる。
     * SPEC 8.2 のとおり回復（10）はダメージ（20）より小さくしてある。
     */
    effects: [
      { type: 'draw', value: 2 },
      { type: 'searchCreature' },
      { type: 'heal', target: 'ownActive', value: 10 },
      { type: 'damage', target: 'opponentActive', value: 20 },
    ],
  },
  {
    id: 'a044', name: '羊肝の兆し', ruby: 'ようかんのきざし', kind: 'action',
    origin: 'mesopotamia', rarity: 'rare',
    flavor: '犠牲の羊から取り出した肝を、粘土の模型と見比べて読む。皺の一本が明日の戦を決める。',
    /*
     * 効果タイプの最少は coinFlip 3 / gainEnergy 3 / attachEnergy 3 で並んでいた。
     * **coinFlip と gainEnergy を1枚で埋める。**
     *
     * 占いの札は china に2種（i015 亀甲の卜 / i017 筊杯）あるが、
     * **羊の肝で兆しを読むのは mesopotamia の作法**なので系統が重ならない。
     */
    effects: [
      {
        type: 'coinFlip', count: 1, min: 1,
        then: [{ type: 'gainEnergy' }, { type: 'draw', value: 1 }],
      },
    ],
  },
  {
    id: 'a045', name: '盟神探湯', ruby: 'くかたち', kind: 'action',
    origin: 'japan', rarity: 'common',
    flavor: '熱湯に手を入れさせ、爛れたかどうかで真偽を分ける古い裁き。偽りを述べた者だけが爛れるという。',
    /*
     * 2026-12-07 追加。道標は系統ごとの合計が egypt / greece / mesopotamia / norse の6に対し
     * **china / cthulhu / india / japan は5**だった（その場で実測）。
     * japan はさらに **common が1種（a005 招集の祈り）だけ**で、そこを埋める。
     *
     * 効果タイプの最少は attachEnergy 3 / gainEnergy 3 の次が
     * applyStatus 4 / selfDamage 4 / coinFlip 4 / **damagePerHeads 4**。
     * **コモンの持ち点（総合力 60 未満＝最大威力 16.7 未満）に収まるのは damagePerHeads のほう**で、
     * attachEnergy（35）や gainEnergy（30）を入れると一気に R や SR に跳ねる。
     *
     * 総合力 15.0 × 3.6 = 54.0（コモンは 60 未満）。`15 × 2 ÷ 2 = 15`。
     *
     * **a005 招集の祈り（searchCreature ＋ draw）とは別の形**にしてある。
     * 湯に問うのは一度きりなので効果も1つ。
     */
    effects: [
      { type: 'damagePerHeads', target: 'opponentActive', value: 15, count: 2 },
    ],
  },
  {
    id: 'a046', name: '狂気の山脈', ruby: 'きょうきのさんみゃく', kind: 'action',
    origin: 'cthulhu', rarity: 'superRare',
    flavor: '南極の奥に、人より古い都市の壁が立っている。踏み込んだ隊のうち、正気で戻った者はいない。',
    /*
     * 2026-12-07 追加。cthulhu も合計5の系統で、**SR が1種（a022 深淵の呼び声）だけ**だった。
     *
     * 薄い効果タイプを2つ同時に埋める——**coinFlip 4** と **applyStatus 4**。
     * **`count: 1` / `min: 1` にしてある**ので、`expectedDamage` の「中身の半分」という
     * 見積もりが実際の確率（1/2）と正確に一致する。
     * （`count` を増やすと確率は上がるのに評価は半分のままで、見積もりがずれる）
     *
     * 総合力 42.5 × 3.6 = 153.0（SR は 115 以上 190 未満）。
     * 中身は `damage 70` ＋ `applyStatus` 15 で 85、その半分で 42.5。
     *
     * **a041 因果の目（coinFlip の中が damage ＋ draw）とは中身が違う。**
     * 山脈は「踏み込めば正気を失う」ので、当たったときだけ重く効く形にした。
     */
    effects: [
      {
        type: 'coinFlip', count: 1, min: 1,
        then: [
          { type: 'damage', target: 'opponentActive', value: 70 },
          { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' },
        ],
      },
    ],
  },
]

// ------------------------------------------------ 絶技（バトル場の対応キャラ専用）

export const ULTIMATES: readonly UltimateCard[] = [
  {
    id: 'u001', name: '天叢焼', ruby: 'あめのむらやき', kind: 'ultimate',
    origin: 'japan', rarity: 'ultra', requires: 'f002',
    flavor: '生まれた瞬間に母を焼いた火が、そのまま戦場を舐める。カグツチEXの極み。',
    cost: ['fire', 'fire', 'colorless'],
    effects: [
      { type: 'damage', target: 'opponentActive', value: 110 },
      { type: 'damage', target: 'opponentBenchAll', value: 10 },
    ],
  },
  {
    id: 'u002', name: '世界樹の恵み', ruby: 'せかいじゅのめぐみ', kind: 'ultimate',
    origin: 'norse', rarity: 'ultra', requires: 's001',
    flavor: '枝が天を覆い、根が泉を汲み上げる。傷つきながらも立ち続ける大樹の力。',
    cost: ['forest', 'forest', 'colorless'],
    effects: [
      // 90 だと対応キャラ（ユグドラシルEX）の最強ワザとの差が +2 しかなく、
      // コストとターンを払って撃つ意味が無かった。他の絶技と同じ +10〜+20 に合わせる
      // （u003 黄の印 が同じ理由で死に札になった実例がある。SPEC 16.5）
      { type: 'damage', target: 'opponentActive', value: 100 },
      { type: 'heal', target: 'self', value: 20 },
    ],
  },
  {
    id: 'u003', name: '黄の印', ruby: 'きいろのしるし', kind: 'ultimate',
    origin: 'cthulhu', rarity: 'ultra', requires: 'k006',
    flavor: '風がかたちを変え、見てはならない印を空に描く。読めた者から崩れていく。',
    cost: ['wind', 'wind', 'colorless'],
    effects: [
      // ハスターEX 自身の「かぜにのるもの」と同コスト同威力だったため、
      // 絶技が一度も選ばれない死に札になっていた。他の絶技と同じく
      // 対応キャラの最強ワザより一段上に置く（夜間レポート 2026-08-19）
      { type: 'damage', target: 'opponentActive', value: 120 },
      { type: 'discardEnergy', target: 'opponentActive', value: 1 },
    ],
  },
  {
    id: 'u004', name: '地底の眠り', ruby: 'ちていのねむり', kind: 'ultimate',
    origin: 'cthulhu', rarity: 'ultra', requires: 'e008',
    flavor: '黒い泥が洞窟から溢れ出す。沈んだものは二度と形を取り戻さない。',
    cost: ['earth', 'earth', 'colorless'],
    effects: [
      { type: 'damage', target: 'opponentActive', value: 100 },
      { type: 'damage', target: 'opponentBenchAll', value: 10 },
    ],
  },
  {
    id: 'u005', name: '神威の雷', ruby: 'しんいのいかずち', kind: 'ultimate',
    origin: 'greece', rarity: 'ultra', requires: 't003',
    flavor: '天が裂け、逆らう者の上にだけ落ちる。神々の王が下す最後の答え。',
    cost: ['thunder', 'thunder', 'colorless'],
    effects: [
      { type: 'damage', target: 'opponentActive', value: 120 },
      { type: 'selfDamage', value: 20 },
    ],
  },
  {
    id: 'u006', name: '星辰再臨', ruby: 'せいしんさいりん', kind: 'ultimate',
    origin: 'cthulhu', rarity: 'ultra', requires: 'w002',
    flavor: '星の位置が正しくなった。海底の都が浮上し、見た者の理性が砕ける。',
    cost: ['water', 'water', 'colorless'],
    effects: [
      { type: 'damage', target: 'opponentActive', value: 120 },
      { type: 'selfDamage', value: 20 },
    ],
  },
  {
    id: 'u007', name: '天岩戸開', ruby: 'あまのいわとびらき', kind: 'ultimate',
    origin: 'japan', rarity: 'ultra', requires: 'l001',
    flavor: '閉ざされた岩戸が開き、世界に光が戻る。隠れていたものがすべて見える。',
    cost: ['light', 'light', 'colorless'],
    effects: [
      { type: 'damage', target: 'opponentActive', value: 100 },
      { type: 'draw', value: 2 },
    ],
  },
  {
    id: 'u008', name: '這い寄る混沌', ruby: 'はいよるこんとん', kind: 'ultimate',
    origin: 'cthulhu', rarity: 'ultra', requires: 'd001',
    flavor: '千の貌のどれが本物か、誰も言い当てられない。答えを探した者から壊れる。',
    cost: ['dark', 'dark', 'colorless'],
    effects: [
      { type: 'damage', target: 'opponentActive', value: 100 },
      { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' },
    ],
  },
  {
    id: 'u009', name: '光芒一閃', ruby: 'こうぼういっせん', kind: 'ultimate',
    origin: 'original', rarity: 'ultra', requires: 'l009',
    flavor: '影が追いつくより先に、光は直線を抜けきっている。並んだ者はもう見えない。',
    cost: ['light', 'light', 'colorless'],
    effects: [
      { type: 'damage', target: 'opponentActive', value: 120 },
      { type: 'discardEnergy', target: 'opponentActive', value: 1 },
    ],
  },
  {
    id: 'u010', name: '大地震', ruby: 'おおなゐ', kind: 'ultimate',
    origin: 'greece', rarity: 'ultra', requires: 'w001',
    flavor: '矛の先が海底を打つ。ひび割れは岸まで走り、立っていられる者はいない。',
    cost: ['water', 'water', 'colorless'],
    effects: [
      { type: 'damage', target: 'opponentActive', value: 80 },
      { type: 'damage', target: 'opponentBenchAll', value: 10 },
    ],
  },
  {
    id: 'u011', name: '焼き払う剣', ruby: 'やきはらうつるぎ', kind: 'ultimate',
    origin: 'norse', rarity: 'ultra', requires: 'f003',
    flavor: '太陽より明るい炎の剣。振り抜いた跡には、燃やすものが何も残らない。',
    cost: ['fire', 'fire', 'colorless'],
    effects: [
      { type: 'damage', target: 'opponentActive', value: 70 },
      { type: 'discardEnergy', target: 'opponentActive', value: 1 },
    ],
  },
  {
    id: 'u012', name: '九歩の雷', ruby: 'きゅうほのいかずち', kind: 'ultimate',
    origin: 'norse', rarity: 'ultra', requires: 't004',
    flavor: '大蛇の頭を砕いた槌。返り血の毒を浴び、九歩あゆんで倒れると知りながら振るう。',
    cost: ['thunder', 'thunder', 'colorless'],
    effects: [
      { type: 'damage', target: 'opponentActive', value: 90 },
      { type: 'selfDamage', value: 10 },
    ],
  },
  {
    id: 'u013', name: '五色の石', ruby: 'ごしきのいし', kind: 'ultimate',
    origin: 'china', rarity: 'ultra', requires: 'e009',
    flavor: '崩れた天の裂け目を、練り上げた五色の石で塞ぐ。世界が繕われるあいだ、己の傷もまた閉じていく。',
    cost: ['earth', 'earth', 'colorless'],
    effects: [
      // 女媧の最強ワザ「天を繕う」は効率 27.33。ここを 30.67 にして比 1.122 に置く。
      // 中国系統はこれが初の絶技で、SPEC 16.5.2 が「作れない」としていた4系統のひとつ
      { type: 'damage', target: 'opponentActive', value: 80 },
      { type: 'heal', target: 'self', value: 20 },
    ],
  },
  {
    id: 'u014', name: '四方の風', ruby: 'しほうのかぜ', kind: 'ultimate',
    origin: 'mesopotamia', rarity: 'ultra', requires: 't009',
    flavor: '四方から呼んだ風で大蛇の腹を膨らませ、動けなくしてから射抜く。裂けた体は天と地に分けられた。',
    cost: ['thunder', 'thunder', 'colorless'],
    effects: [
      // マルドゥクの最強ワザ「五十の名」は効率 26.67。ここを 30.83 にして比 1.156 に置く。
      // 中東系統もこれが初の絶技
      { type: 'damage', target: 'opponentActive', value: 70 },
      { type: 'damage', target: 'opponentBenchAll', value: 15 },
    ],
  },
  {
    id: 'u015', name: 'アメン＝ラーの顕現', ruby: 'アメン＝ラーのけんげん', kind: 'ultimate',
    origin: 'egypt', rarity: 'ultra', requires: 'k009',
    flavor: '隠れていた風が姿を現し、王として立つ。名を知られた瞬間、その息はすべてを薙ぎ払う。',
    cost: ['wind', 'wind', 'colorless'],
    effects: [
      /*
       * アメンの最強ワザ「隠れたる者」は効率 26.67。ここを 33.33 にして比 1.25 に置く。
       * エジプト系統はこれが初の絶技。
       *
       * **使用率が低いのは承知のうえ。原因は効果ではなく対応姫神の生存力にある。**
       * 最初は `switchOpponent` を添えて 85ダメージにしたが、pool 1万戦で使用率 12.8%。
       * 素の打点 100 に振り直しても 13.4% でほとんど動かなかった。
       *
       * 絶技16種を対応姫神ごとに並べると、EX 由来の平均使用率 37.5% に対して
       * 非EX 由来は 21.1%。非EX のなかでも HP 順に並び、アメンは **HP110 で最小**である。
       * 撃つ価値（＝効率比）が基準内でも、**バトル場に立ち続けられなければ撃つ機会が来ない**。
       * SPEC 16.5.1 の効率比は前者しか見ていない（2026-09-05 の夜間ジョブで測定）
       */
      { type: 'damage', target: 'opponentActive', value: 100 },
    ],
  },
  {
    id: 'u016', name: '血より生る神', ruby: 'ちよりなるかみ', kind: 'ultimate',
    origin: 'japan', rarity: 'ultra', requires: 'f001',
    flavor: '斬られた体から流れた血が岩に落ち、そのたびに新しい神が立ち上がった。',
    cost: ['fire', 'fire', 'colorless'],
    effects: [
      // カグツチの最強ワザ「焼き尽くす」は効率 23.33。ここを 27.67 にして比 1.186 に置く。
      // 絶技で searchCreature を使うのは初。血から神が生まれる神話をそのまま効果にした
      { type: 'damage', target: 'opponentActive', value: 75 },
      { type: 'searchCreature' },
    ],
  },
  {
    id: 'u019', name: '千の御名', ruby: 'せんのみな', kind: 'ultimate',
    origin: 'india', rarity: 'ultra', requires: 'w010',
    flavor: '千の名で呼ばれる維持の神。名をひとつ唱えるごとに世界が保たれ、唱えた者の内にも力が満ちる。',
    cost: ['water', 'water', 'colorless'],
    effects: [
      /*
       * ヴィシュヌの最強ワザ「十の顕現」は効率 30.00。ここを 35.00 にして比 1.167 に置く。
       * **インド系統はこれが初の絶技**（16種を数えたところ india が0だった）。
       *
       * 絶技で attachEnergy を使うのも初。維持の神なので、討つと同時に
       * 自分のバトル場を整える形にした。damage + attachEnergy の組も絶技では初
       */
      { type: 'damage', target: 'opponentActive', value: 70 },
      { type: 'attachEnergy', target: 'ownActive', value: 1 },
    ],
  },
  {
    id: 'u020', name: '終わりなき夜', ruby: 'おわりなきよる', kind: 'ultimate',
    origin: 'egypt', rarity: 'ultra', requires: 'd010',
    flavor: '日輪の船を待ち伏せる大蛇。斬られても翌日にはまた地平へ戻り、夜ごと同じ戦いが繰り返される。',
    cost: ['dark', 'dark', 'colorless'],
    effects: [
      /*
       * アペプの最強ワザ「日輪を呑む」は効率 31.67。ここを 35.00 にして比 1.105 に置く。
       * 闇属性の絶技は u008 の1種だけだったので、これで2種になる。
       *
       * **絶技で damagePerHeads を使うのは初。** 毎夜くり返され、そのたびに
       * 結果が変わる戦いなので、確定打点にコイン3枚ぶんを重ねた
       */
      { type: 'damage', target: 'opponentActive', value: 75 },
      { type: 'damagePerHeads', target: 'opponentActive', value: 20, count: 3 },
    ],
  },
  {
    id: 'u021', name: '指南車', ruby: 'しなんしゃ', kind: 'ultimate',
    origin: 'china', rarity: 'ultra', requires: 'e011',
    flavor: '霧に巻かれても南を指しつづける車。隠れた者は引きずり出され、帝の正面に立たされる。',
    cost: ['earth', 'earth', 'colorless'],
    effects: [
      /*
       * 黄帝EX の最強ワザ「涿鹿の戦い」は効率 33.33。ここを 36.67 にして比 1.100 に置く。
       * 中国系統の絶技は u013 の1種だけだったので、これで2種になる。
       *
       * **絶技で switchOpponent を使うのは初。** 支援カード7枚が使っているのに
       * 絶技18種では一度も出ていなかった（2026-09-29 実測）。
       *
       * **順番に意味がある。** 効果は書いた順に適用される（core/effects.ts の
       * applyEffects）ので、**引きずり出してから殴る**。霧の中の蚩尤を指南車が
       * 見つけ出す話なので、当たるのは入れ替わって出てきたほうである。
       * ベンチが空のときは switchOpponent が何もせず、打点だけが通る。
       */
      { type: 'switchOpponent' },
      { type: 'damage', target: 'opponentActive', value: 100 },
    ],
  },
  {
    id: 'u022', name: '原初の海', ruby: 'げんしょのうみ', kind: 'ultimate',
    origin: 'mesopotamia', rarity: 'ultra', requires: 'w011',
    flavor: '真水と塩水が分かれる前の海。すべてはここから生まれ、呑まれれば元のひとつに戻る。',
    cost: ['water', 'water', 'colorless'],
    effects: [
      /*
       * ティアマトEX の最強ワザ「十一の魔獣」は効率 31.67。
       * ここを 40.00 にして比 1.263 に置く。
       * メソポタミア系統の絶技は u014 の1種だけだったので、これで2種になる。
       *
       * 生まれる前の海に戻す話なので、**バトル場とベンチの区別なく**波が及ぶ。
       */
      { type: 'damage', target: 'opponentActive', value: 90 },
      { type: 'damage', target: 'opponentBenchAll', value: 20 },
    ],
  },
  {
    id: 'u023', name: '終末の舞踏', ruby: 'しゅうまつのぶとう', kind: 'ultimate',
    origin: 'india', rarity: 'ultra', requires: 'f011',
    flavor: '踏み鳴らす足が刻を終わらせる。灰になった世界の上で、同じ足がもう一度刻を始める。',
    cost: ['fire', 'fire', 'colorless'],
    effects: [
      /*
       * シヴァEX の最強ワザ「破壊の舞」は効率 30.00。
       * ここを 34.17 にして比 1.139 に置く（SPEC 16.5.1 の 1.05〜1.30）。
       *
       * **踊り手も灼ける**ので、元のワザと同じく selfDamage を残す。
       * 世界を終わらせる話なので、バトル場だけでなく控えにも灰が降る。
       */
      { type: 'damage', target: 'opponentActive', value: 90 },
      { type: 'damage', target: 'opponentBenchAll', value: 15 },
      { type: 'selfDamage', value: 10 },
    ],
  },
  {
    id: 'u024', name: '日月の双眼', ruby: 'じつげつのそうがん', kind: 'ultimate',
    origin: 'egypt', rarity: 'ultra', requires: 'k010',
    flavor: '右の眼が日を、左の眼が月を見る。二つが同時に開いたとき、隠れていられる者はいない。',
    cost: ['wind', 'wind', 'colorless'],
    effects: [
      /*
       * ホルスEX の最強ワザ「天空の裁き」は効率 33.33。
       * ここを 38.33 にして比 1.150 に置く。
       *
       * **双眼なので的が2つ**になる。元のワザが
       * opponentActive + opponentBenchRandom だったのを引き継ぎ、
       * 「隠れていられる者はいない」ぶん控えへの一撃を強くした。
       */
      { type: 'damage', target: 'opponentActive', value: 100 },
      { type: 'damage', target: 'opponentBenchRandom', value: 30 },
    ],
  },
  {
    id: 'u025', name: '千匹の仔', ruby: 'せんびきのこ', kind: 'ultimate',
    origin: 'cthulhu', rarity: 'ultra', requires: 's003',
    flavor: '黒山羊の胎から仔が溢れ、森の底を埋め尽くす。踏み分けて進む隙間は、もうどこにも無い。',
    cost: ['forest', 'forest', 'colorless'],
    effects: [
      /*
       * **絶技を付けられる姫神は、今夜の実測で s003 の1体しか残っていなかった**
       * （無属性を除き、最強ワザがコスト3で、まだ絶技が割り当てられていない姫神）。
       * ここを埋めると、残りは0体になる。
       *
       * シュブニグラスの最強ワザ「黒き牝山羊」は 70 / コスト3 ＝ 効率 23.33。
       * ここを 85 / 3 ＝ 28.33 にして比 **1.214** に置く（SPEC 16.5.1 の 1.05〜1.30）。
       *
       * 「千匹の仔」なので**的は前も控えも**になる。素の「黒き牝山羊」が
       * バトル場だけを殴る形だったのに対し、仔が溢れて場を埋める側に広げた。
       * 70 + 10×1.5 ＝ 85。
       */
      { type: 'damage', target: 'opponentActive', value: 70 },
      { type: 'damage', target: 'opponentBenchAll', value: 10 },
    ],
  },

  // --------------------------------- 2026-10-21 追加（絶技の番）
  {
    id: 'u026', name: '万木斉発', ruby: 'ばんぼくせいはつ', kind: 'ultimate',
    origin: 'china', rarity: 'ultra', requires: 's010',
    flavor: '東方の神が杖を振ると、枯れ木という枯れ木がいっせいに芽を吹く。芽は味方の足もとからも伸びる。',
    cost: ['forest', 'forest', 'colorless'],
    effects: [
      /*
       * 絶技を付けられる姫神は今夜の実測で3体だけだった（無属性を除き、
       * 最強ワザがコスト3で、まだ絶技が割り当てられていない姫神）。
       * s010 句芒EX / t010 アンズーEX / d011 アヌビスEX。そのうち2体をここで埋める。
       *
       * **薄いところを選んだ。** 絶技23種の系統は china 2 / 属性は forest 2 で、
       * どちらも最少の並びだった（系統の最少は original 1 だが、該当する姫神がいない）。
       *
       * 句芒EX の最強ワザ「東方の春」は評価値 108 / コスト3 ＝ 効率 36.00。
       * 許容域は 113.4〜140.4（SPEC 16.5.1 の 1.05〜1.30）。
       * 80 + 30×0.4 + 30 ＝ 122 → 効率 40.67、比 **1.130**。
       *
       * **`gainEnergy` は絶技では初めて使う。** 絶技23種が使っていた効果タイプは
       * 10種で、`coinFlip` と `gainEnergy` の2つだけ一度も出ていなかった（実測）。
       * 「芽を押し上げる」がそのままエネルギーの前借りになる。
       *
       * 回復を控え全体にしたのは**的の偏りを埋めるため**。絶技の的は
       * opponentActive に大きく偏っていて、ownBenchAll は一度も出ていなかった。
       * 春は前に立つ者だけでなく、控えている者の足もとにも届く。
       *
       * SPEC 8.2（回復量 < ダメージ量）: 30 < 80。
       */
      { type: 'damage', target: 'opponentActive', value: 80 },
      { type: 'heal', target: 'ownBenchAll', value: 30 },
      { type: 'gainEnergy' },
    ],
  },
  {
    id: 'u027', name: '天命簒奪', ruby: 'てんめいさんだつ', kind: 'ultimate',
    origin: 'mesopotamia', rarity: 'ultra', requires: 't010',
    flavor: '嵐の巨鳥が粘土板を掴んで舞い上がる。板に刻まれた誰かの天命が、めくれるたびに書き換わる。',
    cost: ['thunder', 'thunder', 'colorless'],
    effects: [
      /*
       * アンズーEX は**既にある札と直につながっている**。姫神の説明文が
       * 「天命の粘土板を攫って山へ去り」で、その粘土板が `a029 天命の粘土板`
       * （mesopotamia / UR の道標）として既に場にある。攫う側をここで出す。
       *
       * 系統 mesopotamia も絶技では2種しかなく、最少の並びだった。
       *
       * アンズーEX の最強ワザ「天命を攫う」は評価値 100 / コスト3 ＝ 効率 33.33。
       * 許容域は 105.0〜130.0。80 + (60 + 15)/2 ＝ 117.5 → 効率 39.17、比 **1.175**。
       *
       * **`coinFlip` も絶技では初めて使う**（`gainEnergy` と並んで未使用だった）。
       * 天命を決める板なので、めくって決まるのがそのまま札の形になる。
       *
       * **`count` は 1 にしてある。** `expectedDamage` は `coinFlip` を
       * 回数に関わらず `then` の半分として数えるので、2回・1回以上にすると
       * 実際は 3/4 で当たるのに 1/2 として採点され、**評価値が実態より低く出る**。
       * 検査を通すために実態と採点をずらすことになるので、そろえた。
       */
      { type: 'damage', target: 'opponentActive', value: 80 },
      {
        type: 'coinFlip', count: 1, min: 1,
        then: [
          { type: 'damage', target: 'opponentActive', value: 60 },
          { type: 'discardEnergy', target: 'opponentActive', value: 1 },
        ],
      },
    ],
  },
  {
    /*
     * d011 アヌビスEX の絶技。
     *
     * ★ **その場で数えたら、絶技を付けられる姫神は d011 の1体しか残っていなかった**
     * （無属性を除き、最強ワザがコスト3で、まだ絶技が割り当てられていない姫神）。
     * 既存の絶技は25種・対応済みも25体である。だから今夜の2枚目は姫神に回した（w012）。
     *
     * 効率の比（SPEC 16.5.1）。d011 の最強ワザ「冥界の審判」は
     * `damage 100` ＋ `discardEnergy 1` で評価値 115、コスト3なので効率 38.33。
     * 許される帯は 1.05〜1.30 倍 ＝ 効率 40.25〜49.83、コスト3なら評価値 120.75〜149.5。
     * こちらは `damage 110` ＋ `discardEnergy 2` で評価値 140、効率 46.67、**比 1.217**。
     *
     * 心臓を羽根と釣り合わせ、傾いたぶんだけ喰らう札なので、
     * **相手から奪う**形（discardEnergy）を姫神より1段強くした。
     */
    id: 'u028', name: 'アメミットの顎', ruby: 'アメミットのあぎと', kind: 'ultimate',
    origin: 'egypt', rarity: 'ultra', requires: 'd011',
    flavor: '秤が傾いた者の心臓は、獅子と河馬と鰐の顎へ落ちる。二度と戻らない。',
    cost: ['dark', 'dark', 'colorless'],
    effects: [
      { type: 'damage', target: 'opponentActive', value: 110 },
      { type: 'discardEnergy', target: 'opponentActive', value: 2 },
    ],
  },  {
    /*
     * 2026-11-23 追加。**絶技を付けられる姫神は5体あるが、4体は未マージの夜間ブランチが
     * 押さえている**（#95 が w012 / t011、#103 が f012 / s011）。
     * **空いているのは d012 イシュタルEX だけ**なので、今夜の絶技は1枚だけにした
     * （2枚目は姫神に回した。e012 ガイアEX）。
     * 押さえられている4体に重ねて作ると、あの2本の PR が**二重の絶技**を抱えて
     * マージできなくなる。
     *
     * 効率の比（SPEC 16.5.1）。d012 の最強ワザ「冥界下り」は
     * `damage 110` ＋ `selfDamage 20` で評価値 90、コスト3なので効率 30.00。
     * 許される帯は 1.05〜1.30 倍 ＝ 効率 31.5〜39.0、コスト3なら評価値 94.5〜117。
     * こちらは `damage 95` ＋ `damage opponentBenchRandom 30` で
     * 評価値 95 + 15 = 110、効率 36.67、**比 1.222**。
     *
     * 冥界から戻るには**身代わりが要る**という話なので、
     * **前の1体を討ちつつ、控えの誰かが無作為に連れていかれる**形にした。
     * `opponentBenchRandom` を使う絶技は**これが初**である（既存26種はどれも使っていない）。
     */
    id: 'u033', name: '身代わりの掟', ruby: 'みがわりのおきて', kind: 'ultimate',
    origin: 'mesopotamia', rarity: 'ultra', requires: 'd012',
    flavor: '冥界から戻る者は、代わりを置いていかねばならない。誰が選ばれるかは誰にも分からない。',
    cost: ['dark', 'dark', 'colorless'],
    effects: [
      { type: 'damage', target: 'opponentActive', value: 95 },
      { type: 'damage', target: 'opponentBenchRandom', value: 30 },
    ],
  },
  {
    id: 'u034', name: 'ギガントマキア', kind: 'ultimate',
    origin: 'greece', rarity: 'ultra', requires: 'e012',
    /*
     * **絶技の系統は greece と india が2種で最少だった**（cthulhu 5 / egypt 4 / mesopotamia 4）。
     * ここを埋める。対応姫神は `e012 ガイアEX`。
     *
     * 大地そのものが巨人を産んで神々に戦を挑む話なので、
     * **前に立つ者だけでなく控えまで巻き込む**形にした。
     *
     * SPEC 16.5.1 の検算: e012 の効率は 35.0。
     *   110 + 10×1.5 = 125 → コスト3 で効率 41.67 → 比 1.190（1.05〜1.30 の中）
     */
    flavor: '腹から立ち上がった巨人たちが、天へ山を積む。産んだ者がそれを止めることはない。',
    cost: ['earth', 'earth', 'colorless'],
    effects: [
      { type: 'damage', target: 'opponentActive', value: 110 },
      { type: 'damage', target: 'opponentBenchAll', value: 10 },
    ],
  },
  {
    id: 'u035', name: '天つ風', ruby: 'あまつかぜ', kind: 'ultimate',
    origin: 'japan', rarity: 'ultra', requires: 'k012',
    /*
     * 対応姫神は `k012 フウジンEX`（2026-11-25 に足した japan × wind の UR）。
     * **EX 由来の絶技は使用率が高い**（平均 37.5% / 非EX は 21.1%。2026-09-05 実測）。
     *
     * `k012` の最強ワザ「風袋を解く」が袋の口を緩めるところなので、
     * **こちらは袋ごと空ける**。控えへの巻き込みを倍にして差を付けた。
     *
     * SPEC 16.5.1 の検算: k012 の効率は 36.67。
     *   100 + 20×1.5 = 130 → コスト3 で効率 43.33 → 比 1.182（1.05〜1.30 の中）
     */
    flavor: '背の袋を結び目ごと切る。吹き渡ったあとには、立っていた形が何ひとつ残らない。',
    cost: ['wind', 'wind', 'colorless'],
    effects: [
      { type: 'damage', target: 'opponentActive', value: 100 },
      { type: 'damage', target: 'opponentBenchAll', value: 20 },
    ],
  },
  {
    id: 'u036', name: '摘出', ruby: 'てきしゅつ', kind: 'ultimate',
    origin: 'cthulhu', rarity: 'ultra', requires: 's012',
    /*
     * 対応姫神は `s012 ミ＝ゴ`（SPEC 9.41）。**非EX（superRare・HP120）**なので、
     * 使用率は非EX の帯（2026-09-05 実測で平均 21.1%）に出ると見込む。
     *
     * `s012` の最強ワザ「胞子の霧」は**毒**で削る。**毒を重ねない。**
     * 気に入った頭だけを筒に移して持ち帰る話なので、
     * **相手から力の源（エネルギー）を取り去る**形にして役割を分けた。
     *
     * SPEC 16.5.1 の検算: s012 の効率は 31.67（80 + applyStatus 15 = 95 をコスト3）。
     *   100 + discardEnergy 1×15 = 115 → コスト3 で効率 38.33 → 比 1.211（1.05〜1.30 の中）
     */
    flavor: '麻酔は使わない。筒に移してもなお見聞きできるほうが、持ち帰る値打ちがあるからだ。',
    cost: ['forest', 'forest', 'colorless'],
    effects: [
      { type: 'damage', target: 'opponentActive', value: 100 },
      { type: 'discardEnergy', target: 'opponentActive', value: 1 },
    ],
  },
  {
    id: 'u037', name: '干戚の舞', ruby: 'かんせきのまい', kind: 'ultimate',
    origin: 'china', rarity: 'ultra', requires: 'd013',
    /*
     * 対応姫神は `d013 刑天`（2026-12-03 に足した china × dark の SR）。
     * こちらも**非EX（HP120）**。
     *
     * `d013` の最強ワザ「乱れ斬り」は**入れ替え**で前を動かす。**動かさない。**
     * 首を落とされてなお舞い続ける話なので、**前だけを見ていない**形にして、
     * 控えまで届かせた。
     *
     * SPEC 16.5.1 の検算: d013 の効率は 30.00（80 + switchOpponent 10 = 90 をコスト3）。
     *   90 + 10×1.5 = 105 → コスト3 で効率 35.00 → 比 1.167（1.05〜1.30 の中）
     */
    flavor: '首はもう無い。斧と盾だけが拍子を覚えていて、倒れるという段取りを知らない。',
    cost: ['dark', 'dark', 'colorless'],
    effects: [
      { type: 'damage', target: 'opponentActive', value: 90 },
      { type: 'damage', target: 'opponentBenchAll', value: 10 },
    ],
  },
]
