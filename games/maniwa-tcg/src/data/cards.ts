/**
 * キャラクターのカード定義。効果はすべてデータで表現し、関数や switch を書かない
 * （CLAUDE.md 4章）。解釈は core/effects.ts に一元化されているため、カード追加時に
 * ロジックを触る必要はない。
 *
 * 属性は9種（炎・森・風・土・雷・水・光・闇・無）。相性は core/types.ts の
 * WEAKNESS_CHART に1箇所だけ置き、カードは弱点を持たない（SPEC 17.4）。
 *
 * モチーフは世界の神話8系統（日本・エジプト・北欧・インド・中東・クトゥルフ・
 * ギリシア・中国）。属性ごとに8体、無8体の計72体で、どの属性にもどの系統にも
 * 偏りが出ないように配分している。神格はイラストの側で美少女として擬人化する
 * （SPEC 9.2）。解説は擬人化の根拠になるので、出典の姿や持ち物を残しておく。
 *
 * レアリティは HP とワザの期待値から決める（SPEC 8.3）。全デッキ共通で使われる
 * 無は稀少性が低いぶん1段下げている。
 *
 * ワザは「安い順」に並べる。AI が最後のワザを最強とみなす約束になっている。
 */
import type { CardDef, CardId, CardIndex, CreatureCard } from '../core/types.ts'
import { ACTIONS, ITEMS, ULTIMATES } from './support.ts'

// ------------------------------------------------ 炎
const FIRE: readonly CreatureCard[] = [
  {
    id: 'f001', name: 'カグツチ', kind: 'creature',
    flavor: '生まれ落ちた瞬間に母を焼いた火の神。切り裂かれた体からさらに神々が生まれた。',
    origin: 'japan', rarity: 'rare',
    type: 'fire', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '火の粉', ruby: 'ひのこ', cost: ['fire'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '焼き尽くす', ruby: 'やきつくす', cost: ['fire', 'fire', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 70 }] },
    ],
  },
  {
    id: 'f002', name: 'カグツチEX', kind: 'creature',
    flavor: '荒ぶる火そのもの。鎮められてなお、封じた社の奥で熱を放ち続けている。',
    origin: 'japan', rarity: 'ultra',
    type: 'fire', hp: 180, ex: true, retreatCost: 3, stage: 0,
    attacks: [
      { name: '焔の剣', ruby: 'ほむらのつるぎ', cost: ['fire', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
      { name: '天叢の炎', ruby: 'てんそうのほのお', cost: ['fire', 'fire', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 90 }, { type: 'damage', target: 'opponentBenchAll', value: 10 }] },
    ],
  },
  {
    id: 'f003', name: 'スルト', kind: 'creature',
    flavor: '世界の終わりに南方から現れ、炎の剣で大地を焼き尽くす巨人。',
    origin: 'norse', rarity: 'rare',
    type: 'fire', hp: 130, ex: false, retreatCost: 3, stage: 0,
    attacks: [
      { name: '刃の閃き', ruby: 'やいばのひらめき', cost: ['fire', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }] },
      { name: 'レーヴァテイン', cost: ['fire', 'fire', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 80 }, { type: 'selfDamage', value: 10 }] },
    ],
  },
  {
    id: 'f004', name: 'アグニ', kind: 'creature',
    flavor: '七つの舌を持つ火の神。供物を焼いて神々へ届ける、天と地の使者。',
    origin: 'india', rarity: 'common',
    type: 'fire', hp: 100, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '捧げ火', ruby: 'ささげび', cost: ['fire'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }, { type: 'draw', value: 1 }] },
      { name: '七枚の舌', ruby: 'しちまいのした', cost: ['fire', 'fire'],
        effects: [{ type: 'damagePerHeads', target: 'opponentActive', count: 2, value: 40 }] },
    ],
  },
  {
    id: 'f005', name: 'ヘパイストス', kind: 'creature',
    flavor: '足の悪い鍛冶の神。神々の武具はすべてこの手から生まれた。',
    origin: 'greece', rarity: 'rare',
    type: 'fire', hp: 110, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '槌の一打', ruby: 'つちのひとうち', cost: ['fire'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '鍛錬の炎', ruby: 'たんれんのほのお', cost: ['fire', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }, { type: 'discardEnergy', target: 'opponentActive', value: 1 }] },
    ],
  },
  {
    id: 'f006', name: 'シュクユウ', kind: 'creature',
    flavor: '南方をつかさどる火の神。人に火の扱いを教えたとされる。',
    origin: 'china', rarity: 'common',
    type: 'fire', hp: 80, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '南方の炎', ruby: 'なんぽうのほのお', cost: ['fire'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '火を授ける', ruby: 'ひをさずける', cost: ['fire', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }] },
    ],
  },
  {
    id: 'f007', name: 'セクメト', kind: 'creature',
    flavor: '獅子の頭を持つ戦いの女神。怒りは疫病となって国を焼いた。',
    origin: 'egypt', rarity: 'common',
    type: 'fire', hp: 90, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '獅子の爪', ruby: 'ししのつめ', cost: ['fire'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '疫病の息吹', ruby: 'やくびょうのいぶき', cost: ['fire', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }, { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' }] },
    ],
  },
  {
    id: 'f008', name: 'ギビル', kind: 'creature',
    flavor: '金属を精錬し、呪いを焼き払う火の神。裁きの場に立ち会う証人でもある。',
    origin: 'mesopotamia', rarity: 'common',
    type: 'fire', hp: 90, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '清めの火', ruby: 'きよめのひ', cost: ['fire'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '坩堝', ruby: 'るつぼ', cost: ['fire', 'fire'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
    ],
  },
  {
    id: 'f009', name: 'クトゥグア', kind: 'creature',
    flavor: '炎の精を率いる旧支配者。這い寄る混沌を焼くために、星の彼方から呼ばれた。',
    origin: 'cthulhu', rarity: 'common',
    type: 'fire', hp: 90, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '火の玉', ruby: 'ひのたま', cost: ['fire'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '聖なる炎', ruby: 'せいなるほのお', cost: ['fire', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 40 },
          { type: 'discardEnergy', target: 'opponentActive', value: 1 },
        ] },
    ],
  },
  {
    id: 'f010', name: 'ローギ', kind: 'creature',
    flavor: '野を走る火そのものである巨人。食らう速さで神々の王に勝った。',
    origin: 'norse', rarity: 'superRare',
    type: 'fire', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '野を舐める', ruby: 'のをなめる', cost: ['fire'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '隠れ処を焼く', ruby: 'かくれがをやく', cost: ['fire', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 60 },
          { type: 'switchOpponent' },
        ] },
    ],
  },  {
    // インド系統に UR が1体も居なかった（2026-09-23 から残っていた穴）。
    // ほのお属性は UR が1体しかなく、インドの姫神は f004 アグニ（コモン）だけ。
    // シヴァはプールに居なかったので、既存カードの EX 版ではなく新しい神を置く。
    id: 'f011', name: 'シヴァEX', kind: 'creature',
    flavor: '踊りによって世界を終わらせ、また始める破壊の神。額の第三の眼が開けば、何もかもを灼く。',
    origin: 'india', rarity: 'ultra',
    type: 'fire', hp: 180, ex: true, retreatCost: 3, stage: 0,
    attacks: [
      { name: '第三の眼', ruby: 'だいさんのめ', cost: ['fire', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
      // 終わらせて始める神なので、撃つ側も無傷では済まない形にした。
      // SPEC 8.2 は回復を縛る規則で、自傷は対象外
      { name: '破壊の舞', ruby: 'はかいのまい', cost: ['fire', 'fire', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 100 },
          { type: 'selfDamage', value: 10 },
        ] },
    ],
  },
  {
    /*
     * cthulhu の SR 枠。
     *
     * 系統 × レアリティで数えると、**cthulhu の SR は w009 ダゴン の1体だけ**で
     * 全系統のなかで最も薄い（UR は逆に4体で最多）。cthulhu は姫神の総数も
     * 11体で最少の組なので、ここを埋めると両方が動く。
     * 属性は、**火の SR が f010 ローギ の1体しか無かった**ので火にした。
     *
     * f009 クトゥグア の説明文に出てくる「炎の精」がこの札である。
     * ワザの形も クトゥグア の「聖なる炎」（ダメージ＋エネルギー落とし）を継いだ。
     *
     * 総合力 130 + 30.0×3 + 90×0.6 = 274.0（SR は 255〜299）。
     */
    id: 'f012', name: 'フサッグア', kind: 'creature',
    flavor: 'クトゥグアに従う炎の精の群れ。一匹に触れられた者は、仲間ごと燃え移られる。',
    origin: 'cthulhu', rarity: 'superRare',
    type: 'fire', hp: 130, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '火の群れ', ruby: 'ひのむれ', cost: ['fire', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }] },
      { name: '燃え移る', ruby: 'もえうつる', cost: ['fire', 'fire', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 75 },
          { type: 'discardEnergy', target: 'opponentActive', value: 1 },
        ] },
    ],
  },
  {
    /*
     * fire の UR は japan と india の2系統しか無く、norse の UR も2体で最少の組だった
     * （SPEC 9.43.2）。`f003 スルト`（rare）の EX 版として置く。
     * `f001 カグツチ` / `f002 カグツチEX` と同じ並べ方の先例に従った。
     *
     * 控えへの飛び火を opponentBenchRandom にしたのは、実測で**4件しか無い
     * いちばん薄い対象**だから（SPEC 9.43.5）。
     *
     * 効率 33.33 は `f011 シヴァEX`（30.00・同じ fire の UR・HP180）と並べて外れていない。
     * 総合力 180 + 33.33×3 + 100×0.6 = 340.0（UR は 300 以上）。
     */
    id: 'f013', name: 'スルトEX', kind: 'creature',
    flavor: 'ムスペルヘイムの境を守る焔の巨人。終わりの日に炎の剣を掲げて渡り、世界を灼き尽くすと告げられている。',
    origin: 'norse', rarity: 'ultra',
    type: 'fire', hp: 180, ex: true, retreatCost: 3, stage: 0,
    attacks: [
      { name: '炎の剣', ruby: 'ほのおのつるぎ', cost: ['fire', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
      { name: 'ムスペルの焔', ruby: 'ムスペルのほむら', cost: ['fire', 'fire', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 90 },
          { type: 'damage', target: 'opponentBenchRandom', value: 20 },
        ] },
    ],
  },
]

// ------------------------------------------------ 森
const FOREST: readonly CreatureCard[] = [
  {
    id: 's001', name: 'ユグドラシルEX', kind: 'creature',
    flavor: '九つの世界を貫く大樹。根は泉に届き、枝は天を覆う。',
    origin: 'norse', rarity: 'ultra',
    type: 'forest', hp: 170, ex: true, retreatCost: 3, stage: 0,
    attacks: [
      { name: '根を伸ばす', ruby: 'ねをのばす', cost: ['forest', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }, { type: 'heal', target: 'self', value: 10 }] },
      { name: '世界樹の審判', ruby: 'せかいじゅのしんぱん', cost: ['forest', 'forest', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 100 }] },
    ],
  },
  {
    id: 's002', name: 'セイオウボ', kind: 'creature',
    flavor: '崑崙に住まう女仙。三千年に一度実る桃を管理している。',
    origin: 'china', rarity: 'superRare',
    type: 'forest', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '蟠桃', ruby: 'ばんとう', cost: ['forest'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }, { type: 'heal', target: 'self', value: 20 }] },
      { name: '不老の実', ruby: 'ふろうのみ', cost: ['forest', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }] },
    ],
  },
  {
    id: 's003', name: 'シュブニグラス', kind: 'creature',
    flavor: '千匹の仔を孕む森の黒山羊。豊穣と繁殖の名のもとに増え続ける。',
    origin: 'cthulhu', rarity: 'rare',
    type: 'forest', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '仔山羊の群れ', ruby: 'こやぎのむれ', cost: ['forest'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }, { type: 'damage', target: 'opponentBenchRandom', value: 10 }] },
      { name: '黒き牝山羊', ruby: 'くろきめやぎ', cost: ['forest', 'forest', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 70 }] },
    ],
  },
  {
    id: 's004', name: 'パン', kind: 'creature',
    flavor: '山羊の脚を持つ牧神。その叫びは軍勢を恐慌に陥れた。',
    origin: 'greece', rarity: 'rare',
    type: 'forest', hp: 90, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '葦笛', ruby: 'あしぶえ', cost: ['forest'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: 'パニックの叫び', ruby: 'パニックのさけび', cost: ['forest', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }, { type: 'discardEnergy', target: 'opponentActive', value: 1 }] },
    ],
  },
  {
    id: 's005', name: 'ヴァースキ', kind: 'creature',
    flavor: '乳海を撹拌する綱にされた蛇王。締めつけられた口から毒を吐いた。',
    origin: 'india', rarity: 'common',
    type: 'forest', hp: 90, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '蜷局', ruby: 'とぐろ', cost: ['forest'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '乳海の綱', ruby: 'にゅうかいのつな', cost: ['forest', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }, { type: 'selfDamage', value: 10 }] },
    ],
  },
  {
    id: 's006', name: 'オシリス', kind: 'creature',
    flavor: '殺され、繋ぎ合わされて甦った緑の肌の王。冥界と穀物をつかさどる。',
    origin: 'egypt', rarity: 'superRare',
    type: 'forest', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '青き手', ruby: 'あおきて', cost: ['forest'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }, { type: 'heal', target: 'self', value: 10 }] },
      { name: '甦り', ruby: 'よみがえり', cost: ['forest', 'forest'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 70 }, { type: 'heal', target: 'self', value: 10 }] },
    ],
  },
  {
    id: 's007', name: 'ククノチ', kind: 'creature',
    flavor: '木々を生み出した神。山に立つ一本一本にその名が宿るという。',
    origin: 'japan', rarity: 'common',
    type: 'forest', hp: 90, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '木霊', ruby: 'こだま', cost: ['forest'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '森の息吹', ruby: 'もりのいぶき', cost: ['forest', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
    ],
  },
  {
    id: 's008', name: 'フンババ', kind: 'creature',
    flavor: '杉の森を守る番人。七つの威光をまとい、侵す者を捉えて離さない。',
    origin: 'mesopotamia', rarity: 'rare',
    type: 'forest', hp: 110, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '森の叫び', ruby: 'もりのさけび', cost: ['forest'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '杉の守り', ruby: 'すぎのまもり', cost: ['forest', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }, { type: 'heal', target: 'self', value: 10 }] },
    ],
  },
  {
    id: 's009', name: 'ダフネ', kind: 'creature',
    flavor: '追われて月桂樹に姿を変えた妖精。その葉は勝者の冠となり、枯れることがない。',
    origin: 'greece', rarity: 'rare',
    type: 'forest', hp: 110, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: 'わかばのまもり', cost: ['forest'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }, { type: 'heal', target: 'self', value: 10 }] },
      { name: 'げっけいのかんむり', cost: ['forest', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }] },
    ],
  },
  {
    id: 's010', name: '句芒EX', ruby: 'こうぼうEX', kind: 'creature',
    flavor: '東方をつかさどる木の神。鳥の体に人の面を持ち、春が来るたびに草木の芽を押し上げる。',
    origin: 'china', rarity: 'ultra',
    type: 'forest', hp: 170, ex: true, retreatCost: 2, stage: 0,
    attacks: [
      { name: '芽吹きの杖', ruby: 'めぶきのつえ', cost: ['forest', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }, { type: 'heal', target: 'self', value: 10 }] },
      { name: '東方の春', ruby: 'とうほうのはる', cost: ['forest', 'forest', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 100 }, { type: 'searchCreature' }] },
    ],
  },
  {
    /*
     * インドは UR が `f011 シヴァEX` の1体しか無く、9系統で唯一だった（2026-11-09 実測。
     * オリジナルは1枚しか無い別枠）。もりは10体で属性のなかで最も薄い。その両方を埋める。
     *
     * 総合力は 333.2 で、UR 18体の中央（332）にほぼ重なる
     * （既存は 308.0〜387.0。`tools/rarity.ts` の式で算出）。
     *
     * **ベンチ全体を回復するワザは、これが姫神で初めてになる**（2026-11-09 実測で0件）。
     * 耕さずに獣を養う女神なので、前に出ている自分ではなく**後ろを養う**形にした。
     */
    id: 's011', name: 'アランヤニEX', ruby: 'アランヤニEX', kind: 'creature',
    flavor: '姿を見た者はいない、森そのものの女神。鈴の音を追っても、見つかるのは獣たちの寝床ばかりである。',
    origin: 'india', rarity: 'ultra',
    type: 'forest', hp: 170, ex: true, retreatCost: 2, stage: 0,
    attacks: [
      { name: '森の恵み', ruby: 'もりのめぐみ', cost: ['forest', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 50 },
          { type: 'heal', target: 'ownBenchAll', value: 20 },
        ] },
      { name: '見えざる主', ruby: 'みえざるあるじ', cost: ['forest', 'forest', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 90 },
          { type: 'heal', target: 'self', value: 20 },
        ] },
    ],
  },
  {
    id: 's012', name: 'ミ＝ゴ', kind: 'creature',
    flavor: 'ユゴスから翼で虚空を渡ってくる菌類の種族。鉱を掘り、気に入った頭だけを筒に移して持ち帰る。',
    origin: 'cthulhu', rarity: 'superRare',
    type: 'forest', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '菌糸の囁き', ruby: 'きんしのささやき', cost: ['forest', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
      { name: '胞子の霧', ruby: 'ほうしのきり', cost: ['forest', 'forest', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 80 },
          { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' },
        ] },
    ],
  },
]

// ------------------------------------------------ 風
const WIND: readonly CreatureCard[] = [
  {
    id: 'k001', name: 'パズズ', kind: 'creature',
    flavor: '熱風と疫病を運ぶ魔神。一方で、他の魔を退ける護符にもなった。',
    origin: 'mesopotamia', rarity: 'common',
    type: 'wind', hp: 100, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '悪風', ruby: 'あくふう', cost: ['wind'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '疫病の風', ruby: 'えきびょうのかぜ', cost: ['wind', 'colorless'],
        effects: [{ type: 'damagePerHeads', target: 'opponentActive', count: 2, value: 40 }] },
    ],
  },
  {
    id: 'k002', name: 'シナツヒコ', kind: 'creature',
    flavor: '国生みの霧を吹き払った風の神。その息が海を渡る船を押す。',
    origin: 'japan', rarity: 'rare',
    type: 'wind', hp: 100, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '息吹', ruby: 'いぶき', cost: ['wind'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '神風', ruby: 'かみかぜ', cost: ['wind', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }, { type: 'discardEnergy', target: 'opponentActive', value: 1 }] },
    ],
  },
  {
    id: 'k003', name: 'ヴァーユ', kind: 'creature',
    flavor: '生類の息を司る風神。千頭の馬に引かせた車で天を駆ける。',
    origin: 'india', rarity: 'superRare',
    type: 'wind', hp: 110, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '疾風', ruby: 'しっぷう', cost: ['wind'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '千里の風', ruby: 'せんりのかぜ', cost: ['wind', 'wind'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 70 }, { type: 'draw', value: 1 }] },
    ],
  },
  {
    id: 'k004', name: 'アイオロス', kind: 'creature',
    flavor: '風を革袋に封じて管理する島の王。解き放てば船は行き先を失う。',
    origin: 'greece', rarity: 'common',
    type: 'wind', hp: 110, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '風の袋', ruby: 'かぜのふくろ', cost: ['wind'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '四つの風', ruby: 'よっつのかぜ', cost: ['wind', 'colorless'],
        effects: [{ type: 'damagePerHeads', target: 'opponentActive', count: 2, value: 40 }] },
    ],
  },
  {
    id: 'k005', name: 'シュウ', kind: 'creature',
    flavor: '天と地の間に立ち、両者を引き離し続ける大気の神。',
    origin: 'egypt', rarity: 'superRare',
    type: 'wind', hp: 110, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '大気を支える', ruby: 'たいきをささえる', cost: ['wind'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }, { type: 'heal', target: 'self', value: 10 }] },
      { name: '天地を分かつ', ruby: 'てんちをわかつ', cost: ['wind', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 70 }] },
    ],
  },
  {
    id: 'k006', name: 'ハスターEX', kind: 'creature',
    flavor: '名を口にすることさえ憚られる存在。黄の印を見た者は正気を失う。',
    origin: 'cthulhu', rarity: 'ultra',
    type: 'wind', hp: 170, ex: true, retreatCost: 2, stage: 0,
    attacks: [
      { name: '黄色の印', ruby: 'きいろのしるし', cost: ['wind', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }, { type: 'discardEnergy', target: 'opponentActive', value: 1 }] },
      { name: '風に乗る者', ruby: 'かぜにのるもの', cost: ['wind', 'wind', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 100 }, { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' }] },
    ],
  },
  {
    id: 'k007', name: 'ニョルズ', kind: 'creature',
    flavor: '航海と豊漁をつかさどる神。祈れば風は必ず追い風に変わる。',
    origin: 'norse', rarity: 'superRare',
    type: 'wind', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '潮風', ruby: 'しおかぜ', cost: ['wind'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '順風', ruby: 'じゅんぷう', cost: ['wind', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }, { type: 'draw', value: 1 }] },
    ],
  },
  {
    id: 'k008', name: 'フェイリェン', kind: 'creature',
    flavor: '風伯と呼ばれる風の司。鹿の体に雀の頭を持つ姿で描かれる。',
    origin: 'china', rarity: 'rare',
    type: 'wind', hp: 100, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '旋風', ruby: 'つむじかぜ', cost: ['wind'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '風伯の舞', ruby: 'ふうはくのまい', cost: ['wind', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }] },
    ],
  },
  {
    id: 'k009', name: 'アメン', kind: 'creature',
    flavor: '姿を持たぬ風として世界を満たす神。名を隠したまま、王の背を押して玉座へ導く。',
    origin: 'egypt', rarity: 'rare',
    type: 'wind', hp: 110, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '見えざる息', ruby: 'みえざるいき', cost: ['wind', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }] },
      // 最強ワザをコスト3にしてある。エジプト系統は「最強ワザがコスト3の姫神」が
      // 1体も居ないために絶技を作れなかった（SPEC 16.5.2）。その穴を開けるため
      { name: '隠れたる者', ruby: 'かくれたるもの', cost: ['wind', 'wind', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 80 }] },
    ],
  },
  {
    // エジプト系統に UR が1体も居なかった（2026-09-23 から残っていた穴）。
    // かぜ属性を選んだのは、UR が1体しかない属性のうち、エジプトの姫神が
    // 2体いるのがここだったためである（k005 シュウ / k009 アメン）。
    // ラー（l002）の説明文が「隼の頭を持つ」なので、系統の中で呼応する。
    id: 'k010', name: 'ホルスEX', kind: 'creature',
    flavor: '失われた左眼を取り戻し、父の座を継いだ隼の神。その双眼は日と月である。',
    origin: 'egypt', rarity: 'ultra',
    type: 'wind', hp: 170, ex: true, retreatCost: 2, stage: 0,
    attacks: [
      { name: '隼の眼', ruby: 'はやぶさのめ', cost: ['wind', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 45 }] },
      // opponentBenchRandom は全カードで5回しか使われていない薄い対象（2026-10-01 実測）。
      // 空から降りて一体だけを掴む形なので、ここで使うと図と噛み合う
      { name: '天空の裁き', ruby: 'てんくうのさばき', cost: ['wind', 'wind', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 90 },
          { type: 'damage', target: 'opponentBenchRandom', value: 20 },
        ] },
    ],
  },
  {
    /*
     * 日本は11体で、オリジナルを除くと最も少ない系統だった（2026-11-09 実測）。
     * かぜも10体でもりと並んで最も薄い。その両方を埋める。
     *
     * かぜは9体のうちエジプトが3体（`k005` / `k009` / `k010`）と偏っているので、
     * **系統のほうを散らす**ためにも日本を選んだ。
     *
     * 既存の `k002 シナツヒコ` と対にした（SPEC 16 の「既存カードとの関係で選ぶ」）。
     * `switchOpponent` を持つ姫神は3体しかいない薄い効果で、
     * **ひと息で吹き払う**という図と噛み合う。
     *
     * 総合力は 267.0。かぜの SR 2体（`k003` 267.5 / `k005` 257.0）とほぼ同じ高さになる。
     */
    id: 'k011', name: 'シナトベ', kind: 'creature',
    flavor: 'シナツヒコと対をなす風の女神。ひと息で、立ちこめた霧も禍も残らず吹き払う。',
    origin: 'japan', rarity: 'superRare',
    type: 'wind', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '息吹', ruby: 'いぶき', cost: ['wind'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '霧を払う', ruby: 'きりをはらう', cost: ['wind', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 60 },
          { type: 'switchOpponent' },
        ] },
    ],
  },
  {
    id: 'k012', name: 'フウジンEX', kind: 'creature',
    flavor: '雷神と並んで天を駆ける風の神。背に負うた袋の口を緩めるだけで、季節がひとつ飛ぶ。',
    origin: 'japan', rarity: 'ultra',
    type: 'wind', hp: 170, ex: true, retreatCost: 2, stage: 0,
    attacks: [
      { name: '野分', ruby: 'のわき', cost: ['wind', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }] },
      { name: '風袋を解く', ruby: 'ふうたいをとく', cost: ['wind', 'wind', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 95 },
          { type: 'damage', target: 'opponentBenchAll', value: 10 },
        ] },
    ],
  },
]

// ------------------------------------------------ 土
const EARTH: readonly CreatureCard[] = [
  {
    id: 'e001', name: 'デメテル', kind: 'creature',
    flavor: '穀物の女神。娘を奪われた嘆きが、大地から実りを消し去った。',
    origin: 'greece', rarity: 'superRare',
    type: 'earth', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '実りの杖', ruby: 'みのりのつえ', cost: ['earth'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '大地の嘆き', ruby: 'だいちのなげき', cost: ['earth', 'earth'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }, { type: 'discardEnergy', target: 'opponentActive', value: 1 }] },
    ],
  },
  {
    id: 'e002', name: 'オオゲツヒメ', kind: 'creature',
    flavor: '体から食物を生み出す女神。斬られた亡骸から五穀が芽吹いた。',
    origin: 'japan', rarity: 'common',
    type: 'earth', hp: 100, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '持て成し', ruby: 'もてなし', cost: ['earth'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }, { type: 'heal', target: 'self', value: 10 }] },
      { name: '五穀の恵み', ruby: 'ごこくのめぐみ', cost: ['earth', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
    ],
  },
  {
    id: 'e003', name: 'シェンノウ', kind: 'creature',
    flavor: '農耕と医薬を教えた神農。百草を舐めて薬と毒を見分けたという。',
    origin: 'china', rarity: 'common',
    type: 'earth', hp: 110, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '鍬の一振り', ruby: 'くわのひとふり', cost: ['earth'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '百草を嘗める', ruby: 'ひゃくそうをなめる', cost: ['earth', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }, { type: 'heal', target: 'self', value: 10 }] },
    ],
  },
  {
    id: 'e004', name: 'ゲブ', kind: 'creature',
    flavor: '横たわる大地そのものである神。笑うと地が揺れると言われた。',
    origin: 'egypt', rarity: 'rare',
    type: 'earth', hp: 110, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '大地の背中', ruby: 'だいちのせなか', cost: ['earth'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '地震', ruby: 'じしん', cost: ['earth', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }, { type: 'damage', target: 'opponentBenchAll', value: 10 }] },
    ],
  },
  {
    id: 'e005', name: 'ニンフルサグ', kind: 'creature',
    flavor: '粘土から人を形づくった大地の母。傷を癒す術も彼女のものだ。',
    origin: 'mesopotamia', rarity: 'common',
    type: 'earth', hp: 100, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '土塊', ruby: 'つちくれ', cost: ['earth'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '命を象る', ruby: 'いのちをかたどる', cost: ['earth', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }, { type: 'heal', target: 'self', value: 20 }] },
    ],
  },
  {
    id: 'e006', name: 'プリティヴィー', kind: 'creature',
    flavor: '広大な大地の女神。すべてを載せて揺るがぬ、最も古い神の一柱。',
    origin: 'india', rarity: 'common',
    type: 'earth', hp: 100, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '踏み締める', ruby: 'ふみしめる', cost: ['earth'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '大地の加護', ruby: 'だいちのかご', cost: ['earth', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }] },
    ],
  },
  {
    id: 'e007', name: 'ヨルズ', kind: 'creature',
    flavor: '雷神の母である大地の女神。荒々しい力の源はここにある。',
    origin: 'norse', rarity: 'common',
    type: 'earth', hp: 110, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '岩礫', ruby: 'いわつぶて', cost: ['earth'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '大地の力', ruby: 'だいちのちから', cost: ['earth', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
    ],
  },
  {
    id: 'e008', name: 'ツァトゥグアEX', kind: 'creature',
    flavor: '地底の洞窟に眠る蟇蛙めいた神。眠りを妨げた者は闇に呑まれる。',
    origin: 'cthulhu', rarity: 'ultra',
    type: 'earth', hp: 170, ex: true, retreatCost: 3, stage: 0,
    attacks: [
      { name: '地底の眠り', ruby: 'ちていのねむり', cost: ['earth', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }, { type: 'heal', target: 'self', value: 20 }] },
      { name: '黒き泥', ruby: 'くろきどろ', cost: ['earth', 'earth', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 90 }, { type: 'discardEnergy', target: 'opponentActive', value: 1 }] },
    ],
  },
  {
    id: 'e009', name: '女媧', ruby: 'じょか', kind: 'creature',
    flavor: '人を土からこね上げた創造の女神。崩れた天の柱を、五色の石で繕った。',
    origin: 'china', rarity: 'rare',
    type: 'earth', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '土をこねる', ruby: 'つちをこねる', cost: ['earth', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }] },
      { name: '天を繕う', ruby: 'てんをつくろう', cost: ['earth', 'earth', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 70 }, { type: 'heal', target: 'self', value: 20 }] },
    ],
  },
  {
    id: 'e010', name: '埴安姫', ruby: 'はにやすひめ', kind: 'creature',
    flavor: '伊邪那美が病の床で生した土の女神。器も竈も、その埴から形を得た。',
    origin: 'japan', rarity: 'superRare',
    type: 'earth', hp: 130, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '埴を捏ねる', ruby: 'はにをこねる', cost: ['earth'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '埴輪の列', ruby: 'はにわのれつ', cost: ['earth', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 60 },
          { type: 'searchCreature' },
        ] },
    ],
  },
  {
    id: 'e011', name: '黄帝EX', ruby: 'こうていEX', kind: 'creature',
    flavor: '中華の始祖とされる帝。涿鹿の野で蚩尤の軍と戦い、霧を破って天下を定めた。',
    origin: 'china', rarity: 'ultra',
    type: 'earth', hp: 170, ex: true, retreatCost: 3, stage: 0,
    attacks: [
      { name: '土徳の帝', ruby: 'どとくのみかど', cost: ['earth', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
      { name: '涿鹿の戦い', ruby: 'たくろくのたたかい', cost: ['earth', 'earth', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 70 },
          { type: 'damage', target: 'opponentBenchAll', value: 20 },
        ] },
    ],
  },  {
    /*
     * 2026-11-23 追加。**今夜は絶技の番だが、空いている姫神が1体しか無かった**ので、
     * 2枚目をここに回した（支援側 u033 の注記を参照）。
     *
     * 薄いところをその場で数えて選んだ。**系統は greece が12体で最少（japan と同数）で
     * UR は2体、属性は earth が11体で最少（forest / wind / thunder と同数）で UR は2体**。
     * **どちらもその軸の最小**である。しかも **greece × earth の UR は空**で、
     * 居たのは `e001 デメテル`（SR）だけだった。
     *
     * **EX にすると次の絶技の種になる**（最強ワザがコスト3）。いま種が4体とも
     * 未マージの PR に押さえられているので、**空いた種を1つ足しておく**意味もある。
     *
     * 総合力 = 170 + 35×3 + 105×0.6 = **338.0**（UR は300以上。既存は 308.0〜387.0 の中ほど）。
     * 次の絶技の帯は 効率 36.75〜45.5（コスト3なら評価値 110.25〜136.5）になる。
     */
    id: 'e012', name: 'ガイアEX', kind: 'creature',
    flavor: '混沌から最初に生まれ、すべてを腹に抱いた大地そのもの。怒れば山が動き、海が退く。',
    origin: 'greece', rarity: 'ultra',
    type: 'earth', hp: 170, ex: true, retreatCost: 3, stage: 0,
    attacks: [
      { name: '万物の母', ruby: 'ばんぶつのはは', cost: ['earth', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }] },
      { name: '地鳴り', ruby: 'じなり', cost: ['earth', 'earth', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 90 },
          { type: 'damage', target: 'opponentBenchAll', value: 10 },
        ] },
    ],
  },
]

// ------------------------------------------------ 雷
const THUNDER: readonly CreatureCard[] = [
  {
    id: 't001', name: 'スサノオ', kind: 'creature',
    flavor: '海原を追われた嵐の神。八岐大蛇を退治し、その尾から剣を得た。',
    origin: 'japan', rarity: 'superRare',
    type: 'thunder', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '荒ぶる', ruby: 'あらぶる', cost: ['thunder'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '天叢雲', ruby: 'あめのむらくも', cost: ['thunder', 'thunder'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 70 }] },
    ],
  },
  {
    id: 't002', name: 'インドラ', kind: 'creature',
    flavor: '金剛杵を振るう雷神。旱魃の蛇を討ち、堰き止められた水を解き放った。',
    origin: 'india', rarity: 'superRare',
    type: 'thunder', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: 'ヴァジュラ', cost: ['thunder'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '雷神の怒り', ruby: 'らいじんのいかり', cost: ['thunder', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }, { type: 'discardEnergy', target: 'opponentActive', value: 1 }] },
    ],
  },
  {
    id: 't003', name: 'ゼウスEX', kind: 'creature',
    flavor: '神々の王。振り下ろす雷霆に逆らえる者は、天にも地にもいない。',
    origin: 'greece', rarity: 'ultra',
    type: 'thunder', hp: 180, ex: true, retreatCost: 3, stage: 0,
    attacks: [
      { name: '落雷', ruby: 'らくらい', cost: ['thunder', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
      { name: '神威の雷', ruby: 'しんいのいかずち', cost: ['thunder', 'thunder', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 90 }, { type: 'selfDamage', value: 10 }] },
    ],
  },
  {
    id: 't004', name: 'トール', kind: 'creature',
    flavor: '赤髭の雷神。投げた槌は必ず手元に戻り、巨人の頭を砕き続ける。',
    origin: 'norse', rarity: 'rare',
    type: 'thunder', hp: 130, ex: false, retreatCost: 3, stage: 0,
    attacks: [
      { name: 'ミョルニル', cost: ['thunder', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }] },
      { name: '雷の槌', ruby: 'かみなりのつち', cost: ['thunder', 'thunder', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 70 }] },
    ],
  },
  {
    id: 't005', name: 'アダド', kind: 'creature',
    flavor: '嵐と雨をもたらす神。恵みの雨も、都を沈める洪水も同じ手による。',
    origin: 'mesopotamia', rarity: 'common',
    type: 'thunder', hp: 100, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '稲光', ruby: 'いなびかり', cost: ['thunder'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '嵐を呼ぶ', ruby: 'あらしをよぶ', cost: ['thunder', 'colorless'],
        effects: [{ type: 'damagePerHeads', target: 'opponentActive', count: 2, value: 40 }] },
    ],
  },
  {
    id: 't006', name: 'レイコウ', kind: 'creature',
    flavor: '連太鼓を背負う雷公。罰を受けるべき者を選んで雷を落とす。',
    origin: 'china', rarity: 'common',
    type: 'thunder', hp: 90, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '太鼓を打つ', ruby: 'たいこをうつ', cost: ['thunder'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '雷公の撥', ruby: 'らいこうのばち', cost: ['thunder', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }] },
    ],
  },
  {
    id: 't007', name: 'セト', kind: 'creature',
    flavor: '砂漠と嵐を統べる神。兄を殺した簒奪者でありながら、太陽の船も守る。',
    origin: 'egypt', rarity: 'rare',
    type: 'thunder', hp: 110, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '砂嵐', ruby: 'すなあらし', cost: ['thunder'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '混沌の槍', ruby: 'こんとんのやり', cost: ['thunder', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }, { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' }] },
    ],
  },
  {
    id: 't008', name: 'イタクァ', kind: 'creature',
    flavor: '極北の空を渡る巨人。連れ去られた者は、遠い空から凍って落ちてくる。',
    origin: 'cthulhu', rarity: 'rare',
    type: 'thunder', hp: 110, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '凍える風', ruby: 'こごえるかぜ', cost: ['thunder'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '風を渡る者', ruby: 'かぜをわたるもの', cost: ['thunder', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }, { type: 'discardEnergy', target: 'opponentActive', value: 1 }] },
    ],
  },
  {
    id: 't009', name: 'マルドゥク', kind: 'creature',
    flavor: '五十の名を持つ都市の主神。原初の海の竜を網に捕らえ、雷で討ち果たした。',
    origin: 'mesopotamia', rarity: 'superRare',
    type: 'thunder', hp: 130, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '天の網', ruby: 'てんのあみ', cost: ['thunder', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }, { type: 'discardEnergy', target: 'opponentActive', value: 1 }] },
      { name: '五十の名', ruby: 'ごじゅうのな', cost: ['thunder', 'thunder', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 80 }] },
    ],
  },
  {
    id: 't010', name: 'アンズーEX', kind: 'creature',
    flavor: '獅子の頭を持つ嵐の巨鳥。天命の粘土板を攫って山へ去り、空を暗く塗りつぶした。',
    origin: 'mesopotamia', rarity: 'ultra',
    type: 'thunder', hp: 170, ex: true, retreatCost: 2, stage: 0,
    attacks: [
      { name: '嵐の翼', ruby: 'あらしのつばさ', cost: ['thunder', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }] },
      { name: '天命を攫う', ruby: 'てんめいをさらう', cost: ['thunder', 'thunder', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 90 }, { type: 'switchOpponent' }] },
    ],
  },
  {
    /*
     * t004 トール（norse / R）の EX。
     *
     * 系統の選び方: UR を系統ごとに数えると cthulhu 4 に対し
     * **norse と india は1体ずつ**しかない。norse は姫神の総数も11体で
     * 最少の組（japan / cthulhu と並ぶ）なので、両方を一度に埋められる。
     * 属性は、norse の UR が forest（s001 ユグドラシルEX）だけなので雷にした。
     *
     * **絶技の種にもなる**（判断15番）。EX は最強ワザがコスト3なので、
     * 次の絶技の夜に使える姫神が1体から2体に増える。
     *
     * 総合力 170 + 35.0×3 + 105×0.6 = 338.0（UR は 300 以上）。
     */
    id: 't011', name: 'トールEX', kind: 'creature',
    flavor: '投げた槌は必ず手元へ戻る。戻るたびに巨人がひとつ減り、雷鳴だけが残る。',
    origin: 'norse', rarity: 'ultra',
    type: 'thunder', hp: 170, ex: true, retreatCost: 3, stage: 0,
    attacks: [
      { name: '雷轟', ruby: 'らいごう', cost: ['thunder', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
      { name: '巨人殺し', ruby: 'きょじんごろし', cost: ['thunder', 'thunder', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 90 },
          { type: 'damage', target: 'opponentBenchAll', value: 10 },
        ] },
    ],
  },
  {
    /*
     * 雷は9属性のなかで唯一11体しかおらず（他の有属性はすべて12体）、
     * そのうえ雷のコモンは2体で属性別の最少。greece もコモンが2体で、
     * レアリティが上に偏った系統だった。その薄いところが重なる場所に置いた。
     *
     * t003 ゼウスEX の雷霆を鍛えた工匠なので、既存カードとの繋がりもある。
     * 三兄弟の残り（ステロペス・アルゲス）は次の姫神の夜に使える。
     *
     * 総合力 110 + 22.5×3 + 45×0.6 = 204.5（コモンは 225 未満）。
     * 「鍛冶の火花」は評価値 30 + 10×1.5 = 45、効率 22.5。
     * ベンチを撃つワザは 106 体中8件しかなく、ここも薄い（SPEC 16 の対象の偏り）。
     */
    id: 't012', name: 'ブロンテス', kind: 'creature',
    flavor: '雷霆を鍛えた一つ目の工匠。槌を振り下ろすたび、炉から飛んだ火花が遠くの者まで焼いた。',
    origin: 'greece', rarity: 'common',
    type: 'thunder', hp: 110, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '槌打ち', ruby: 'つちうち', cost: ['thunder'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '鍛冶の火花', ruby: 'かじのひばな', cost: ['thunder', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 30 },
          { type: 'damage', target: 'opponentBenchAll', value: 10 },
        ] },
    ],
  },
]

// ------------------------------------------------ 水
const WATER: readonly CreatureCard[] = [
  {
    id: 'w001', name: 'ポセイドン', kind: 'creature',
    flavor: '海と地震をつかさどる神。矛で海底を突けば、大陸すら揺れる。',
    origin: 'greece', rarity: 'superRare',
    type: 'water', hp: 130, ex: false, retreatCost: 3, stage: 0,
    attacks: [
      { name: '三叉の矛', ruby: 'みつまたのほこ', cost: ['water', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }] },
      { name: '大海嘯', ruby: 'だいかいしょう', cost: ['water', 'water', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 80 }] },
    ],
  },
  {
    id: 'w002', name: 'クトゥルフEX', kind: 'creature',
    flavor: '海底の都に眠る巨大な存在。星の位置が正しくなるとき、再び目覚める。',
    origin: 'cthulhu', rarity: 'ultra',
    type: 'water', hp: 180, ex: true, retreatCost: 3, stage: 0,
    attacks: [
      { name: '触手', ruby: 'しょくしゅ', cost: ['water', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }] },
      { name: '星辰再臨', ruby: 'せいしんさいりん', cost: ['water', 'water', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 100 }, { type: 'selfDamage', value: 10 }] },
    ],
  },
  {
    id: 'w003', name: 'ヨルムンガンド', kind: 'creature',
    flavor: '世界を取り巻くほど巨大な蛇。自らの尾を咥えて海に沈んでいる。',
    origin: 'norse', rarity: 'superRare',
    type: 'water', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '毒の牙', ruby: 'どくのきば', cost: ['water'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }, { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' }] },
      { name: '世界蛇の顎', ruby: 'せかいへびのあぎと', cost: ['water', 'water'],
        effects: [{ type: 'damagePerHeads', target: 'opponentActive', count: 3, value: 40 }] },
    ],
  },
  {
    id: 'w004', name: 'ワタツミ', kind: 'creature',
    flavor: '海を治める龍神。潮の満ち引きを操る二つの珠を持つ。',
    origin: 'japan', rarity: 'rare',
    type: 'water', hp: 110, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '潮の玉', ruby: 'しおのたま', cost: ['water'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '潮の干満', ruby: 'うしおのかんまん', cost: ['water', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }, { type: 'discardEnergy', target: 'opponentActive', value: 1 }] },
    ],
  },
  {
    id: 'w005', name: 'ソベク', kind: 'creature',
    flavor: '鰐の頭を持つ河の神。恐れられると同時に、豊穣の象徴でもあった。',
    origin: 'egypt', rarity: 'common',
    type: 'water', hp: 90, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '鰐の顎', ruby: 'わにのあぎと', cost: ['water'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: 'ナイルの流れ', ruby: 'ナイルのながれ', cost: ['water', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }] },
    ],
  },
  {
    id: 'w006', name: 'アプスー', kind: 'creature',
    flavor: 'すべての水の源である原初の淡水。ここから神々が生まれた。',
    origin: 'mesopotamia', rarity: 'common',
    type: 'water', hp: 100, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '地下水', ruby: 'ちかすい', cost: ['water'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '原初の海', ruby: 'げんしょのうみ', cost: ['water', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }, { type: 'heal', target: 'self', value: 10 }] },
    ],
  },
  {
    id: 'w007', name: 'ヴァルナ', kind: 'creature',
    flavor: '水と法をつかさどる神。縄を手に、誓いを破った者を捕らえる。',
    origin: 'india', rarity: 'rare',
    type: 'water', hp: 100, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '契約の縄', ruby: 'けいやくのなわ', cost: ['water'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }, { type: 'discardEnergy', target: 'opponentActive', value: 1 }] },
      { name: '天の掟', ruby: 'てんのおきて', cost: ['water', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
    ],
  },
  {
    id: 'w008', name: 'ゴンゴン', kind: 'creature',
    flavor: '共工。争いに敗れて天を支える柱に頭をぶつけ、大洪水を起こした。',
    origin: 'china', rarity: 'rare',
    type: 'water', hp: 110, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '洪水', ruby: 'こうずい', cost: ['water'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '天柱を砕く', ruby: 'てんばしらをくだく', cost: ['water', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }, { type: 'damage', target: 'opponentBenchAll', value: 10 }] },
    ],
  },
  {
    id: 'w009', name: 'ダゴン', kind: 'creature',
    flavor: '深きものたちの父。海に沈んだ都から浮かび上がり、岸の民を水底へ迎え入れる。',
    origin: 'cthulhu', rarity: 'superRare',
    type: 'water', hp: 130, ex: false, retreatCost: 3, stage: 0,
    attacks: [
      { name: '深きものの手', ruby: 'ふかきもののて', cost: ['water'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '父なるダゴン', ruby: 'ちちなるダゴン', cost: ['water', 'water'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }, { type: 'damage', target: 'opponentBenchRandom', value: 20 }] },
    ],
  },
  /*
   * インドで初めて**最強ワザがコスト3**の姫神。SPEC 16.5.2 のとおり、絶技を付けられる
   * のは対応姫神の最強ワザがコスト3のときにほぼ限られる。インドだけが該当0体で、
   * 8夜にわたり「絶技を作れない系統」として報告され続けていた。これで解消する。
   */
  {
    id: 'w010', name: 'ヴィシュヌ', kind: 'creature',
    flavor: '大蛇の上で眠りながら世界を保つ神。目覚めるたび姿を変えて地上に降り、崩れかけた秩序を戻す。',
    origin: 'india', rarity: 'superRare',
    type: 'water', hp: 130, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '円盤を放つ', ruby: 'えんばんをはなつ', cost: ['water', 'water'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
      { name: '十の顕現', ruby: 'とおのけんげん', cost: ['water', 'water', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 90 }] },
    ],
  },
  {
    id: 'w011', name: 'ティアマトEX', kind: 'creature',
    flavor: '原初の塩の海そのものである竜。神々の母でありながら、十一の魔獣を生んで神々に牙を剥いた。',
    origin: 'mesopotamia', rarity: 'ultra',
    type: 'water', hp: 180, ex: true, retreatCost: 3, stage: 0,
    attacks: [
      { name: '塩の水', ruby: 'しおのみず', cost: ['water', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
      { name: '十一の魔獣', ruby: 'じゅういちのまじゅう', cost: ['water', 'water', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 80 },
          { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' },
        ] },
    ],
  },
  {
    /*
     * w001 ポセイドン（greece / SR）の EX。
     *
     * 今夜の2枚目。**絶技の番だが、対応できる姫神が d011 の1体しか残っていなかった**
     * ので、1枚は絶技（u028）、もう1枚はここで姫神にした。
     * UR を足すと絶技の候補も増えるので、次の絶技の夜の種にもなる。
     *
     * 系統の選び方: UR を系統ごとに数えると cthulhu 4 に対し
     * **greece / india / norse は1体ずつ**しかない。greece は姫神の総数も
     * 11体で最少の組である（japan / norse / cthulhu と並ぶ）。
     * 属性は、既に居る w001 と同じ水にして EX の対にした。
     *
     * 最強ワザはコスト3にしてある（EX の決まり）。
     */
    id: 'w012', name: 'ポセイドンEX', kind: 'creature',
    flavor: '三叉の矛で海底を突き、大陸ごと揺らす。怒らせた船乗りは二度と陸を見ない。',
    origin: 'greece', rarity: 'ultra',
    type: 'water', hp: 170, ex: true, retreatCost: 3, stage: 0,
    attacks: [
      { name: '潮を呼ぶ', ruby: 'しおをよぶ', cost: ['water', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }] },
      { name: '地揺るがし', ruby: 'じゆるがし', cost: ['water', 'water', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 100 },
          { type: 'switchOpponent' },
        ] },
    ],
  },
]

// ------------------------------------------------ 光
const LIGHT: readonly CreatureCard[] = [
  {
    id: 'l001', name: 'アマテラスEX', kind: 'creature',
    flavor: '高天原を統べる太陽の女神。岩戸に隠れると、世界から光が消えた。',
    origin: 'japan', rarity: 'ultra',
    type: 'light', hp: 170, ex: true, retreatCost: 2, stage: 0,
    attacks: [
      { name: '日の光', ruby: 'ひのひかり', cost: ['light', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }, { type: 'heal', target: 'self', value: 10 }] },
      { name: '天岩戸開き', ruby: 'あまのいわとびらき', cost: ['light', 'light', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 90 }, { type: 'draw', value: 1 }] },
    ],
  },
  {
    id: 'l002', name: 'ラー', kind: 'creature',
    flavor: '昼は天空を舟で渡り、夜は冥界を巡る太陽そのもの。隼の頭を持つ。',
    origin: 'egypt', rarity: 'superRare',
    type: 'light', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '太陽の翼', ruby: 'たいようのつばさ', cost: ['light'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '日輪の光輝', ruby: 'にちりんのこうき', cost: ['light', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }, { type: 'damage', target: 'opponentBenchAll', value: 10 }] },
    ],
  },
  {
    id: 'l003', name: 'アポロン', kind: 'creature',
    flavor: '光と予言と医術の神。放つ矢は病をもたらし、また病を癒す。',
    origin: 'greece', rarity: 'superRare',
    type: 'light', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '銀の弓', ruby: 'ぎんのゆみ', cost: ['light'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '神託の矢', ruby: 'しんたくのや', cost: ['light', 'light'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 70 }] },
    ],
  },
  {
    id: 'l004', name: 'バルドル', kind: 'creature',
    flavor: '万物に愛された光の神。ただ一つ誓いを立てなかった宿り木に倒れた。',
    origin: 'norse', rarity: 'common',
    type: 'light', hp: 110, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '穢れなき光', ruby: 'けがれなきひかり', cost: ['light'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }, { type: 'heal', target: 'self', value: 10 }] },
      { name: '愛されし者', ruby: 'あいされしもの', cost: ['light', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
    ],
  },
  {
    id: 'l005', name: 'スーリヤ', kind: 'creature',
    flavor: '七頭の馬に車を引かせて天を巡る太陽神。その輝きは削られてなお強い。',
    origin: 'india', rarity: 'rare',
    type: 'light', hp: 110, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '七頭の馬', ruby: 'ななとうのうま', cost: ['light'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '天空の車輪', ruby: 'てんくうのしゃりん', cost: ['light', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }, { type: 'draw', value: 1 }] },
    ],
  },
  {
    id: 'l006', name: 'シャマシュ', kind: 'creature',
    flavor: '太陽と正義の神。すべてを照らし、隠された罪を残らず暴く。',
    origin: 'mesopotamia', rarity: 'rare',
    type: 'light', hp: 100, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '裁きの光', ruby: 'さばきのひかり', cost: ['light'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }, { type: 'discardEnergy', target: 'opponentActive', value: 1 }] },
      { name: '法を授ける', ruby: 'ほうりつをさずける', cost: ['light', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
    ],
  },
  {
    id: 'l007', name: 'シーホー', kind: 'creature',
    flavor: '羲和。十個の太陽を産み、毎朝ひとつずつ湯谷から送り出した母神。',
    origin: 'china', rarity: 'common',
    type: 'light', hp: 100, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '日の車', ruby: 'ひのくるま', cost: ['light'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '十の太陽', ruby: 'じゅうのたいよう', cost: ['light', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }] },
    ],
  },
  {
    id: 'l008', name: 'ノーデンス', kind: 'creature',
    flavor: '深淵の大神。混沌に与せず、時に人の側へわずかな加護を寄こす。',
    origin: 'cthulhu', rarity: 'common',
    type: 'light', hp: 100, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '深淵の光', ruby: 'しんえんのひかり', cost: ['light'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '大いなる淵の主', ruby: 'おおいなるふちのぬし', cost: ['light', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }, { type: 'heal', target: 'self', value: 10 }] },
    ],
  },
  {
    id: 'l009', name: 'ダイワスカーレット', kind: 'creature',
    flavor: '誰より速く駆けることだけを目指す光の化身。夏をプールで満喫中。',
    origin: 'original', rarity: 'ultra',
    type: 'light', hp: 180, ex: true, retreatCost: 2, stage: 0,
    attacks: [
      { name: '夢の扉を開く者', ruby: 'ゆめのとびらをひらくもの', cost: ['light', 'light'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 60 },
          // 「行動不能にする」に相当する状態異常が無いので、エネルギーを奪って
          // 次のターンにワザを撃てなくする形に置き換えている
          { type: 'discardEnergy', target: 'opponentActive', value: 2 },
        ] },
      { name: 'パーフェクト・レッドエース', cost: ['light', 'light', 'light'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 120 }] },
    ],
  },

  // ------------------------------------- 2026-10-23 追加（姫神の番）
  /*
   * **光がいちばん薄かった。** 今夜その場で数えた結果:
   *   属性  light 9 / forest・wind・thunder 10 / 残り 11（original を含む）
   *   系統×レアリティ  SR が1体しかないのは china / mesopotamia / cthulhu の3系統
   * 光の SR を china と mesopotamia に置くと、**属性と系統×レアリティの両方が同時に埋まる**。
   * 光は 9 → 11 になり最多と並び、china と mesopotamia の SR は 1 → 2 になる。
   * （系統の最少は original の1体だが、SPEC 8.1 の取り決めに触れるので触らない）
   */
  {
    id: 'l010', name: 'アヤ', kind: 'creature',
    flavor: '暁をつかさどる女神。太陽の神の花嫁で、夜のあいだに傷ついた者へ、新しい一日ぶんの力を渡す。',
    origin: 'mesopotamia', rarity: 'superRare',
    type: 'light', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '暁の衣', ruby: 'あかつきのころも', cost: ['light'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      /*
       * **`gainEnergy` を姫神のワザで使うのは初めて。** 今夜の実測では、
       * 姫神のワザ232回が使っている効果タイプは12種中9種で、
       * `coinFlip` / `gainEnergy` / `attachEnergy` の3つが一度も出ていなかった。
       * 「新しい一日ぶんの力を渡す」がそのままエネルギーの前借りになる。
       *
       * 既にある l006 シャマシュ（mesopotamia / light / R）の花嫁なので、
       * 同じ系統・同じ属性の上位として据わる。
       *
       * 評価値 50 + 30 = 80 / コスト2 → 効率40。
       * 総合力 = 120 + 40×3 + 80×0.6 = 288.0（SR の帯は 255〜300）
       */
      { name: '明けの約束', ruby: 'あけのやくそく', cost: ['light', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 50 },
          { type: 'gainEnergy' },
        ] },
    ],
  },
  {
    id: 'l011', name: '燭陰', ruby: 'しょくいん', kind: 'creature',
    flavor: '鍾山に住まう人面の龍。目を開ければ昼になり、閉じれば夜になる。',
    origin: 'china', rarity: 'superRare',
    type: 'light', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '燭の息', ruby: 'しょくのいき', cost: ['light'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      /*
       * **`coinFlip` を姫神のワザで使うのも初めて**（上と同じ理由）。
       * 目を開けるか閉じるかで昼と夜が決まる札なので、めくって決まる形がそのまま合う。
       *
       * **投げるのは1回にしてある。** `expectedDamage` は `coinFlip` を回数と下限を
       * 見ずに `then` の半分として数えるので、2回・1回以上にすると実際は 3/4 で
       * 当たるのに 1/2 として採点され、総合力が実態より低く出る（2026-10-21 に
       * 絶技 u027 で踏んだのと同じ）。採点と実態をそろえた。
       *
       * 評価値 50 + 50/2 = 75 / コスト2 → 効率37.5。
       * 総合力 = 120 + 37.5×3 + 75×0.6 = 277.5（l002 ラー と同じ）
       */
      { name: '開けば昼', ruby: 'ひらけばひる', cost: ['light', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 50 },
          { type: 'coinFlip', count: 1, min: 1, then: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
        ] },
    ],
  },
  {
    /*
     * 2026-11-17 実測。姫神101体を数えたところ、**系統×レアリティで最も薄いのは
     * norse の R で2体**（f003 スルト / t004 トール。他の系統は3〜5体）。
     * 属性の R も **light が2体**で最少だった。**その両方を埋める。**
     * norse の light は `l004 バルドル`（C）の1体しか無く、そこも薄い。
     *
     * **`a023 ギャラルホルン`（norse/SR の道標）の持ち主**がプールに居なかった。
     * 角笛を吹く者を置くと、札どうしが噛み合う（2026-09-23 の d008/e011 と同じ考え方）。
     *
     * 百里の先を見る神なので、2つ目のワザに `searchCreature` を載せた。
     * 総合力 110 + 30.00×3 + 58×0.6 = 234.8（R は 225〜255）。
     */
    id: 'l012', name: 'ヘイムダル', kind: 'creature',
    flavor: '九人の母から生まれた白き神。百里の先を見、草の伸びる音を聞くので、橋を渡る者は誰ひとり見逃されない。',
    origin: 'norse', rarity: 'rare',
    type: 'light', hp: 110, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '遠見', ruby: 'とおみ', cost: ['light'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '角笛を吹く', ruby: 'つのぶえをふく', cost: ['light', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 50 },
          { type: 'searchCreature' },
        ] },
    ],
  },
  {
    /*
     * light の UR は実測で **japan の `l001` だけ**だった（`l009` は original 枠）。
     * 系統側も egypt の UR は2体で最少の組。**属性と系統の薄いところが重なる**ので
     * ここに置いた（SPEC 9.43.2）。
     *
     * `l002 ラー` と同じ egypt の太陽だが別の神。ラーが舟で天を渡るのに対し、
     * アテンは**円盤から手の形の光線を伸ばす**図像で知られる。ワザ名はそこから。
     *
     * 強さは `l001 アマテラスEX` と**同じ効率 31.67** に合わせた（力の底上げをしない）。
     * 控えに届く形にしたのは、ワザの対象が opponentActive 243 に対し
     * opponentBenchAll 9 と偏っているため（SPEC 9.43.5）。
     *
     * 総合力 170 + 31.67×3 + 95×0.6 = 322.0（UR は 300 以上）。
     */
    id: 'l013', name: 'アテン', kind: 'creature',
    flavor: '唯一の神とされた日輪そのもの。円盤から伸びた光線の先はすべて手の形をしていて、生きとし生けるものに触れる。',
    origin: 'egypt', rarity: 'ultra',
    type: 'light', hp: 170, ex: true, retreatCost: 2, stage: 0,
    attacks: [
      { name: '日輪の見守り', ruby: 'にちりんのみまもり', cost: ['light', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
      { name: '光の手', ruby: 'ひかりのて', cost: ['light', 'light', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 80 },
          { type: 'damage', target: 'opponentBenchAll', value: 10 },
        ] },
    ],
  },
]

// ------------------------------------------------ 闇
const DARK: readonly CreatureCard[] = [
  {
    id: 'd001', name: 'ニャルラトホテプEX', kind: 'creature',
    flavor: '千の貌を持つ這い寄る混沌。神々の使者であり、人の理性を弄ぶ者。',
    origin: 'cthulhu', rarity: 'ultra',
    type: 'dark', hp: 180, ex: true, retreatCost: 2, stage: 0,
    attacks: [
      { name: '千の姿', ruby: 'せんのすがた', cost: ['dark', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }, { type: 'draw', value: 1 }] },
      { name: '這い寄る混沌', ruby: 'はいよるこんとん', cost: ['dark', 'dark', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 80 }, { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' }] },
    ],
  },
  {
    id: 'd002', name: 'ヘル', kind: 'creature',
    flavor: '半身が死者の姿をした冥界の女王。病や老いで死んだ者を迎え入れる。',
    origin: 'norse', rarity: 'superRare',
    type: 'dark', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '半身の手', ruby: 'はんしんのて', cost: ['dark'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '死の国へ', ruby: 'しのくにへ', cost: ['dark', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }, { type: 'discardEnergy', target: 'opponentActive', value: 1 }] },
    ],
  },
  {
    id: 'd003', name: 'イザナミ', kind: 'creature',
    flavor: '国を生んだのち黄泉に堕ちた女神。日に千人を奪うと夫に告げた。',
    origin: 'japan', rarity: 'rare',
    type: 'dark', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '黄泉醜女', ruby: 'よもつしこめ', cost: ['dark'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '千人を殺す', ruby: 'せんにんをころす', cost: ['dark', 'dark'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }] },
    ],
  },
  {
    id: 'd004', name: 'ハデス', kind: 'creature',
    flavor: '冥界を統べる王。姿を消す兜をかぶり、死者と地下の富を管理する。',
    origin: 'greece', rarity: 'rare',
    type: 'dark', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '隠れ兜', ruby: 'かくれかぶと', cost: ['dark'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '冥界の富', ruby: 'めいかいのとみ', cost: ['dark', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }, { type: 'heal', target: 'self', value: 10 }] },
    ],
  },
  {
    id: 'd005', name: 'ネルガル', kind: 'creature',
    flavor: '疫病と戦をもたらす神。冥界を妃エレシュキガルとともに治める。',
    origin: 'mesopotamia', rarity: 'rare',
    type: 'dark', hp: 110, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '疫病', ruby: 'えきびょう', cost: ['dark'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }, { type: 'applyStatus', target: 'opponentActive', status: 'poisoned' }] },
      { name: '冥界の炎', ruby: 'めいかいのほのお', cost: ['dark', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }] },
    ],
  },
  {
    id: 'd006', name: 'カーリー', kind: 'creature',
    flavor: '黒き時を意味する殺戮の女神。舞い始めれば世界すら踏み砕く。',
    origin: 'india', rarity: 'rare',
    type: 'dark', hp: 110, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '血の滴り', ruby: 'けつえきのしたたり', cost: ['dark'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '破壊の舞踏', ruby: 'はかいのぶとう', cost: ['dark', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }, { type: 'selfDamage', value: 10 }] },
    ],
  },
  {
    id: 'd007', name: 'アヌビス', kind: 'creature',
    flavor: '山犬の頭を持つ冥界の案内人。死者の心臓を羽根と天秤にかける。',
    origin: 'egypt', rarity: 'common',
    type: 'dark', hp: 100, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '闇の導き', ruby: 'やみのみちびき', cost: ['dark'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '審判の秤', ruby: 'しんぱんのはかり', cost: ['dark', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }, { type: 'discardEnergy', target: 'opponentActive', value: 1 }] },
    ],
  },
  {
    id: 'd008', name: 'チーヨウ', kind: 'creature',
    flavor: '蚩尤。銅の頭に鉄の額を持つ戦の神。濃霧を起こして黄帝を惑わせた。',
    origin: 'china', rarity: 'common',
    type: 'dark', hp: 110, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '銅の額', ruby: 'どうのひたい', cost: ['dark'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '霧を起こす', ruby: 'きりをおこす', cost: ['dark', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
    ],
  },
  {
    id: 'd009', name: 'ラーフ', kind: 'creature',
    flavor: '不死の甘露を盗み、首だけになった魔神。日と月を呑み込んでは、切り口から逃がす。',
    origin: 'india', rarity: 'common',
    type: 'dark', hp: 100, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: 'あぎとをひらく', cost: ['dark'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: 'にっしょく', cost: ['dark', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }, { type: 'discardEnergy', target: 'opponentActive', value: 1 }] },
    ],
  },
  /*
   * 闇は**最強ワザがコスト3の姫神が d001 ニャルラトホテプEX の1体しかいなかった**。
   * 9属性でいちばん薄い。非EXで1体足して、闇にも絶技を作れる余地を持たせる。
   * エジプトも該当が k009 アメン だけだったので、あわせて埋まる。
   */
  {
    id: 'd010', name: 'アペプ', kind: 'creature',
    flavor: '日輪を呑もうと毎夜あらわれる混沌の大蛇。斬られても翌日にはまた地平に戻ってくる。',
    origin: 'egypt', rarity: 'superRare',
    type: 'dark', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '巻きつく', ruby: 'まきつく', cost: ['dark', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }] },
      { name: '日輪を呑む', ruby: 'にちりんをのむ', cost: ['dark', 'dark', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 80 },
          { type: 'discardEnergy', target: 'opponentActive', value: 1 },
        ] },
    ],
  },
  /*
   * --------------------------------- 2026-10-13 追加（夜間ジョブ A の夜）
   *
   * **姫神の UR が1体も居ない系統は egypt と india の2つだけだった**
   * （2026-10-13 実測。どちらも11体いて UR が0）。ここで egypt を埋める。
   *
   * 属性は やみ。UR の属性別は ひかり2 / つち2 / みず2 に対し
   * やみ・ほのお・もり・いかずち・かぜ は1ずつで、薄いほうに置いた。
   * 系統の相方は d010 アペプ（同じ egypt のやみ）で、冥界つながりになる。
   *
   * **EX を1体足すと、次の絶技の候補も1体増える。** 今夜の実測では
   * 絶技を付けられる姫神（無属性を除き、最強ワザがコスト3で未割当）が
   * **s003 の1体しか残っていなかった。** このカードで2体目を作る。
   */
  {
    id: 'd011', name: 'アヌビスEX', kind: 'creature',
    flavor: '冥界の秤を司る山犬の神。心臓を羽根と釣り合わせ、傾いたぶんだけ喰らう。',
    origin: 'egypt', rarity: 'ultra',
    type: 'dark', hp: 160, ex: true, retreatCost: 2, stage: 0,
    attacks: [
      { name: '秤にかける', ruby: 'はかりにかける', cost: ['dark', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }] },
      { name: '冥界の審判', ruby: 'めいかいのしんぱん', cost: ['dark', 'dark', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 100 },
          { type: 'discardEnergy', target: 'opponentActive', value: 1 },
        ] },
    ],
  },
  {
    /*
     * もう1体は **EX（UR）**。理由は2つある。
     *
     * 1. **絶技の種を増やすため。** 2026-11-15 に数えたとき、絶技を付けられる姫神は
     *    `t011` と `w012` の2体しか残っておらず、**その2体は PR #95 が押さえている**
     *    （`u029` / `u030`）。EX は全員が最強ワザ コスト3 なので、1体足せば
     *    **次の絶技の夜が PR #95 の決着を待たずに済む**
     * 2. 薄いところ: UR はレアリティの中で最少（19体。C33 / R26 / SR23）、
     *    mesopotamia の dark は `d005 ネルガル`（R）の1体だけ、dark の UR も2体だった
     *
     * **`a016 イシュタルの門`（mesopotamia の道標）の主**がプールに居なかった。
     * 七つの門をくぐるたびに身につけたものを奪われる話なので、
     * 2つ目のワザは**自分も削れる**形にした（`selfDamage` は姫神のワザでは薄い）。
     *
     * 総合力 170 + 30.00×3 + 90×0.6 = 314.0（UR は 300以上。既存は 308.0〜387.0）。
     * 最強ワザは「冥界下り」（評価値90・コスト3）なので、
     * **次の絶技の帯は効率 31.5〜39.0（評価値 94.5〜117）**になる。
     */
    id: 'd012', name: 'イシュタルEX', kind: 'creature',
    flavor: '七つの門をくぐるたび、身につけたものをひとつずつ奪われた女神。最後の門を抜けたとき、冥界そのものが揺れた。',
    origin: 'mesopotamia', rarity: 'ultra',
    type: 'dark', hp: 170, ex: true, retreatCost: 2, stage: 0,
    attacks: [
      { name: '金星の眼', ruby: 'きんせいのめ', cost: ['dark', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }] },
      { name: '冥界下り', ruby: 'めいかいくだり', cost: ['dark', 'dark', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 110 },
          { type: 'selfDamage', value: 20 },
        ] },
    ],
  },
  {
    /*
     * china は SR が2体しかなく（mesopotamia と並んで全系統で最少）、闇も SR が2体で
     * 属性のなかで最少。さらに china の闇は d008 チーヨウ1体だけだった。
     * その3つが重なる場所に置いた。
     *
     * 首を落とした相手の黄帝は e011 黄帝EX、同じく黄帝に敗れたのが d008 チーヨウなので、
     * 既存の2枚と三角になる。
     *
     * `switchOpponent` は 106 体中4体しか持たない薄い効果で（f010 / k011 / t010 / w012）、
     * **闇と china では初めて**になる。コスト3で持つ SR も初めて。
     *
     * 総合力 120 + 30.0×3 + 90×0.6 = 264.0（SR は 255 以上 300 未満）。
     * 「乱れ斬り」は評価値 80 + 10 = 90、効率 30.0。
     */
    id: 'd013', name: '刑天', ruby: 'けいてん', kind: 'creature',
    flavor: '黄帝に首を落とされてなお、斧と盾を手放さなかった。乳を目とし、臍を口として、今も舞い続けている。',
    origin: 'china', rarity: 'superRare',
    type: 'dark', hp: 120, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '干戚を執る', ruby: 'かんせきをとる', cost: ['dark'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '乱れ斬り', ruby: 'みだれぎり', cost: ['dark', 'dark', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 80 },
          { type: 'switchOpponent' },
        ] },
    ],
  },
]

// ------------------------------------------------ 無
const COLORLESS: readonly CreatureCard[] = [
  {
    id: 'n001', name: 'ガルダ', kind: 'creature',
    flavor: 'インドの霊鳥。蛇族ナーガを喰らう天の乗り物で、その翼は太陽を覆うという。',
    origin: 'india', rarity: 'common',
    type: 'colorless', hp: 80, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '蛇取りの爪', ruby: 'へびとりのつめ', cost: ['colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
    ],
  },
  {
    id: 'n002', name: 'ペガソス', kind: 'creature',
    flavor: 'メドゥーサの血から生まれた翼馬。蹄で大地を打つと泉が湧いたと伝わる。',
    origin: 'greece', rarity: 'common',
    type: 'colorless', hp: 60, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '蹄打ち', ruby: 'ひづめうち', cost: ['colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 10 }] },
      { name: '天翔け', ruby: 'てんがけ', cost: ['colorless', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }, { type: 'selfDamage', value: 10 }] },
    ],
  },
  {
    id: 'n003', name: 'タオテツ', kind: 'creature',
    flavor: '何でも食らう伝説の悪獣。青銅器に刻まれ、貪欲そのものを表す。',
    origin: 'china', rarity: 'common',
    type: 'colorless', hp: 120, ex: false, retreatCost: 3, stage: 0,
    attacks: [
      { name: '食らいつく', ruby: 'くらいつく', cost: ['colorless', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 30 }] },
      { name: '貪り食い', ruby: 'むさぼりぐい', cost: ['colorless', 'colorless', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 70 }] },
    ],
  },
  {
    id: 'n004', name: 'フェンリル', kind: 'creature',
    flavor: '神々に鎖で縛られた巨狼。終末の日に縛めを解き、天の光を呑む。',
    origin: 'norse', rarity: 'common',
    type: 'colorless', hp: 110, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '噛みつく', ruby: 'かみつく', cost: ['colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '戒めを破る', ruby: 'いましめをやぶる', cost: ['colorless', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 60 }, { type: 'selfDamage', value: 10 }] },
    ],
  },
  {
    id: 'n005', name: 'スフィンクス', kind: 'creature',
    flavor: '獅子の体に人の顔を持つ守護獣。問いに答えられぬ者を通さない。',
    origin: 'egypt', rarity: 'common',
    type: 'colorless', hp: 90, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '謎かけ', ruby: 'なぞかけ', cost: ['colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 10 }, { type: 'draw', value: 1 }] },
      { name: '答えぬ者へ', ruby: 'こたえぬものへ', cost: ['colorless', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }] },
    ],
  },
  {
    id: 'n006', name: 'ヤタガラス', kind: 'creature',
    flavor: '三本足の大烏。道を見失った者の前に現れ、進むべき方角を示す。',
    origin: 'japan', rarity: 'common',
    type: 'colorless', hp: 80, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '道標', ruby: 'みちしるべ', cost: ['colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 10 }, { type: 'draw', value: 1 }] },
      { name: '三足の翼', ruby: 'みつあしのつばさ', cost: ['colorless', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }] },
    ],
  },
  {
    id: 'n007', name: 'ラマッス', kind: 'creature',
    flavor: '人面有翼の牡牛。宮殿の門に据えられ、邪なものの侵入を拒む。',
    origin: 'mesopotamia', rarity: 'common',
    type: 'colorless', hp: 100, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '門番の翼', ruby: 'もんばんのつばさ', cost: ['colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '王宮の守り', ruby: 'おうきゅうのまもり', cost: ['colorless', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 40 }, { type: 'heal', target: 'self', value: 10 }] },
    ],
  },
  {
    id: 'n008', name: 'ショゴス', kind: 'creature',
    flavor: '無定形の原形質。創造主に反旗を翻し、いまも真似た声で鳴き続ける。',
    origin: 'cthulhu', rarity: 'common',
    type: 'colorless', hp: 110, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '原形質', ruby: 'げんけいしつ', cost: ['colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: 'テケリ・リ', cost: ['colorless', 'colorless'],
        effects: [{ type: 'damagePerHeads', target: 'opponentActive', count: 2, value: 40 }] },
    ],
  },
  {
    id: 'n009', name: 'スレイプニル', kind: 'creature',
    flavor: '八本の足で九つの世界を駆ける馬。地も空も海も、等しく地面として踏む。',
    origin: 'norse', rarity: 'common',
    type: 'colorless', hp: 100, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '駆ける', ruby: 'かける', cost: ['colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      { name: '八足の疾走', ruby: 'はっそくのしっそう', cost: ['colorless', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 50 }] },
    ],
  },

  /*
   * --------------------------------- 2026-10-07 追加（夜間ジョブ A の夜）
   *
   * **無属性にコモンより上が1体もいなかった**（実測 C:9 / R:0 / SR:0 / UR:0）。
   * SPEC 8.3 の「無色は1段下げる」により、無属性で R を出すには総合力 255〜299
   * （＝他属性なら SR の帯）が要る。既存9体の最高は n003 タオテツ の 232.0 で、
   * 帯に届いていなかった。
   *
   * 系統は実測でいちばん薄い2つ（greece 10体 / cthulhu 10体）に当てた。
   * 無属性には絶技を付けない（SPEC 16.5.3）。
   */
  {
    id: 'n010', name: 'ケルベロス', kind: 'creature',
    flavor: '冥府の門を守る三頭の番犬。入る者は通し、出る者は決して通さない。',
    origin: 'greece', rarity: 'rare',
    type: 'colorless', hp: 130, ex: false, retreatCost: 2, stage: 0,
    attacks: [
      { name: '三つの顎', ruby: 'みつのあぎと', cost: ['colorless', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 35 }] },
      { name: '冥府の門', ruby: 'めいふのもん', cost: ['colorless', 'colorless', 'colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 80 }] },
    ],
  },
  {
    id: 'n011', name: 'ナイトゴーント', kind: 'creature',
    flavor: '顔の無い痩せた飛行獣。声を立てずに掴み上げ、夢の淵へ運び去る。',
    origin: 'cthulhu', rarity: 'rare',
    type: 'colorless', hp: 130, ex: false, retreatCost: 1, stage: 0,
    attacks: [
      { name: '掴み上げる', ruby: 'つかみあげる', cost: ['colorless'],
        effects: [{ type: 'damage', target: 'opponentActive', value: 20 }] },
      // 控えへの流れ弾は実測で薄い対象（2026-10-03 の道標で opponentBenchRandom は2件のみ）
      { name: '夢の淵へ', ruby: 'ゆめのふちへ', cost: ['colorless', 'colorless', 'colorless'],
        effects: [
          { type: 'damage', target: 'opponentActive', value: 75 },
          { type: 'damage', target: 'opponentBenchRandom', value: 20 },
        ] },
    ],
  },
]

/** キャラ */
export const CREATURES: readonly CreatureCard[] = [
  ...FIRE, ...FOREST, ...WIND, ...EARTH, ...THUNDER, ...WATER, ...LIGHT, ...DARK, ...COLORLESS,
]

export const CARDS: readonly CardDef[] = [...CREATURES, ...ITEMS, ...ACTIONS, ...ULTIMATES]

export const CARD_INDEX: CardIndex = new Map(CARDS.map((c) => [c.id, c]))

export function findCard(id: CardId): CardDef | undefined {
  return CARD_INDEX.get(id)
}

/** 存在しない cardId は状態の破損を意味するため、呼び出し側で潰す */
export function requireCard(id: CardId): CardDef {
  const card = CARD_INDEX.get(id)
  if (card === undefined) throw new Error(`unknown card: ${id}`)
  return card
}

/**
 * 場に出ている個体のカードを引く。個体はクリーチャーからしか作られないので、
 * ここで種別を絞っておけば呼び出し側が毎回 kind を確かめずに済む。
 * 種別が違えば状態の破損なので、そのまま落とす。
 */
export function requireCreature(id: CardId): CreatureCard {
  const card = requireCard(id)
  if (card.kind !== 'creature') throw new Error(`not a creature: ${id}`)
  return card
}

export const ITEM_IDS = ITEMS.map((c) => c.id)
export const ACTION_IDS = ACTIONS.map((c) => c.id)
export const ULTIMATE_IDS = ULTIMATES.map((c) => c.id)

export const FIRE_IDS = FIRE.map((c) => c.id)
export const FOREST_IDS = FOREST.map((c) => c.id)
export const WIND_IDS = WIND.map((c) => c.id)
export const EARTH_IDS = EARTH.map((c) => c.id)
export const THUNDER_IDS = THUNDER.map((c) => c.id)
export const WATER_IDS = WATER.map((c) => c.id)
export const LIGHT_IDS = LIGHT.map((c) => c.id)
export const DARK_IDS = DARK.map((c) => c.id)
export const COLORLESS_IDS = COLORLESS.map((c) => c.id)
