/* =========================================================
   문법 레슨 21–25: 방 꾸미기 · 위치 · 재질 · 명령문 · 완료형 복습
   교재 Deel 5 "Waar moet ik de lamp zetten?" (p.126–144) + 수업 노트 (2026-12-07)
   형식은 docs/lesson-schema.md, deel4-grammar.js와 같음. mc의 a는 정답 번호 (화면에서는 보기를 섞어요)
   ========================================================= */
window.GRAMMAR_D5 = [

  /* ------------------------------------------------------- 21 */
  {
    id: 21, deel: 5,
    ko: "staan · liggen · hangen · zitten: 어떻게 '있어요'?",
    nl: "Positieverba + er in beschrijvingen",
    emoji: "bed",
    easy: "네덜란드어는 '있다'를 <b>물건이 있는 모양</b>에 따라 4가지로 말해요: 서 있으면 <b>staan</b>, 눕혀 있으면 <b>liggen</b>, 걸려 있으면 <b>hangen</b>, 앉아 있거나 안에 들어 있으면 <b>zitten</b>.",
    why: "방을 설명할 때 '소파 옆에 조명이 있어요'를 <span class='nl'>Er is een lamp</span>보다 <span class='nl'>Er staat een lamp naast de zetel</span>라고 말하는 게 훨씬 자연스러워요. 집 소개, 이사, 가구 배치 이야기에 매일 나와요.",
    terms: [
      ["위치 동사 (positieverba)", "staan, liggen, hangen, zitten. '어디에 어떤 모양으로 있다'를 말하는 동사예요."],
      ["er", "'~이 있어요' 문장에서 맨 앞 자리를 채우는 말. 뜻은 없어요 (영어 there)."],
      ["정해지지 않은 것", "een, geen, 숫자, 관사 없는 복수가 붙은 것. 처음 소개하는 물건이에요."]
    ],
    steps: [
      {
        title: "1단계. 네 가지 '있다'",
        body: "• <b>staan</b> (서 있다): 다리가 있거나 세워 둔 것 — 가구, 조명, 화분, 꽂아 둔 책<br>• <b>liggen</b> (누워 있다): 눕혀 놓았거나 납작한 것 — 카펫, 쿠션, 눕힌 책, 휴대폰<br>• <b>hangen</b> (걸려 있다): 벽이나 천장에 걸린 것 — 그림, 시계, 커튼, 샹들리에<br>• <b>zitten</b> (앉아 있다 / 들어 있다): 사람·동물이 앉아 있을 때, 그리고 <b>무언가의 안에</b> 들어 있을 때 — 바구니 속 귤, 어항 속 물고기",
        visual: { type: "pictures", items: [["tafel", "staan", "세워져 있다"], ["boek", "liggen", "눕혀 있다"], ["klok", "hangen", "걸려 있다"], ["kat", "zitten", "앉아 / 들어 있다"]] },
        ex: [["De zetel staat tegen de muur.", "소파가 벽에 붙어 있어요."], ["Het tapijt ligt onder de tafel.", "카펫이 탁자 아래 깔려 있어요."], ["De klok hangt aan de muur.", "시계가 벽에 걸려 있어요."], ["De kat zit op de kast.", "고양이가 장 위에 앉아 있어요."]]
      },
      {
        title: "2단계. 활용: ik형은 어간, hij형은 +t, 복수는 동사원형",
        body: "<span class='nl'>ik sta · jij staat · hij staat · wij staan</span><br><span class='nl'>ik lig · jij ligt · hij ligt · wij liggen</span> (g는 하나만!)<br><span class='nl'>ik hang · jij hangt · hij hangt · wij hangen</span><br><span class='nl'>ik zit · jij zit · hij zit · wij zitten</span> (zit 끝이 t라서 t를 또 붙이지 않아요)<br>질문에서 jij가 동사 뒤로 가면 -t가 빠져요: <span class='nl'>Sta jij? Lig jij? Hang jij? Zit jij?</span>",
        visual: { type: "formula", parts: ["lig", "+", "t"], result: "ligt", caption: "hij ligt · 복수는 liggen (g 두 개)" },
        ex: [["Ik zit op de sofa.", "저는 소파에 앉아 있어요."], ["Waar lig jij? In bed.", "너 어디 누워 있어? 침대에."], ["Wij staan in de hal.", "우리는 현관 홀에 서 있어요."]]
      },
      {
        title: "3단계. 동사는 '물건'의 수에 맞춰요",
        body: "주어가 하나면 <span class='nl'>staat / ligt / hangt / zit</span>, 여러 개면 <span class='nl'>staan / liggen / hangen / zitten</span>.<br><b>Er</b>로 시작해도 er가 아니라 <b>뒤에 오는 물건</b>을 보고 골라요.<br><span class='nl'>Er hangt een klok</span> (시계 하나) / <span class='nl'>Er hang<b>en</b> effen donkerblauwe gordijnen</span> (커튼 여러 개)",
        visual: { type: "blocks", caption: "er 뒤 동사는 뒤에 오는 물건의 수에 맞춰요", rows: [
          { words: ["Er", "staat", "een lamp", "naast de zetel"], hl: [1], num: true, ko: "소파 옆에 조명이 하나 있어요" },
          { words: ["Er", "staan", "twee nachtkastjes", "naast het bed"], hl: [1], num: true, ko: "침대 옆에 협탁이 두 개 있어요" }
        ] },
        ex: [["Er hangen foto's boven de kast.", "장 위쪽에 사진들이 걸려 있어요."], ["Er liggen kussens in de zetel.", "소파에 쿠션들이 놓여 있어요."], ["Er zit een kat op de salontafel.", "테이블 위에 고양이가 앉아 있어요."]]
      },
      {
        title: "4단계. 처음 소개하면 Er + 동사 + 물건 + 장소",
        body: "교재 규칙: 진짜 주어가 <b>정해지지 않은 것</b>(een, geen, 숫자, 관사 없음)이면 <b>er</b>로 시작해요. 방 <b>묘사</b>에서 정말 많이 써요.<br><span class='nl'>Er staat een plant in de woonkamer.</span> / <span class='nl'>Er hangt geen gordijn in de badkamer.</span><br>이미 아는 물건(<b>de, het, mijn</b>)이면 er 없이: <span class='nl'>De lamp staat op de kast.</span><br>장소를 맨 앞에 둘 수도 있어요. 그러면 동사가 2번, 물건이 그 뒤: <span class='nl'>Naast het bed ligt een tapijt.</span>",
        visual: { type: "blocks", caption: "이미 아는 것 → 주어로 시작 / 장소가 앞 → 동사 2번", rows: [
          { words: ["De lamp", "staat", "op de kast"], hl: [1], num: true, ko: "그 조명은 장 위에 있어요" },
          { words: ["Naast het bed", "ligt", "een wit tapijt"], hl: [1], num: true, ko: "침대 옆에 하얀 카펫이 있어요" }
        ] },
        ex: [["Er staat een zetel tegen de muur.", "벽에 붙여서 소파가 있어요."], ["Er hangen geen gordijnen voor het raam.", "창문 앞에 커튼이 없어요."], ["Naast het bed ligt een wit, rechthoekig tapijt.", "침대 옆에 하얀 직사각형 카펫이 있어요."]]
      },
      {
        title: "5단계. 같은 물건도 모양에 따라 달라요",
        body: "• 책: 책장에 꽂혀 있으면 <span class='nl'>Het boek staat in de kast</span>, 탁자에 눕혀 있으면 <span class='nl'>Het boek ligt op de tafel</span><br>• 사람: <span class='nl'>Ik sta</span>(서 있어요), <span class='nl'>Ik zit</span>(앉아 있어요), <span class='nl'>Ik lig in bed</span>(누워 있어요)<br>• '안에 들어 있다' = zitten: <span class='nl'>Er zitten mandarijnen in de mand.</span> <span class='nl'>De vis zit in het aquarium.</span> (바구니 속 귤은 liggen도 괜찮아요)<br>• 옷장 속 옷은 걸려 있으면 <span class='nl'>De jas hangt in de kast.</span>",
        visual: { type: "twobox",
          left: { title: "STAAN", note: "세워 둠", items: [["Het boek staat in de kast.", "책이 책장에 꽂혀 있어요.", "boek"], ["De fles staat op tafel.", "병이 탁자 위에 서 있어요."]] },
          right: { title: "LIGGEN", note: "눕혀 둠", items: [["Het boek ligt op de tafel.", "책이 탁자 위에 놓여 있어요.", "boek"], ["Mijn telefoon ligt op het bed.", "휴대폰이 침대 위에 있어요.", "telefoon"]] } },
        ex: [["Er zit een teddybeer op het bed.", "침대 위에 곰인형이 앉아 있어요."], ["Er zitten mandarijnen in de mand.", "바구니 안에 귤이 들어 있어요."], ["De handdoeken liggen in de kast.", "수건은 장 안에 (개어) 놓여 있어요."]]
      }
    ],
    mistakes: [
      "<span class='nl'>Er <s>staat</s> twee nachtkastjes</span> ✘ → <span class='nl'>Er <b>staan</b> twee nachtkastjes</span> ✔ 물건이 여러 개면 복수형.",
      "<span class='nl'>Er <s>hagen</s> gordijnen</span> ✘ → <span class='nl'>Er <b>hangen</b> gordijnen</span> ✔ (교재에 쓰신 철자 실수예요. hang + en)",
      "<span class='nl'>De klok <s>staat</s> aan de muur</span> ✘ → <span class='nl'>De klok <b>hangt</b> aan de muur</span> ✔ 벽에 걸린 건 hangen.",
      "<span class='nl'>Het tapijt <s>staat</s> voor de zetel</span> ✘ → <span class='nl'>Het tapijt <b>ligt</b> voor de zetel</span> ✔ 납작하게 깔린 건 liggen.",
      "<span class='nl'>ik <s>ligt</s></span> ✘ → <span class='nl'>ik <b>lig</b></span> ✔ ik형에는 -t가 없어요."
    ],
    rules: [
      "staan = 서 있다 (가구, 조명, 세운 것)",
      "liggen = 누워/놓여 있다 (카펫, 쿠션, 눕힌 것)",
      "hangen = 걸려 있다 (그림, 시계, 커튼)",
      "zitten = 앉아 있다 / 안에 들어 있다",
      "Er + 동사 + 정해지지 않은 물건 + 장소. 동사는 물건의 수에 맞춤"
    ],
    table: { head: ["", "staan", "liggen", "hangen", "zitten"], rows: [
      ["ik", "sta", "lig", "hang", "zit"],
      ["jij / u", "staat (sta jij?)", "ligt (lig jij?)", "hangt (hang jij?)", "zit (zit jij?)"],
      ["hij / zij / het", "staat", "ligt", "hangt", "zit"],
      ["wij / jullie / zij", "staan", "liggen", "hangen", "zitten"]
    ] },
    examples: [
      ["Dit is de slaapkamer.", "여기는 침실이에요."],
      ["Er hangt een kleine, vierkante spiegel boven de kast.", "장 위쪽에 작은 정사각형 거울이 걸려 있어요."],
      ["Er staan plastic stoelen op het terras.", "테라스에 플라스틱 의자들이 있어요."],
      ["Er ligt een hond onder de zetel.", "소파 밑에 개가 누워 있어요."],
      ["De hond zit naast de deur.", "개가 문 옆에 앉아 있어요."],
      ["Er hangen drie schilderijen aan de muur.", "벽에 그림이 세 점 걸려 있어요."]
    ],
    tip: "방 사진을 보면서 물건마다 '서 있나? 누워 있나? 걸려 있나? 들어 있나?'를 먼저 떠올려 보세요.",
    mc: [
      { q: "Er ___ een lamp naast de zetel. (조명)", opts: ["staat", "ligt", "hangt"], a: 0, ex: "조명(스탠드)은 세워져 있어요 → staat." },
      { q: "Er ___ een tapijt voor het bed.", opts: ["ligt", "staat", "zit"], a: 0, ex: "카펫은 바닥에 깔려 있어요 → ligt." },
      { q: "Er ___ een schilderij aan de muur.", opts: ["hangt", "staat", "ligt"], a: 0, ex: "벽의 그림 → hangt." },
      { q: "Er ___ een kat op de kast.", opts: ["zit", "staat", "hangt"], a: 0, ex: "동물이 앉아 있으면 zit." },
      { q: "Er ___ twee nachtkastjes naast het bed.", opts: ["staan", "staat", "liggen"], a: 0, ex: "두 개(복수) + 세워진 가구 → staan." },
      { q: "Er ___ effen donkerblauwe gordijnen.", opts: ["hangen", "hangt", "liggen"], a: 0, ex: "커튼(복수)이 걸려 있어요 → hangen." },
      { q: "Er ___ mandarijnen in de mand.", opts: ["zitten", "hangen", "staan"], a: 0, ex: "바구니 '안에' 들어 있어요 → zitten (liggen도 가능)." },
      { q: "ik ___ (liggen)", opts: ["lig", "ligt", "ligg"], a: 0, ex: "ik형 = 어간 → lig." },
      { q: "hij ___ (zitten)", opts: ["zit", "zitt", "zitten"], a: 0, ex: "zit + t → t가 이미 있어서 zit." },
      { q: "___ jij op de sofa? (zitten)", opts: ["Zit", "Zitt", "Zitten"], a: 0, ex: "질문에서 jij 앞 → 어간 그대로: Zit jij?" },
      { q: "책이 책장에 꽂혀 있어요: Het boek ___ in de kast.", opts: ["staat", "ligt", "hangt"], a: 0, ex: "세워서 꽂아 둔 책 → staat." },
      { q: "De klok ___ aan de muur.", opts: ["hangt", "staat", "zit"], a: 0, ex: "벽시계 → hangt." },
      { q: "De vis ___ in het aquarium.", opts: ["zit", "staat", "hangt"], a: 0, ex: "어항 '안에' → zit." },
      { q: "어느 문장이 맞아요?", opts: ["Er liggen kussens in de zetel.", "Er ligt kussens in de zetel.", "Er staan kussens in de zetel."], a: 0, ex: "kussens(복수) + 놓여 있음 → liggen." },
      { q: "이미 아는 조명을 말할 때: ___ op de kast.", opts: ["De lamp staat", "Er staat de lamp", "Er de lamp staat"], a: 0, ex: "정해진 것(de)은 er 없이 주어로 시작." }
    ],
    fill: [
      { q: "Er ___ een zetel tegen de muur. <span class='muted'>(staan)</span>", a: ["staat"], hint: "하나", ex: "een zetel → staat." },
      { q: "Er ___ een hond onder de zetel. <span class='muted'>(liggen)</span>", a: ["ligt"], hint: "하나", ex: "een hond, 누워 있음 → ligt." },
      { q: "Er ___ planten tussen de zetel en de kast. <span class='muted'>(staan)</span>", a: ["staan"], hint: "복수", ex: "planten → staan." },
      { q: "Er ___ foto's boven de kast. <span class='muted'>(hangen)</span>", a: ["hangen"], hint: "복수", ex: "foto's → hangen." },
      { q: "Er ___ een spiegel boven de zetel aan de muur. <span class='muted'>(hangen)</span>", a: ["hangt"], hint: "하나", ex: "een spiegel → hangt." },
      { q: "Er ___ een teddybeer op het bed. <span class='muted'>(zitten)</span>", a: ["zit"], hint: "하나", ex: "곰인형이 앉아 있어요 → zit." },
      { q: "Het tapijt ___ onder de tafel. <span class='muted'>(liggen)</span>", a: ["ligt"], hint: "하나", ex: "het tapijt → ligt." },
      { q: "De katten ___ op de kast. <span class='muted'>(zitten)</span>", a: ["zitten"], hint: "복수", ex: "katten → zitten." },
      { q: "De planten ___ naast de zetel. <span class='muted'>(staan)</span>", a: ["staan"], hint: "복수", ex: "planten → staan." },
      { q: "De lamp ___ boven de tafel. <span class='muted'>(hangen)</span>", a: ["hangt"], hint: "하나", ex: "천장 조명 → hangt." },
      { q: "Ik ___ in bed. <span class='muted'>(liggen)</span>", a: ["lig"], hint: "ik형", ex: "ik lig." },
      { q: "Wij ___ in de hal. <span class='muted'>(staan)</span>", a: ["staan"], hint: "wij", ex: "wij staan." },
      { q: "Er ___ een boek op de tafel. <span class='muted'>(liggen)</span>", a: ["ligt"], hint: "눕혀 둔 책", ex: "een boek op de tafel → ligt." },
      { q: "Er ___ geen gordijn in de badkamer. <span class='muted'>(hangen)</span>", a: ["hangt"], hint: "geen + 하나", ex: "geen gordijn(하나) → hangt." },
      { q: "Er ___ 2 honden voor het raam. <span class='muted'>(zitten)</span>", a: ["zitten"], hint: "복수", ex: "2 honden → zitten." }
    ],
    order: [
      { ko: "소파 옆에 조명이 있어요.", a: ["Er staat een lamp naast de zetel."], ex: "Er + staat + een lamp + 장소." },
      { ko: "벽에 그림이 하나 걸려 있어요.", a: ["Er hangt een schilderij aan de muur."], ex: "aan de muur + hangt." },
      { ko: "소파 앞에 카펫이 있어요.", a: ["Er ligt een tapijt voor de zetel."], ex: "카펫 → ligt." },
      { ko: "장 위에 고양이가 앉아 있어요.", a: ["Er zit een kat op de kast."], ex: "동물 → zit." },
      { ko: "침대 옆에 협탁이 두 개 있어요.", a: ["Er staan twee nachtkastjes naast het bed."], ex: "복수 → staan." },
      { ko: "무늬 없는 짙은 파란색 커튼이 걸려 있어요.", a: ["Er hangen effen donkerblauwe gordijnen."], ex: "gordijnen → hangen." },
      { ko: "바구니 안에 귤이 들어 있어요.", a: ["Er zitten mandarijnen in de mand.", "Er liggen mandarijnen in de mand."], ex: "안에 들어 있음 → zitten (liggen도 가능)." },
      { ko: "그 소파는 벽에 붙어 있어요.", a: ["De zetel staat tegen de muur."], ex: "정해진 것 → de zetel로 시작." },
      { ko: "침대 옆에 하얀 카펫이 있어요. (Naast het bed로 시작)", a: ["Naast het bed ligt een wit tapijt."], ex: "장소(1) + ligt(2) + 물건." },
      { ko: "침대 위에 곰인형이 앉아 있어요.", a: ["Er zit een teddybeer op het bed."], ex: "zit." },
      { ko: "테라스에 플라스틱 의자들이 있어요.", a: ["Er staan plastic stoelen op het terras."], ex: "stoelen → staan." },
      { ko: "창문 앞에 커튼이 없어요.", a: ["Er hangen geen gordijnen voor het raam."], ex: "geen + 복수 → hangen." }
    ]
  },

  /* ------------------------------------------------------- 22 */
  {
    id: 22, deel: 5,
    ko: "위치 전치사: op · boven · tegen · aan · tussen …",
    nl: "Preposities van plaats",
    emoji: "kat",
    easy: "'어디에'를 말하는 짧은 말이에요. <b>op</b>(닿아서 위)와 <b>boven</b>(떨어져서 위), <b>tegen</b>(기대어)과 <b>aan</b>(걸려)을 구별하는 게 핵심이에요.",
    why: "가구 배치를 설명하거나, 물건이 어디 있는지 묻고 답할 때 꼭 필요해요. '열쇠 어디 있어? — 식탁 위에!' 같은 대화가 매일 있어요.",
    terms: [
      ["전치사", "명사 앞에 붙어서 위치나 방향을 말하는 말. op de tafel = 탁자 위에"],
      ["닿다 / 떨어지다", "op는 표면에 닿아 있고, boven은 공중에 떠서 위쪽이에요."]
    ],
    steps: [
      {
        title: "1단계. 기본 위치",
        body: "<span class='nl'><b>op</b> de tafel</span> 탁자 위에 · <span class='nl'><b>onder</b> de tafel</span> 탁자 아래에 · <span class='nl'><b>in</b> de kast</span> 장 안에<br><span class='nl'><b>voor</b> de zetel</span> 소파 앞에 · <span class='nl'><b>achter</b> de deur</span> 문 뒤에 · <span class='nl'><b>naast</b> het bed</span> 침대 옆에<br>전치사 뒤에는 보통 <b>de / het + 명사</b>가 와요.",
        visual: { type: "pictures", items: [["boek", "op de tafel", "탁자 위에"], ["hond", "onder de zetel", "소파 아래에"], ["kat", "in de doos", "상자 안에"], ["deur", "achter de deur", "문 뒤에"]] },
        ex: [["Er ligt een boek op de tafel.", "탁자 위에 책이 있어요."], ["Er ligt een hond onder de zetel.", "소파 밑에 개가 있어요."], ["Er staat een lamp naast de zetel.", "소파 옆에 조명이 있어요."]]
      },
      {
        title: "2단계. op 과 boven: 닿았나, 떠 있나?",
        body: "<b>op</b> = 표면에 <b>닿아서</b> 위: <span class='nl'>De lamp staat <b>op</b> de kast.</span> (장 위에 놓인 조명)<br><b>boven</b> = 닿지 않고 <b>위쪽</b>: <span class='nl'>De lamp hangt <b>boven</b> de tafel.</span> (탁자 위 천장에 매달린 조명)<br>그래서 <b>boven</b>은 hangen과, <b>op</b>는 staan·liggen과 자주 같이 나와요.",
        visual: { type: "twobox",
          left: { title: "OP", note: "닿아 있어요", items: [["Er ligt een boek op de tafel.", "탁자 위에 책이 놓여 있어요.", "boek"], ["Er zit een kat op de kast.", "고양이가 장 위에 앉아 있어요.", "kat"]] },
          right: { title: "BOVEN", note: "떨어져서 위쪽", items: [["De lamp hangt boven de tafel.", "조명이 탁자 위쪽에 매달려 있어요."], ["Er hangt een spiegel boven het bed.", "침대 위쪽에 거울이 걸려 있어요."]] } },
        ex: [["Er staat een lamp op de nachtkastjes.", "협탁 위에 조명이 있어요."], ["Er hangt een ovale spiegel boven het bed.", "침대 위쪽에 타원형 거울이 걸려 있어요."], ["De foto's hangen boven de kast.", "사진들이 장 위쪽에 걸려 있어요."]]
      },
      {
        title: "3단계. tegen 과 aan: 기대어 섰나, 걸렸나?",
        body: "<b>tegen</b> de muur = 벽에 <b>기대어 / 붙여서</b> 서 있어요: <span class='nl'>Er staat een kast <b>tegen</b> de muur.</span><br><b>aan</b> de muur = 벽에 <b>걸려 / 붙어</b> 있어요: <span class='nl'>Er hangt een schilderij <b>aan</b> de muur.</span><br>짝꿍으로 외우세요: <b>staan + tegen</b>, <b>hangen + aan</b>.",
        visual: { type: "twobox",
          left: { title: "TEGEN de muur", note: "기대어 · 붙여서 (staan)", items: [["De zetel staat tegen de muur.", "소파가 벽에 붙어 있어요."], ["Het babybedje staat tegen de muur.", "아기 침대가 벽에 붙어 있어요."]] },
          right: { title: "AAN de muur", note: "걸려 있어요 (hangen)", items: [["Er hangt een klok aan de muur.", "벽에 시계가 걸려 있어요.", "klok"], ["Er hangt een schilderij aan de muur.", "벽에 그림이 걸려 있어요."]] } },
        ex: [["Er staat een grote houten kleerkast tegen de muur.", "큰 나무 옷장이 벽에 붙어 있어요."], ["Boven de lage kast hangt een schilderij aan de muur.", "낮은 장 위쪽 벽에 그림이 걸려 있어요."]]
      },
      {
        title: "4단계. 사이 · 맞은편 · 왼쪽 · 오른쪽 · 가운데",
        body: "<span class='nl'><b>tussen</b> de zetel <b>en</b> de kast</span> 소파와 장 사이에 (tussen A <b>en</b> B)<br><span class='nl'><b>tussen</b> de dozen</span> 상자들 사이에 (복수 하나만 써도 돼요)<br><span class='nl'><b>tegenover</b> de zetel</span> 소파 맞은편에<br><span class='nl'><b>links van</b> de kast</span> 장 왼쪽에 · <span class='nl'><b>rechts van</b> het bed</span> 침대 오른쪽에<br><span class='nl'><b>in het midden</b> (van de kamer)</span> (방) 가운데에<br><span class='nl'><b>dicht bij</b> het raam</span> 창문 가까이 · <span class='nl'><b>ver van</b> de deur</span> 문에서 멀리",
        ex: [["Er staan planten tussen de zetel en de kast.", "소파와 장 사이에 화분들이 있어요."], ["De tv staat tegenover de zetel.", "TV는 소파 맞은편에 있어요."], ["In het midden staat een houten tafel.", "가운데에 나무 탁자가 있어요."]]
      },
      {
        title: "5단계. 장소를 맨 앞에: 장소 + 동사 + 물건",
        body: "장소를 먼저 말하면 동사가 <b>2번 자리</b>, 물건이 그 뒤로 가요 (er는 빼도 돼요).<br><span class='nl'>Boven de kast hangt een spiegel.</span><br><span class='nl'>Voor de sofa staat een glazen salontafel.</span><br><span class='nl'>Onder de tafel ligt een rechthoekig tapijt.</span><br>장소 + <b>물건</b> + 동사 순서는 틀려요: <span class='nl'><s>Boven de kast een spiegel hangt.</s></span>",
        visual: { type: "blocks", caption: "장소(1) → 동사(2) → 물건(3)", rows: [
          { words: ["Boven de kast", "hangt", "een spiegel"], hl: [1], num: true, ko: "장 위쪽에 거울이 걸려 있어요" },
          { words: ["Tussen de kasten", "staat", "een grote plant"], hl: [1], num: true, ko: "장들 사이에 큰 화분이 있어요" }
        ] },
        ex: [["Naast de zetel staat een grote staande lamp.", "소파 옆에 큰 스탠드 조명이 있어요."], ["Tegen de muur staat een tv op een tv-kast.", "벽에 붙여 TV장 위에 TV가 있어요."], ["Voor het bed staat een effen, grijze zetel.", "침대 앞에 무늬 없는 회색 안락의자가 있어요."]]
      }
    ],
    mistakes: [
      "<span class='nl'>een schilderij <s>op</s> de muur</span> ✘ → <span class='nl'>een schilderij <b>aan</b> de muur</span> ✔ 벽에 걸린 건 aan.",
      "<span class='nl'>De lamp hangt <s>op</s> de tafel</span> ✘ → <span class='nl'>De lamp hangt <b>boven</b> de tafel</span> ✔ 매달린 건 닿지 않으니까 boven.",
      "<span class='nl'>tussen de zetel <s>of</s> de kast</span> ✘ → <span class='nl'>tussen de zetel <b>en</b> de kast</span> ✔",
      "<span class='nl'>Boven de kast <s>een spiegel hangt</s></span> ✘ → <span class='nl'>Boven de kast <b>hangt</b> een spiegel</span> ✔ 동사는 2번.",
      "쿠션: 소파 위에 올려 둔 건 <span class='nl'>op de sofa</span>, 안락의자 등받이 안쪽에 쏙 놓인 건 <span class='nl'>in de zetel</span>(교재 표현)."
    ],
    rules: [
      "op = 닿아서 위 / boven = 떨어져서 위쪽",
      "tegen de muur (staan) / aan de muur (hangen)",
      "tussen A en B · tegenover · links van · rechts van · in het midden",
      "장소가 맨 앞이면: 장소 + 동사 + 물건"
    ],
    table: { head: ["네덜란드어", "뜻", "예문"], rows: [
      ["op", "(닿아서) 위에", "op de tafel"],
      ["boven", "(떨어져서) 위쪽에", "boven het bed"],
      ["onder", "아래에", "onder de zetel"],
      ["in", "안에", "in de kast"],
      ["voor / achter", "앞에 / 뒤에", "voor het bed / achter de deur"],
      ["naast", "옆에", "naast het raam"],
      ["tussen … en …", "~와 ~ 사이에", "tussen de zetel en de kast"],
      ["tegen / aan", "기대어 / 걸려", "tegen de muur / aan de muur"],
      ["tegenover", "맞은편에", "tegenover de zetel"],
      ["links van / rechts van", "왼쪽에 / 오른쪽에", "links van de kast"]
    ] },
    examples: [
      ["Er staat een houten tweepersoonsbed onder het raam.", "창문 아래에 나무 더블 침대가 있어요."],
      ["Er liggen kussens op het bed.", "침대 위에 베개들이 있어요."],
      ["Het babybedje staat tegen de muur naast het raam.", "아기 침대는 창문 옆 벽에 붙어 있어요."],
      ["Er staat een grijze lamp op de ladekast.", "서랍장 위에 회색 조명이 있어요."],
      ["Er hangen een paar leuke schilderijtjes boven het bed.", "침대 위쪽에 예쁜 작은 그림이 몇 점 걸려 있어요."],
      ["De kat zit tussen de twee muizen.", "고양이가 쥐 두 마리 사이에 앉아 있어요."]
    ],
    tip: "짝으로 외우기: op + staan/liggen, boven + hangen, tegen de muur + staan, aan de muur + hangen.",
    mc: [
      { q: "Er hangt een schilderij ___ de muur.", opts: ["aan", "op", "tegen"], a: 0, ex: "벽에 걸려 있음 → aan de muur." },
      { q: "Er staat een kast ___ de muur.", opts: ["tegen", "aan", "boven"], a: 0, ex: "가구가 벽에 붙어 서 있음 → tegen." },
      { q: "De lamp hangt ___ de tafel.", opts: ["boven", "op", "onder"], a: 0, ex: "매달려서 닿지 않음 → boven." },
      { q: "Er ligt een boek ___ de tafel.", opts: ["op", "boven", "aan"], a: 0, ex: "탁자 표면에 닿아 있음 → op." },
      { q: "Er ligt een hond ___ de zetel. (소파 밑)", opts: ["onder", "op", "boven"], a: 0, ex: "아래 → onder." },
      { q: "Er staan planten tussen de zetel ___ de kast.", opts: ["en", "of", "met"], a: 0, ex: "tussen A en B." },
      { q: "Er ligt een tapijt ___ het bed. (침대 앞)", opts: ["voor", "achter", "boven"], a: 0, ex: "앞 → voor." },
      { q: "De tv staat ___ de zetel. (맞은편)", opts: ["tegenover", "tegen", "naast"], a: 0, ex: "맞은편 → tegenover." },
      { q: "어순이 맞는 문장은?", opts: ["Boven de kast hangt een spiegel.", "Boven de kast een spiegel hangt.", "Boven de kast een hangt spiegel."], a: 0, ex: "장소(1) + 동사(2) + 물건." },
      { q: "De handdoeken liggen ___ de kast. (장 안)", opts: ["in", "op", "aan"], a: 0, ex: "안 → in." },
      { q: "Er hangt een spiegel ___ het bed. (침대 위쪽 벽)", opts: ["boven", "op", "onder"], a: 0, ex: "침대에 닿지 않음 → boven." },
      { q: "De lamp staat ___ van de kast. (왼쪽)", opts: ["links", "linker", "naast"], a: 0, ex: "links van … = ~의 왼쪽에." },
      { q: "___ het midden staat een tafel.", opts: ["In", "Op", "Aan"], a: 0, ex: "in het midden = 가운데에." },
      { q: "Er staat een lamp ___ de nachtkastjes.", opts: ["op", "boven", "aan"], a: 0, ex: "협탁 위에 놓임 → op." },
      { q: "Er staan twee nachtkastjes ___ het bed. (옆)", opts: ["naast", "tussen", "tegenover"], a: 0, ex: "옆 → naast." }
    ],
    fill: [
      { q: "Er staat een zetel ___ de muur. <span class='muted'>(기대어)</span>", a: ["tegen"], hint: "t…", ex: "tegen de muur." },
      { q: "Er hangt een klok ___ de muur. <span class='muted'>(걸려)</span>", a: ["aan"], hint: "a…", ex: "aan de muur." },
      { q: "Er ligt een hond ___ de zetel. <span class='muted'>(아래)</span>", a: ["onder"], hint: "o…", ex: "onder." },
      { q: "Er ligt een tapijt ___ de zetel. <span class='muted'>(앞)</span>", a: ["voor"], hint: "v…", ex: "voor." },
      { q: "Er hangen foto's ___ de kast. <span class='muted'>(위쪽)</span>", a: ["boven"], hint: "b…", ex: "boven." },
      { q: "Er zit een kat ___ de kast. <span class='muted'>(위에 닿아)</span>", a: ["op"], hint: "o…", ex: "op." },
      { q: "Er staat een lamp ___ de zetel. <span class='muted'>(옆)</span>", a: ["naast"], hint: "n…", ex: "naast." },
      { q: "Er staan planten ___ de zetel en de kast. <span class='muted'>(사이)</span>", a: ["tussen"], hint: "t…", ex: "tussen … en …" },
      { q: "Er staat een houten bed ___ het raam. <span class='muted'>(아래)</span>", a: ["onder"], hint: "o…", ex: "onder het raam." },
      { q: "De stofzuiger staat ___ de deur. <span class='muted'>(뒤)</span>", a: ["achter"], hint: "a…", ex: "achter." },
      { q: "De tv staat ___ de zetel. <span class='muted'>(맞은편)</span>", a: ["tegenover"], hint: "tegen…", ex: "tegenover." },
      { q: "Er staat een grote kleerkast tegen de ___. <span class='muted'>(벽)</span>", a: ["muur"], hint: "de m…", ex: "tegen de muur." },
      { q: "Er liggen kussens ___ het bed. <span class='muted'>(위에)</span>", a: ["op"], hint: "o…", ex: "op het bed." },
      { q: "Het nachtkastje staat rechts ___ het bed.", a: ["van"], hint: "rechts …", ex: "rechts van." },
      { q: "De vis zit ___ het aquarium. <span class='muted'>(안)</span>", a: ["in"], hint: "i…", ex: "in." }
    ],
    order: [
      { ko: "장 위쪽에 거울이 걸려 있어요. (Boven으로 시작)", a: ["Boven de kast hangt een spiegel."], ex: "장소 + hangt + 물건." },
      { ko: "벽에 붙여서 장이 있어요.", a: ["Er staat een kast tegen de muur."], ex: "tegen de muur." },
      { ko: "벽에 그림이 걸려 있어요.", a: ["Er hangt een schilderij aan de muur."], ex: "aan de muur." },
      { ko: "조명이 탁자 위쪽에 매달려 있어요.", a: ["De lamp hangt boven de tafel."], ex: "boven." },
      { ko: "소파와 장 사이에 화분들이 있어요.", a: ["Er staan planten tussen de zetel en de kast."], ex: "tussen … en …" },
      { ko: "소파 앞에 유리 테이블이 있어요. (Voor de sofa로 시작)", a: ["Voor de sofa staat een glazen salontafel."], ex: "장소 + staat + 물건." },
      { ko: "탁자 아래에 직사각형 카펫이 있어요. (Onder de tafel로 시작)", a: ["Onder de tafel ligt een rechthoekig tapijt."], ex: "ligt." },
      { ko: "아기 침대는 창문 옆 벽에 붙어 있어요.", a: ["Het babybedje staat tegen de muur naast het raam."], ex: "tegen de muur naast het raam." },
      { ko: "가운데에 나무 탁자가 있어요. (In het midden으로 시작)", a: ["In het midden staat een houten tafel."], ex: "In het midden + staat." },
      { ko: "TV는 소파 맞은편에 있어요.", a: ["De tv staat tegenover de zetel."], ex: "tegenover." },
      { ko: "침대 위쪽에 타원형 거울이 걸려 있어요.", a: ["Er hangt een ovale spiegel boven het bed."], ex: "boven het bed." },
      { ko: "소파 밑에 개가 누워 있어요.", a: ["Er ligt een hond onder de zetel."], ex: "onder." }
    ]
  },

  /* ------------------------------------------------------- 23 */
  {
    id: 23, deel: 5,
    ko: "재질 · 색 · 모양 형용사: rond · vierkant · houten · glazen …",
    nl: "Het adjectief: met of zonder -e (materialen, kleuren, vormen)",
    emoji: "tafel",
    easy: "18과 규칙(명사 앞이면 대부분 -e)에 <b>예외 형용사</b>가 더해져요. <b>houten, glazen, effen</b>처럼 <b>-en</b>으로 끝나는 말, <b>plastic</b>, <b>oranje·roze</b>처럼 <b>-e</b>로 끝나는 말은 절대 -e를 더 붙이지 않아요.",
    why: "가구를 사거나 방을 설명할 때 '나무 침대, 유리 테이블, 무늬 없는 회색 소파'처럼 재질·색·모양을 계속 말해요. 형용사 끝 -e 실수가 가장 잘 보이는 곳이에요.",
    terms: [
      ["재질 형용사", "무엇으로 만들었는지: hout(나무) → houten, glas(유리) → glazen"],
      ["명사 앞 / 뒤", "앞: een ronde tafel. 뒤(zijn 다음): De tafel is rond."],
      ["관사 없음 ( / )", "교재의 '/' 표시. koud water, ronde tafels처럼 관사가 없는 경우"]
    ],
    steps: [
      {
        title: "1단계. 복습: 먼저 생각하기!",
        body: "① <b>zijn 뒤</b>(명사 뒤)면 절대 -e 없음: <span class='nl'>De kast is laag.</span> <span class='nl'>Het tapijt is gestreept.</span> <span class='nl'>De stoelen zijn zwart.</span><br>② 명사 <b>앞</b> + <b>de-명사 또는 복수</b>면 항상 -e: <span class='nl'>een lage kast, de lage kast, gebloemde kussens</span><br>③ 명사 앞 + <b>het-명사</b>: -e, 단 <b>een</b> 뒤나 <b>관사가 없을 때</b>는 -e 없음: <span class='nl'>het blauwe kussen</span> / <span class='nl'>een blauw kussen</span> / <span class='nl'>koud water</span> ↔ <span class='nl'>het koude water</span><br>(자세한 기본 규칙은 18과)",
        visual: { type: "twobox",
          left: { title: "-e 붙음", note: "de-명사 · 복수 · het/dit/mijn + het-명사", items: [["een ronde tafel", "둥근 탁자", "tafel"], ["nieuwe stoelen", "새 의자들"], ["het ronde tapijt", "그 둥근 카펫"]] },
          right: { title: "-e 없음", note: "zijn 뒤 · een/geen/관사 없음 + het-명사", items: [["De tafel is rond.", "탁자가 둥글어요.", "tafel"], ["een rond tapijt", "둥근 카펫 하나"], ["koud water", "찬물"]] } },
        ex: [["De tafel is rond.", "탁자가 둥글어요."], ["Ik wil een ronde tafel.", "둥근 탁자를 원해요."], ["Er ligt een rond tapijt in de kamer.", "방에 둥근 카펫이 있어요."]]
      },
      {
        title: "2단계. 모양: rond · ovaal · rechthoekig · vierkant",
        body: "모양(<span class='nl'>de vorm → de vormen</span>)을 말하는 형용사 4개예요.<br>○ <span class='nl'><b>rond</b></span> 둥근 · ⬭ <span class='nl'><b>ovaal</b></span> 타원형의 · ▭ <span class='nl'><b>rechthoekig</b></span> 직사각형의 · □ <span class='nl'><b>vierkant</b></span> 정사각형의<br>모양 형용사는 <b>보통 규칙</b>을 그대로 따라요 (재질처럼 예외가 아니에요).<br>• zijn 뒤: <span class='nl'>De tafel is rond.</span> <span class='nl'>De spiegel is ovaal.</span><br>• 명사 앞: <span class='nl'>een ronde tafel</span>, <span class='nl'>een ovale spiegel</span> (aa → a), <span class='nl'>een rechthoekige tafel</span>, <span class='nl'>een vierkante salontafel</span><br>• een + het-명사: <span class='nl'>een rond tapijt</span>, <span class='nl'>een rechthoekig tapijt</span>, <span class='nl'>een vierkant kussen</span> (-e 없음)<br>질문: <span class='nl'>Welke vorm heeft de tafel?</span> — <span class='nl'>Ze is rond.</span> / <span class='nl'>Het is een ronde tafel.</span>",
        visual: { type: "twobox",
          left: { title: "zijn 뒤 · een + het", note: "-e 없음", items: [["De tafel is rond.", "탁자가 둥글어요.", "tafel"], ["een rechthoekig tapijt", "직사각형 카펫"], ["een vierkant kussen", "정사각형 쿠션"]] },
          right: { title: "명사 앞 (de · 복수 · het + het)", note: "-e 붙음", items: [["een ronde tafel", "둥근 탁자", "tafel"], ["een ovale spiegel", "타원형 거울"], ["het vierkante tapijt", "그 정사각형 카펫"]] } },
        ex: [["Welke vorm heeft de tafel? Ze is rond.", "탁자는 무슨 모양이에요? 둥글어요."], ["Er hangt een kleine, vierkante spiegel boven de kast.", "장 위쪽에 작은 정사각형 거울이 걸려 있어요."], ["Naast het bed ligt een wit, rechthoekig tapijt.", "침대 옆에 하얀 직사각형 카펫이 있어요."], ["Er hangt een ovale spiegel boven het bed.", "침대 위쪽에 타원형 거울이 걸려 있어요."]]
      },
      {
        title: "3단계. 절대 -e가 안 붙는 형용사 3가지",
        body: "<b>a. -en으로 끝나는 말</b>: <span class='nl'>het effen tapijt, de effen gordijnen</span><br><b>b. 재질(무엇으로 만들었나)</b> — 대부분 -en으로 끝나요: <span class='nl'>de <b>houten</b> stoel</span>(나무), <span class='nl'>de <b>glazen</b> salontafel</span>(유리), <span class='nl'>het <b>ijzeren</b> bed</span>(철), <span class='nl'>de <b>leren / lederen</b> zetel</span>(가죽), <span class='nl'>de <b>stoffen</b> zetel</span>(천), <span class='nl'>het <b>stenen</b> terras</span>(돌)<br>❗ <b>plastic</b>은 -en이 아니지만 역시 그대로: <span class='nl'>de plastic stoel</span><br><b>c. -e로 끝나는 말</b>: <span class='nl'>de <b>roze</b> zetel</span>, <span class='nl'>het <b>oranje</b> tapijt</span>, <span class='nl'>de oranje broek</span>",
        visual: { type: "pictures", items: [["bed", "een houten bed", "나무 침대"], ["tafel", "een glazen tafel", "유리 탁자"], ["bed", "een ijzeren bed", "철제 침대"], ["huis", "het oranje dak", "주황색 지붕"]] },
        ex: [["Er staat een stoffen sofa.", "천 소파가 있어요."], ["Voor de sofa staat een glazen vierkante salontafel.", "소파 앞에 유리로 된 정사각형 테이블이 있어요."], ["In het midden staat een houten rechthoekige tafel met 4 houten stoelen.", "가운데에 나무 의자 4개와 함께 직사각형 나무 탁자가 있어요."]]
      },
      {
        title: "4단계. -e를 붙일 때 철자가 바뀌어요",
        body: "• 긴 모음은 한 글자로: <span class='nl'>hoog → hoge</span>, <span class='nl'>laag → lage</span>, <span class='nl'>rood → rode</span>, <span class='nl'>ovaal → ovale</span>, <span class='nl'>groot → grote</span><br>• 짧은 모음 + 자음 하나는 자음 두 번: <span class='nl'>dik → dikke</span>, <span class='nl'>wit → witte</span>, <span class='nl'>kapot → kapotte</span><br>• s → z: <span class='nl'>grijs → grijze</span><br>• 그대로 + e: <span class='nl'>mooi → mooie</span>, <span class='nl'>nieuw → nieuwe</span>, <span class='nl'>vierkant → vierkante</span>, <span class='nl'>rechthoekig → rechthoekige</span>, <span class='nl'>vuil → vuile</span>",
        visual: { type: "formula", parts: ["wit", "+", "t", "+", "e"], result: "witte", caption: "een witte luchter — t가 두 개!" },
        ex: [["Er staat een hoge, witte ladekast naast het bed.", "침대 옆에 키 큰 하얀 서랍장이 있어요."], ["Boven de tafel hangt een witte luchter.", "탁자 위쪽에 하얀 샹들리에가 걸려 있어요."], ["Er hangt een ovale spiegel boven het bed.", "침대 위쪽에 타원형 거울이 걸려 있어요."]]
      },
      {
        title: "5단계. 형용사 여러 개: 각각 같은 규칙",
        body: "형용사가 두세 개여도 <b>하나하나에 같은 규칙</b>을 적용해요. 보통 쉼표로 이어요.<br>• de-명사: <span class='nl'>een klein<b>e</b>, vierkant<b>e</b> spiegel</span>, <span class='nl'>een effen, grijz<b>e</b> zetel</span> (effen은 그대로!)<br>• een + het-명사: <span class='nl'>een wit, rechthoekig tapijt</span> (둘 다 -e 없음)<br>• 재질은 보통 명사 바로 앞: <span class='nl'>een grote houten kleerkast</span>, <span class='nl'>een glazen vierkante salontafel</span>도 교재에 나와요.",
        visual: { type: "blocks", caption: "형용사마다 -e를 따로 확인", rows: [
          { words: ["een", "hoge,", "witte", "ladekast"], hl: [1, 2], ko: "de ladekast → 둘 다 -e" },
          { words: ["een", "wit,", "rechthoekig", "tapijt"], hl2: [1, 2], ko: "een + het tapijt → 둘 다 -e 없음" }
        ] },
        ex: [["Er hangt een kleine, vierkante spiegel boven de kast.", "장 위쪽에 작은 정사각형 거울이 걸려 있어요."], ["Er ligt een rechthoekig, effen groen tapijt voor het bed.", "침대 앞에 무늬 없는 초록 직사각형 카펫이 있어요."], ["Er staat een grote houten kleerkast tegen de muur.", "큰 나무 옷장이 벽에 붙어 있어요."]]
      },
      {
        title: "6단계. 이 · 저 · 내 · 없는 + 형용사",
        body: "<b>deze / die / dit / dat / mijn / ons</b> 뒤는 <b>de·het 모두 -e</b>: <span class='nl'>dit mooi<b>e</b> nachtkastje</span>, <span class='nl'>deze grijz<b>e</b> zetel</span>, <span class='nl'>mijn favoriet<b>e</b> kamer</span><br><b>geen</b>은 een과 같아요: <span class='nl'>geen mooi gordijn</span>(het, 하나 → -e 없음), <span class='nl'>geen vuil<b>e</b> kleren</span>(복수 → -e)<br>deze/die(de-명사·복수), dit/dat(het-명사 하나)는 11과에서 복습하세요.",
        visual: { type: "neardist", near: ["dit mooie nachtkastje", "이 예쁜 협탁"], far: ["die hoge kast", "저 높은 장"], pic: "bed" },
        ex: [["De babykamer is mijn favoriete kamer.", "아기 방이 제가 제일 좋아하는 방이에요."], ["Je kan geen kapotte fiets naar de kringwinkel brengen.", "고장 난 자전거는 중고 가게에 가져갈 수 없어요."], ["Ik heb een nieuw appartement gevonden. Het oude was niet zo modern.", "새 아파트를 찾았어요. 예전 것은 그렇게 현대적이지 않았어요."]]
      }
    ],
    mistakes: [
      "<span class='nl'>een <s>houtene</s> tafel</span> ✘ → <span class='nl'>een <b>houten</b> tafel</span> ✔ 재질 -en은 그대로.",
      "<span class='nl'>de <s>plastice</s> stoel</span> ✘ → <span class='nl'>de <b>plastic</b> stoel</span> ✔",
      "<span class='nl'>een <s>vierkante</s> tapijt</span> ✘ → <span class='nl'>een <b>vierkant</b> tapijt</span> ✔ (een + het tapijt). 교재 빈칸에서 <span class='nl'>een rechthoekig tapijt</span>로 잘 고치셨어요!",
      "<span class='nl'>een <s>wite</s> ladekast</span> ✘ → <span class='nl'>een <b>witte</b> ladekast</span> ✔ t 두 번.",
      "<span class='nl'>De woonkamer is <s>grote</s></span> ✘ → <span class='nl'>De woonkamer is <b>groot</b></span> ✔ zijn 뒤는 그대로."
    ],
    rules: [
      "zijn 뒤: 절대 -e 없음",
      "명사 앞: de-명사·복수 → -e / een·geen·관사 없음 + het-명사 → -e 없음",
      "절대 -e 없음: -en(houten, glazen, effen), plastic, -e로 끝남(oranje, roze)",
      "모양 rond · ovaal · rechthoekig · vierkant는 보통 규칙 (een ronde tafel, een rond tapijt)",
      "철자: hoog → hoge, wit → witte, grijs → grijze",
      "형용사 여러 개 → 하나씩 같은 규칙"
    ],
    table: { head: ["", "de tafel (de-명사)", "het tapijt (het-명사)", "tafels / tapijten (복수)"], rows: [
      ["de / het + ", "de ronde tafel", "het ronde tapijt", "de ronde tafels"],
      ["een + ", "een ronde tafel", "een rond tapijt", "—"],
      ["관사 없음", "—", "rond tapijt (드묾)", "ronde tafels"],
      ["재질 (houten)", "de houten tafel", "het houten bed", "houten stoelen"],
      ["zijn 뒤", "De tafel is rond.", "Het tapijt is rond.", "De tafels zijn rond."]
    ] },
    examples: [
      ["Dit is de woonkamer. De woonkamer is groot en zonnig.", "여기는 거실이에요. 거실은 크고 햇볕이 잘 들어요."],
      ["Er hangen gebloemde gordijnen.", "꽃무늬 커튼이 걸려 있어요."],
      ["Er staat ook een leren zetel.", "가죽 소파도 있어요."],
      ["Er staan twee kasten: een hoge en een lage.", "장이 두 개 있어요: 높은 것과 낮은 것."],
      ["Er ligt een dik tapijt in de woonkamer.", "거실에 두꺼운 카펫이 있어요."],
      ["Er staan rode zetels en er liggen witte tapijten.", "빨간 소파들이 있고 하얀 카펫들이 깔려 있어요."]
    ],
    tip: "교재 메모처럼: 'het 단어는 een + 형용사 + 명사 (e 안 붙여), 나머지는 형용사 + e'. 그리고 houten·glazen·plastic·oranje는 언제나 그대로!",
    mc: [
      { q: "een ___ bed (hout으로 된)", opts: ["houten", "houtene", "hout"], a: 0, ex: "재질 형용사 houten은 그대로." },
      { q: "de ___ salontafel (glas로 된)", opts: ["glazen", "glazene", "glas"], a: 0, ex: "glazen, -e 없음." },
      { q: "de ___ stoel (plastic)", opts: ["plastic", "plastice", "plastieke"], a: 0, ex: "plastic도 그대로." },
      { q: "het ___ tapijt (oranje)", opts: ["oranje", "oranjee", "oranjes"], a: 0, ex: "-e로 끝나서 그대로." },
      { q: "een ___ tapijt (rechthoekig)", opts: ["rechthoekig", "rechthoekige"], a: 0, ex: "een + het tapijt → -e 없음." },
      { q: "een ___ tafel (rechthoekig)", opts: ["rechthoekige", "rechthoekig"], a: 0, ex: "de tafel → -e." },
      { q: "een ___ kast (laag)", opts: ["lage", "laage", "laag"], a: 0, ex: "de kast → -e, aa → a: lage." },
      { q: "een ___ luchter (wit)", opts: ["witte", "wite", "wit"], a: 0, ex: "de luchter → witte (t 두 번)." },
      { q: "een effen, ___ zetel (grijs)", opts: ["grijze", "grijse", "grijs"], a: 0, ex: "de zetel → -e, s → z." },
      { q: "De woonkamer is ___. (groot)", opts: ["groot", "grote"], a: 0, ex: "zijn 뒤 → 그대로." },
      { q: "het ___ kussen (blauw)", opts: ["blauwe", "blauw"], a: 0, ex: "het + het-명사 → -e." },
      { q: "een ___ kussen (blauw)", opts: ["blauw", "blauwe"], a: 0, ex: "een + het kussen → -e 없음." },
      { q: "___ gordijnen (gebloemd, 복수)", opts: ["gebloemde", "gebloemd"], a: 0, ex: "복수 → -e." },
      { q: "dit ___ nachtkastje (mooi)", opts: ["mooie", "mooi"], a: 0, ex: "dit 뒤 → -e." },
      { q: "geen ___ gordijn (mooi)", opts: ["mooi", "mooie"], a: 0, ex: "geen + het gordijn(하나) → een과 같아요, -e 없음." },
      { q: "□ (정사각형) 모양은?", opts: ["vierkant", "rechthoekig", "rond", "ovaal"], a: 0, ex: "vierkant = 정사각형의." },
      { q: "▭ (직사각형) 모양은?", opts: ["rechthoekig", "vierkant", "ovaal", "rond"], a: 0, ex: "rechthoekig = 직사각형의." },
      { q: "⬭ (타원) 모양은?", opts: ["ovaal", "rond", "vierkant", "rechthoekig"], a: 0, ex: "ovaal = 타원형의." },
      { q: "een ___ tafel (rond)", opts: ["ronde", "rond", "rondde"], a: 0, ex: "de tafel → ronde." },
      { q: "een ___ tapijt (vierkant)", opts: ["vierkant", "vierkante"], a: 0, ex: "een + het tapijt → -e 없음." }
    ],
    fill: [
      { q: "Er staat een ___ sofa. <span class='muted'>(stoffen)</span>", a: ["stoffen"], hint: "재질", ex: "그대로." },
      { q: "Er staat ook een ___ zetel. <span class='muted'>(leren)</span>", a: ["leren", "lederen"], hint: "재질", ex: "그대로." },
      { q: "Er staan twee kasten: een ___ en een lage. <span class='muted'>(hoog)</span>", a: ["hoge"], hint: "de kast", ex: "hoge." },
      { q: "Er ligt een ___ tapijt in de woonkamer. <span class='muted'>(dik)</span>", a: ["dik"], hint: "een + het", ex: "-e 없음." },
      { q: "een ___ fiets <span class='muted'>(kapot)</span>", a: ["kapotte"], hint: "t 두 번", ex: "kapotte." },
      { q: "Er hangt een ___ spiegel boven het bed. <span class='muted'>(ovaal)</span>", a: ["ovale"], hint: "aa → a", ex: "ovale." },
      { q: "Er staan ___ zetels. <span class='muted'>(rood)</span>", a: ["rode"], hint: "oo → o", ex: "rode." },
      { q: "het ___ tapijt <span class='muted'>(effen)</span>", a: ["effen"], hint: "-en으로 끝남", ex: "그대로." },
      { q: "een ___ kleerkast <span class='muted'>(groot)</span>", a: ["grote"], hint: "de kleerkast", ex: "grote." },
      { q: "De stoelen zijn ___. <span class='muted'>(zwart)</span>", a: ["zwart"], hint: "zijn 뒤", ex: "그대로." },
      { q: "een ___ zetel <span class='muted'>(roze)</span>", a: ["roze"], hint: "-e로 끝남", ex: "그대로." },
      { q: "Er hangt een kleine, ___ spiegel. <span class='muted'>(vierkant)</span>", a: ["vierkante"], hint: "de spiegel", ex: "vierkante." },
      { q: "Je kan geen ___ kleren brengen. <span class='muted'>(vuil)</span>", a: ["vuile"], hint: "복수", ex: "vuile." },
      { q: "een ___ bed <span class='muted'>(ijzeren)</span>", a: ["ijzeren"], hint: "재질", ex: "그대로." },
      { q: "De babykamer is mijn ___ kamer. <span class='muted'>(favoriet)</span>", a: ["favoriete"], hint: "mijn + …", ex: "favoriete." },
      { q: "De salontafel is ___. <span class='muted'>(원형)</span>", a: ["rond"], hint: "zijn 뒤", ex: "그대로." },
      { q: "een ___ spiegel <span class='muted'>(타원형, ovaal)</span>", a: ["ovale"], hint: "aa → a", ex: "ovale." },
      { q: "een ___ salontafel <span class='muted'>(정사각형, vierkant)</span>", a: ["vierkante"], hint: "de salontafel", ex: "vierkante." },
      { q: "het ___ tapijt <span class='muted'>(직사각형, rechthoekig)</span>", a: ["rechthoekige"], hint: "het + …", ex: "rechthoekige." },
      { q: "Welke ___ heeft de tafel? <span class='muted'>(모양)</span>", a: ["vorm"], hint: "de v…", ex: "de vorm." }
    ],
    order: [
      { ko: "나무 침대를 샀어요.", a: ["Ik heb een houten bed gekocht."], ex: "houten 그대로." },
      { ko: "소파 앞에 유리 테이블이 있어요. (Voor de sofa로 시작)", a: ["Voor de sofa staat een glazen salontafel."], ex: "glazen 그대로." },
      { ko: "침대 옆에 키 큰 하얀 서랍장이 있어요.", a: ["Er staat een hoge, witte ladekast naast het bed."], ex: "de ladekast → hoge, witte." },
      { ko: "침대 옆에 하얀 직사각형 카펫이 있어요. (Naast het bed로 시작)", a: ["Naast het bed ligt een wit, rechthoekig tapijt."], ex: "een + het tapijt → -e 없음." },
      { ko: "장 위쪽에 작은 정사각형 거울이 걸려 있어요.", a: ["Er hangt een kleine, vierkante spiegel boven de kast."], ex: "de spiegel → kleine, vierkante." },
      { ko: "무늬 없는 짙은 파란색 커튼이 걸려 있어요.", a: ["Er hangen effen donkerblauwe gordijnen."], ex: "effen 그대로, donkerblauwe." },
      { ko: "거실은 크고 햇볕이 잘 들어요.", a: ["De woonkamer is groot en zonnig."], ex: "zijn 뒤 그대로." },
      { ko: "소파 위에 파란 쿠션이 하나 있어요.", a: ["Er ligt een blauw kussen op de sofa."], ex: "een + het kussen → blauw." },
      { ko: "테라스에 플라스틱 의자들이 있어요.", a: ["Er staan plastic stoelen op het terras."], ex: "plastic 그대로." },
      { ko: "큰 나무 옷장이 벽에 붙어 있어요.", a: ["Er staat een grote houten kleerkast tegen de muur."], ex: "grote + houten." },
      { ko: "고장 난 외투는 버려야 해요.", a: ["Een kapotte jas moet je weggooien."], ex: "kapotte (t 두 번)." },
      { ko: "아기 방이 제가 제일 좋아하는 방이에요.", a: ["De babykamer is mijn favoriete kamer."], ex: "mijn favoriete." },
      { ko: "저는 둥근 탁자를 원해요.", a: ["Ik wil een ronde tafel."], ex: "de tafel → ronde." },
      { ko: "그 카펫은 정사각형이에요.", a: ["Het tapijt is vierkant."], ex: "zijn 뒤 → 그대로." },
      { ko: "타원형 거울이 하나 걸려 있어요.", a: ["Er hangt een ovale spiegel."], ex: "ovale." },
      { ko: "직사각형 카펫이 하나 깔려 있어요.", a: ["Er ligt een rechthoekig tapijt."], ex: "een + het tapijt → rechthoekig." }
    ]
  },

  /* ------------------------------------------------------- 24 */
  {
    id: 24, deel: 5,
    ko: "zetten · leggen · hangen + 명령문 · moeten · mogen",
    nl: "Waar moet ik de lamp zetten? Imperatief en moeten / mogen",
    emoji: "klok",
    easy: "물건을 <b>놓는 동작</b>은 <b>zetten</b>(세워 놓다), <b>leggen</b>(눕혀 놓다), <b>hangen</b>(걸다)이에요. 지시할 때는 <b>명령문</b>(어간만: Zet! Leg! Hang!)이나 <b>moeten</b>(~해야 해요)을 써요.",
    why: "이사하는 날 '조명 어디에 둘까요?', '카펫은 침실에 깔아 주세요', 병원 안내문의 '정기적으로 세탁하세요'처럼 부탁·지시·규칙은 모두 이 문형이에요.",
    terms: [
      ["동작 동사 / 상태 동사", "zetten(놓다) → 그 결과 staan(서 있다). '하는 것'과 '있는 것'이 다른 단어예요."],
      ["명령문 (imperatief)", "지시·부탁하는 문장. Zet de plant naast de zetel!"],
      ["어간 (stam)", "ik형과 같은 모양. zetten → zet, leggen → leg"],
      ["조동사", "moeten, mogen처럼 다른 동사원형과 함께 쓰는 동사. 동사원형은 문장 끝"]
    ],
    steps: [
      {
        title: "1단계. 놓는 동작 → 있는 상태",
        body: "<b>zetten</b> (세워 놓다) → 그러면 <b>staan</b>: <span class='nl'>Ik zet de lamp op de kast. Nu staat de lamp op de kast.</span><br><b>leggen</b> (눕혀 놓다, 깔다) → 그러면 <b>liggen</b>: <span class='nl'>Ik leg het boek op de tafel. Nu ligt het boek op de tafel.</span><br><b>hangen</b> (걸다) → 그러면 <b>hangen</b>: <span class='nl'>Ik hang de klok aan de muur. Nu hangt de klok aan de muur.</span> (hangen은 둘 다 같아요)",
        visual: { type: "twobox",
          left: { title: "하다 (동작)", note: "누가 + 무엇을 + 어디에", items: [["Ik zet de lamp op de kast.", "조명을 장 위에 둬요."], ["Ik leg het tapijt in de slaapkamer.", "카펫을 침실에 깔아요."], ["Ik hang de klok aan de muur.", "시계를 벽에 걸어요.", "klok"]] },
          right: { title: "있다 (상태)", note: "무엇이 + 어디에", items: [["De lamp staat op de kast.", "조명이 장 위에 있어요."], ["Het tapijt ligt in de slaapkamer.", "카펫이 침실에 깔려 있어요."], ["De klok hangt aan de muur.", "시계가 벽에 걸려 있어요.", "klok"]] } },
        ex: [["Waar moet ik de lamp zetten?", "조명을 어디에 둬야 해요?"], ["Ik leg mijn telefoon op het nachtkastje.", "휴대폰을 협탁 위에 놓아요."], ["Dunia heeft het schilderij aan de muur gehangen.", "두니아가 그림을 벽에 걸었어요."]]
      },
      {
        title: "2단계. 명령문 = 어간(ik형)을 맨 앞에",
        body: "명령문은 <b>동사 어간</b>(= ik형)으로 시작해요. 주어(jij)는 말하지 않아요.<br><span class='nl'>zetten → <b>Zet</b> de lamp in de woonkamer!</span><br><span class='nl'>leggen → <b>Leg</b> het tapijt in de slaapkamer!</span><br><span class='nl'>hangen → <b>Hang</b> het gordijn in de badkamer!</span><br>안내문에서도 그대로: <span class='nl'><b>Was</b> de lakens regelmatig op 60 °C.</span> <span class='nl'><b>Spoel</b> de neus voor het slapengaan.</span> <span class='nl'><b>Gebruik</b> de spray maximaal 4 keer per dag.</span>",
        visual: { type: "blocks", caption: "명령문 = 동사(어간)가 1번", rows: [
          { words: ["Zet", "de plant", "naast de zetel!"], hl: [0], num: true, ko: "화분을 소파 옆에 두세요!" },
          { words: ["Was", "de lakens", "op 60 °C."], hl: [0], num: true, ko: "시트를 60도에서 빠세요." }
        ] },
        ex: [["Zet de plant naast de zetel!", "화분을 소파 옆에 두세요!"], ["Leg geen tapijten.", "카펫을 깔지 마세요."], ["Zet elke dag het raam tien minuten open!", "매일 창문을 10분 열어 두세요!"]]
      },
      {
        title: "3단계. '~하지 마세요'와 분리동사 명령문",
        body: "<b>geen</b>(een·관사 없는 명사 대신) 또는 <b>niet</b>을 넣어요: <span class='nl'>Leg <b>geen</b> tapijten.</span> <span class='nl'>Leg <b>niet</b> veel speelgoed in de kamer.</span> <span class='nl'>Zet de verwarming <b>niet</b> hoger dan 18 °C.</span><br>분리동사는 앞부분이 <b>문장 끝</b>으로: <span class='nl'>aanzetten → <b>Zet</b> de verwarming <b>aan</b>!</span> <span class='nl'>uitzetten → <b>Zet</b> de tv <b>uit</b>!</span> <span class='nl'>openzetten → <b>Zet</b> het raam <b>open</b>!</span><br>정중하게: <span class='nl'>Zet de lamp hier, alstublieft.</span> / <span class='nl'>Wil je de lamp hier zetten?</span>",
        visual: { type: "blocks", caption: "분리동사 명령문: 앞부분은 끝으로", rows: [
          { words: ["Zet", "de verwarming", "aan!"], hl: [0], hl2: [2], num: true, ko: "난방 켜세요!" },
          { words: ["Zet", "het raam", "tien minuten", "open!"], hl: [0], hl2: [3], num: true, ko: "창문을 10분 열어 두세요!" }
        ] },
        ex: [["Was knuffels elke maand op 60 °C.", "봉제인형은 매달 60도에서 빠세요."], ["Maak bij ernstige klachten een afspraak bij de dokter.", "증상이 심하면 병원 예약을 하세요."], ["Zet de verwarming niet hoger dan 18 °C.", "난방을 18도보다 높이지 마세요."]]
      },
      {
        title: "4단계. moeten + 동사원형 (~해야 해요)",
        body: "<span class='nl'>ik moet · jij moet · hij moet · wij/jullie/zij moeten</span><br><b>moeten</b>은 2번 자리, 진짜 동사는 <b>원형</b>으로 <b>문장 끝</b>에 가요.<br><span class='nl'>Wat <b>moet</b> ik met de plant <b>doen</b>?</span><br><span class='nl'>Ze <b>moeten</b> de verwarming lager <b>zetten</b>.</span><br>분리동사는 붙은 채로 끝에: <span class='nl'>Ik moet de verwarming <b>aanzetten</b>.</span>",
        visual: { type: "blocks", caption: "moeten(2) … 동사원형(끝)", rows: [
          { words: ["Waar", "moet", "ik", "de lamp", "zetten?"], hl: [1], hl2: [4], num: true, ko: "조명을 어디에 둬야 해요?" },
          { words: ["Ze", "moeten", "de verwarming", "lager", "zetten."], hl: [1], hl2: [4], num: true, ko: "난방 온도를 낮춰야 해요" }
        ] },
        ex: [["Een kapotte jas moet je weggooien.", "망가진 외투는 버려야 해요."], ["Hij moet dikwijls niezen.", "그는 재채기를 자주 해요(안 할 수가 없어요)."], ["Als Taro echt ziek is, moeten ze naar de dokter gaan.", "타로가 정말 아프면 병원에 가야 해요."]]
      },
      {
        title: "5단계. mogen + 동사원형 (~해도 돼요)",
        body: "<span class='nl'>ik mag · jij mag · hij mag · wij/jullie/zij mogen</span> — 어순은 moeten과 같아요.<br><b>moeten</b> = 꼭 해야 함 / <b>mogen</b> = 해도 됨 (허락)<br>안내문 읽기: <span class='nl'>Overdag <b>mag</b> je de spray ook <b>gebruiken</b>.</span> → 낮에도 써도 돼요. <span class='nl'>Gebruik de spray <b>maximaal</b> 4 keer per dag.</span> → 하루 4번<b>까지</b> 써도 돼요(4번 꼭 써야 하는 건 아니에요).<br><span class='nl'>Mag ik hier zitten?</span> 여기 앉아도 돼요?",
        visual: { type: "twobox",
          left: { title: "MOETEN", note: "해야 해요 (의무)", items: [["Ze moeten de verwarming lager zetten.", "난방 온도를 낮춰야 해요."], ["Je moet de lakens wassen.", "시트를 빨아야 해요."]] },
          right: { title: "MOGEN", note: "해도 돼요 (허락)", items: [["Ze mogen de spray 4 keer per dag gebruiken.", "스프레이를 하루 4번 써도 돼요."], ["Mag ik hier zitten?", "여기 앉아도 돼요?"]] } },
        ex: [["Ik mag hier zitten.", "저는 여기 앉아도 돼요."], ["Ze mogen de spray ook overdag gebruiken.", "낮에도 스프레이를 써도 돼요."], ["Je mag geen vuile kleren naar de kringwinkel brengen.", "더러운 옷은 중고 가게에 가져가면 안 돼요."]]
      },
      {
        title: "6단계. 이삿날 지시하기: Wat moet ik met … doen? — Zet … maar …",
        body: "이사 업체 직원(<span class='nl'>de verhuizer</span>)이 물어요: <span class='nl'>Wat moet ik met de lamp <b>doen</b>?</span> (doen은 맨 끝!)<br>대답은 명령문 + <b>maar</b>: <span class='nl'><b>Hang</b> de lamp <b>maar</b> in de slaapkamer.</span><br><b>maar</b>는 여기서 '하지만'이 아니라 명령을 <b>부드럽게</b> 하는 말이에요 ('~하시면 돼요'). 위치: 동사 + 물건 + <b>maar</b> + 장소.<br>• 세워 두는 것 → <b>Zet</b>: <span class='nl'>Zet de sofa maar naast het raam.</span><br>• 눕히거나 까는 것 → <b>Leg</b>: <span class='nl'>Leg de matras maar op het bed.</span><br>• 거는 것 → <b>Hang</b>: <span class='nl'>Hang de jas maar aan de kapstok.</span><br>조명은 매달면 <span class='nl'>Hang de lamp</span>, 바닥에 세우면 <span class='nl'>Zet de lamp</span>.",
        visual: { type: "blocks", caption: "명령(1) + 물건 + maar + 장소", rows: [
          { words: ["Zet", "de koffer", "maar", "in de hal."], hl: [0], hl2: [2], num: true, ko: "캐리어는 현관에 두시면 돼요" },
          { words: ["Leg", "de handdoeken", "maar", "in de badkamer."], hl: [0], hl2: [2], num: true, ko: "수건은 욕실에 놓으시면 돼요" }
        ] },
        ex: [["Wat moet ik met de handdoeken doen? — Leg de handdoeken maar in de badkamer.", "수건은 어떻게 할까요? — 욕실에 놓으세요."], ["Wat moet ik met de vaas doen? — Zet de vaas maar op de kast.", "꽃병은 어떻게 할까요? — 장 위에 두세요."], ["Hang de gordijnen maar in de keuken.", "커튼은 부엌에 다세요."], ["Zet de sofa maar naast het raam. → De sofa staat naast het raam.", "소파를 창문 옆에 두세요. → 소파가 창문 옆에 있어요."]]
      }
    ],
    mistakes: [
      "<span class='nl'>Het boek <s>zet</s> op de tafel</span> ✘ → <span class='nl'>Het boek <b>ligt</b> op de tafel</span> ✔ '있다'(상태)는 liggen. leggen/zetten은 누가 '놓는' 동작.",
      "<span class='nl'><s>Zetten</s> de lamp in de woonkamer!</span> ✘ → <span class='nl'><b>Zet</b> de lamp in de woonkamer!</span> ✔ 명령문은 어간.",
      "<span class='nl'>Ik moet de lamp <s>zet</s></span> ✘ → <span class='nl'>Ik moet de lamp <b>zetten</b></span> ✔ moeten 뒤는 동사원형.",
      "<span class='nl'>Je <s>moet</s> de spray 4 keer per dag gebruiken</span>은 안내문과 뜻이 달라요: 안내문은 '최대 4번 <b>써도 돼요</b>' = <span class='nl'>mogen</span>.",
      "<span class='nl'>Zet de verwarming <s>aanzet</s>!</span> ✘ → <span class='nl'><b>Zet</b> de verwarming <b>aan</b>!</span> ✔",
      "<span class='nl'>De kussens <s>linggen</s> in de sofa</span> ✘ → <span class='nl'>De kussens <b>liggen</b> in de sofa</span> ✔ (교재에 쓰신 철자)",
      "<span class='nl'><s>Leg</s> de boeken maar in de boekenkast</span> → 책장에 세워 꽂으면 <span class='nl'><b>Zet</b> de boeken maar in de boekenkast</span> ✔"
    ],
    rules: [
      "zetten → staan / leggen → liggen / hangen → hangen",
      "명령문 = 어간(ik형)이 맨 앞: Zet! Leg! Hang! Was! Spoel!",
      "부정 명령: Leg geen … / Zet … niet …",
      "moeten / mogen (2번) + 동사원형 (끝)",
      "moeten = 해야 함, mogen = 해도 됨",
      "부드러운 지시: Zet / Leg / Hang + 물건 + maar + 장소"
    ],
    table: { head: ["동사원형", "명령문", "moeten + …", "결과 (상태)"], rows: [
      ["zetten", "Zet de lamp op de kast!", "Ik moet de lamp op de kast zetten.", "De lamp staat op de kast."],
      ["leggen", "Leg het tapijt in de slaapkamer!", "Ik moet het tapijt in de slaapkamer leggen.", "Het tapijt ligt in de slaapkamer."],
      ["hangen", "Hang het gordijn in de badkamer!", "Ik moet het gordijn in de badkamer hangen.", "Het gordijn hangt in de badkamer."],
      ["aanzetten", "Zet de verwarming aan!", "Ik moet de verwarming aanzetten.", "De verwarming staat aan."]
    ] },
    examples: [
      ["Zet de lamp in de woonkamer!", "조명을 거실에 두세요!"],
      ["Leg het tapijt in de slaapkamer!", "카펫을 침실에 까세요!"],
      ["Hang het gordijn in de badkamer!", "커튼을 욕실에 거세요!"],
      ["Spoel voor het slapengaan de neus van je kind met een zoutoplossing.", "자기 전에 아이 코를 식염수로 헹구세요."],
      ["Wat moet ik met de plant doen?", "화분은 어떻게 해야 해요?"],
      ["Overdag mag je de spray ook gebruiken.", "낮에도 스프레이를 써도 돼요."]
    ],
    tip: "'놓다'를 말하려면 먼저 물건이 '설까, 누울까, 걸릴까?'를 생각하세요: 서면 zetten, 누우면 leggen, 걸리면 hangen.",
    mc: [
      { q: "Waar moet ik de lamp ___? (스탠드를 세워 둘 곳)", opts: ["zetten", "leggen", "staan"], a: 0, ex: "세워 놓는 동작 → zetten." },
      { q: "___ het tapijt in de slaapkamer! (깔다)", opts: ["Leg", "Zet", "Ligt"], a: 0, ex: "카펫을 까는 동작 → leggen, 명령문은 Leg." },
      { q: "___ het gordijn in de badkamer!", opts: ["Hang", "Hangt", "Hangen"], a: 0, ex: "명령문 = 어간 → Hang." },
      { q: "Ik zet de lamp op de kast. Nu ___ de lamp op de kast.", opts: ["staat", "zet", "ligt"], a: 0, ex: "zetten의 결과 → staan." },
      { q: "Ik leg het boek op de tafel. Nu ___ het boek op de tafel.", opts: ["ligt", "legt", "staat"], a: 0, ex: "leggen의 결과 → liggen." },
      { q: "___ de lakens regelmatig op 60 °C.", opts: ["Was", "Wassen", "Wast"], a: 0, ex: "wassen의 어간 → Was." },
      { q: "___ voor het slapengaan de neus. (spoelen)", opts: ["Spoel", "Spoelt", "Spoelen"], a: 0, ex: "spoelen → Spoel." },
      { q: "Wat moet ik met de plant ___?", opts: ["doen", "doe", "doet"], a: 0, ex: "moeten + 동사원형(끝)." },
      { q: "Ze ___ de verwarming lager zetten. (zij 복수)", opts: ["moeten", "moet", "moetten"], a: 0, ex: "zij(복수) → moeten." },
      { q: "안내문 '하루 최대 4번 사용'과 같은 뜻은?", opts: ["Ze mogen de spray 4 keer per dag gebruiken.", "Ze moeten de spray 4 keer per dag gebruiken.", "Ze mogen de spray alleen 's avonds gebruiken."], a: 0, ex: "maximaal = 그만큼까지 해도 됨 → mogen." },
      { q: "난방 켜세요! (aanzetten)", opts: ["Zet de verwarming aan!", "Aanzet de verwarming!", "Zet aan de verwarming!"], a: 0, ex: "분리동사: Zet … aan!" },
      { q: "카펫을 깔지 마세요.", opts: ["Leg geen tapijten.", "Leg niet tapijten.", "Geen leg tapijten."], a: 0, ex: "관사 없는 명사 부정 → geen." },
      { q: "___ ik hier zitten? (해도 돼요?)", opts: ["Mag", "Moet", "Mogen"], a: 0, ex: "허락 + ik → Mag ik …?" },
      { q: "Dunia heeft het schilderij aan de muur ___.", opts: ["gehangen", "gehangd", "gehangt"], a: 0, ex: "hangen → gehangen (불규칙, -en)." },
      { q: "Ik moet de verwarming ___. (켜다)", opts: ["aanzetten", "zet aan", "aan zet"], a: 0, ex: "moeten 뒤에는 분리동사도 붙은 원형으로 끝에." },
      { q: "Wat moet ik met de lamp ___?", opts: ["doen", "doe", "gedaan"], a: 0, ex: "moet … doen (동사원형 끝)." },
      { q: "___ de jas maar aan de kapstok.", opts: ["Hang", "Zet", "Leg"], a: 0, ex: "외투는 걸어요 → Hang." },
      { q: "___ de matras maar op het bed.", opts: ["Leg", "Zet", "Hang"], a: 0, ex: "매트리스는 눕혀 놓아요 → Leg." },
      { q: "___ de boeken maar in de lage boekenkast.", opts: ["Zet", "Leg", "Hang"], a: 0, ex: "책장에 세워 꽂아요 → Zet (교재에서 Leg → Zet로 고치셨죠)." },
      { q: "'Zet de koffer maar in de hal.'에서 maar의 뜻은?", opts: ["명령을 부드럽게 (~하시면 돼요)", "하지만", "오직"], a: 0, ex: "명령문 속 maar = 부드럽게." }
    ],
    fill: [
      { q: "___ de lamp in de woonkamer! <span class='muted'>(zetten)</span>", a: ["Zet"], hint: "어간", ex: "Zet." },
      { q: "___ het tapijt in de slaapkamer! <span class='muted'>(leggen)</span>", a: ["Leg"], hint: "어간", ex: "Leg." },
      { q: "___ het gordijn in de badkamer! <span class='muted'>(hangen)</span>", a: ["Hang"], hint: "어간", ex: "Hang." },
      { q: "___ de plant naast de zetel! <span class='muted'>(zetten)</span>", a: ["Zet"], hint: "어간", ex: "Zet." },
      { q: "___ de spray maximaal 4 keer per dag. <span class='muted'>(gebruiken)</span>", a: ["Gebruik"], hint: "어간", ex: "Gebruik." },
      { q: "___ knuffels elke maand op 60 °C. <span class='muted'>(wassen)</span>", a: ["Was"], hint: "어간 (s 하나)", ex: "Was." },
      { q: "Zet de verwarming ___ hoger dan 18 °C. <span class='muted'>(~하지 마세요)</span>", a: ["niet"], hint: "n…", ex: "niet hoger." },
      { q: "Leg ___ tapijten. <span class='muted'>(깔지 마세요)</span>", a: ["geen"], hint: "g…", ex: "geen tapijten." },
      { q: "Wat ___ ik met de plant doen? <span class='muted'>(moeten)</span>", a: ["moet"], hint: "ik", ex: "ik moet." },
      { q: "Overdag ___ je de spray ook gebruiken. <span class='muted'>(mogen)</span>", a: ["mag"], hint: "je", ex: "je mag." },
      { q: "Ik zet de lamp op de kast. Nu ___ de lamp op de kast.", a: ["staat"], hint: "상태", ex: "zetten → staat." },
      { q: "Ik leg mijn telefoon op het bed. Nu ___ mijn telefoon op het bed.", a: ["ligt"], hint: "상태", ex: "leggen → ligt." },
      { q: "Zet het raam tien minuten ___! <span class='muted'>(열어 두다: openzetten)</span>", a: ["open"], hint: "분리 앞부분", ex: "Zet … open!" },
      { q: "Ze moeten de verwarming lager ___. <span class='muted'>(zetten)</span>", a: ["zetten"], hint: "동사원형", ex: "moeten … zetten." },
      { q: "'s Avonds ___ ik de verwarming lager. <span class='muted'>(zetten)</span>", a: ["zet"], hint: "도치: 동사 2번", ex: "'s Avonds zet ik …" },
      { q: "Zet de sofa maar naast het raam. → De sofa ___ naast het raam.", a: ["staat"], hint: "결과 (상태)", ex: "zetten → staat." },
      { q: "Leg het tapijt maar onder de tafel. → Het tapijt ___ onder de tafel.", a: ["ligt"], hint: "결과", ex: "leggen → ligt." },
      { q: "Hang de grijze gordijnen maar in de woonkamer. → De grijze gordijnen ___ in de woonkamer.", a: ["hangen"], hint: "결과, 복수", ex: "hangen (복수)." },
      { q: "Leg de kussens maar in de sofa. → De kussens ___ in de sofa.", a: ["liggen"], hint: "결과, 복수", ex: "liggen (linggen ✘)." },
      { q: "Zet de tafel en de stoel maar in de eetkamer. → De tafel en de stoel ___ in de eetkamer.", a: ["staan"], hint: "결과, 두 개", ex: "staan." }
    ],
    order: [
      { ko: "조명을 어디에 둬야 해요?", a: ["Waar moet ik de lamp zetten?"], ex: "Waar + moet + ik + … + zetten." },
      { ko: "화분을 소파 옆에 두세요!", a: ["Zet de plant naast de zetel!"], ex: "명령문: Zet …" },
      { ko: "카펫을 침실에 까세요!", a: ["Leg het tapijt in de slaapkamer!"], ex: "Leg …" },
      { ko: "커튼을 욕실에 거세요!", a: ["Hang het gordijn in de badkamer!"], ex: "Hang …" },
      { ko: "시트를 정기적으로 60도에서 빠세요.", a: ["Was de lakens regelmatig op 60 graden."], ex: "Was …" },
      { ko: "카펫을 깔지 마세요.", a: ["Leg geen tapijten."], ex: "geen." },
      { ko: "난방을 18도보다 높이지 마세요.", a: ["Zet de verwarming niet hoger dan 18 graden."], ex: "niet hoger dan." },
      { ko: "매일 창문을 10분 열어 두세요!", a: ["Zet elke dag het raam tien minuten open!", "Zet het raam elke dag tien minuten open!"], ex: "Zet … open!" },
      { ko: "그들은 난방 온도를 낮춰야 해요.", a: ["Ze moeten de verwarming lager zetten."], ex: "moeten … zetten." },
      { ko: "낮에도 스프레이를 써도 돼요. (Overdag로 시작)", a: ["Overdag mag je de spray ook gebruiken."], ex: "Overdag + mag + je + … + gebruiken." },
      { ko: "여기 앉아도 돼요?", a: ["Mag ik hier zitten?"], ex: "Mag ik …?" },
      { ko: "화분은 어떻게 해야 해요?", a: ["Wat moet ik met de plant doen?"], ex: "Wat moet ik … doen?" },
      { ko: "캐리어는 현관에 두시면 돼요.", a: ["Zet de koffer maar in de hal."], ex: "Zet … maar …" },
      { ko: "수건은 욕실에 놓으시면 돼요.", a: ["Leg de handdoeken maar in de badkamer."], ex: "Leg … maar …" },
      { ko: "코트는 옷걸이에 걸어 두시면 돼요.", a: ["Hang de jas maar aan de kapstok."], ex: "Hang … maar …" },
      { ko: "조명은 어떻게 할까요?", a: ["Wat moet ik met de lamp doen?"], ex: "doen 맨 끝." }
    ]
  },

  /* ------------------------------------------------------- 25 */
  {
    id: 25, deel: 5,
    ko: "완료형 복습: 그 방에서 뭐 했어요?",
    nl: "Perfectumtraining: wie is in welke kamer geweest?",
    emoji: "telefoon",
    easy: "어제 한 일은 <b>hebben/zijn + 과거분사</b>(현재완료)로 말해요. 이번에는 집 안에서 하는 일(놓다, 걸다, 샤워하다, 자다)과 <b>zijn</b>을 쓰는 동사(vallen, terugreizen, 목적지 있는 rijden)를 연습해요.",
    why: "'어제 뭐 했어요?', '주말 어땠어요?'에 대답하는 문장은 거의 다 현재완료예요. 수업 시작마다 듣는 질문이기도 해요.",
    terms: [
      ["현재완료 (perfectum)", "이미 일어난 일: hebben/zijn + 과거분사. Ik heb gedoucht."],
      ["과거분사 (participium)", "ge + 어간 + t/d (규칙) 또는 외워야 하는 모양 (불규칙)"],
      ["어간 (stam)", "ik형. zetten → zet, leggen → leg"]
    ],
    steps: [
      {
        title: "1단계. 규칙 과거분사: ge + 어간 + t / d",
        body: "어간 = ik형이에요. 동사원형에서 -en 앞 글자가 <b>soft ketchup</b>(s, f, t, k, ch, p)에 있으면 <b>-t</b>, 없으면 <b>-d</b>.<br><span class='nl'>zetten → ge + zet + (t) → <b>gezet</b></span> (t가 이미 있어서 하나만)<br><span class='nl'>leggen → ge + leg + d → <b>gelegd</b></span><br><span class='nl'>douchen → <b>gedoucht</b></span> (ch), <span class='nl'>poetsen → <b>gepoetst</b></span> (s), <span class='nl'>spoelen → <b>gespoeld</b></span>, <span class='nl'>duren → <b>geduurd</b></span>",
        visual: { type: "softketchup" },
        ex: [["Ik heb de lamp op de kast gezet.", "조명을 장 위에 뒀어요."], ["Ik heb het tapijt in de slaapkamer gelegd.", "카펫을 침실에 깔았어요."], ["Ik heb gedoucht.", "샤워했어요."]]
      },
      {
        title: "2단계. 위치 동사의 과거분사는 꼭 외우기",
        body: "<span class='nl'>hangen → <b>gehangen</b></span> (불규칙: -en으로 끝나요)<br><span class='nl'>staan → <b>gestaan</b></span> · <span class='nl'>liggen → <b>gelegen</b></span> · <span class='nl'>zitten → <b>gezeten</b></span> (gezetten ✘)<br>헷갈리는 짝: <span class='nl'>zetten → <b>gezet</b></span>(놓았다) ↔ <span class='nl'>zitten → <b>gezeten</b></span>(앉아 있었다) / <span class='nl'>leggen → <b>gelegd</b></span>(놓았다) ↔ <span class='nl'>liggen → <b>gelegen</b></span>(누워 있었다)",
        visual: { type: "twobox",
          left: { title: "놓았다 (동작)", note: "규칙", items: [["zetten → gezet", "세워 놓았다"], ["leggen → gelegd", "눕혀 놓았다"], ["hangen → gehangen", "걸었다", "klok"]] },
          right: { title: "있었다 (상태)", note: "불규칙", items: [["staan → gestaan", "서 있었다"], ["liggen → gelegen", "누워 있었다", "bed"], ["zitten → gezeten", "앉아 있었다"]] } },
        ex: [["Dunia heeft het schilderij aan de muur gehangen.", "두니아가 그림을 벽에 걸었어요."], ["Ik heb de hele dag in bed gelegen.", "하루 종일 침대에 누워 있었어요."], ["Ik heb op de sofa gezeten.", "소파에 앉아 있었어요."]]
      },
      {
        title: "3단계. 방에서 한 일 말하기",
        body: "교재 문제: <span class='nl'>Wie is in welke kamer geweest? Wat hebben ze daar gedaan?</span><br>• 욕실: <span class='nl'>Ik heb een douche <b>genomen</b>.</span> (nemen → genomen) / <span class='nl'>Ik heb mijn tanden <b>gepoetst</b>.</span><br>• 침실: <span class='nl'>Ik heb <b>geslapen</b>.</span> (slapen → geslapen, p 하나!) / <span class='nl'>Ik heb op mijn telefoon <b>gekeken</b>.</span> (kijken → gekeken)<br>• 다른 사람: <span class='nl'>Lisa <b>heeft</b> in de badkamer <b>gedoucht</b>.</span>",
        visual: { type: "blocks", caption: "heb/heeft(2) … 과거분사(끝)", rows: [
          { words: ["Ik", "heb", "een douche", "genomen."], hl: [1], hl2: [3], num: true, ko: "샤워했어요" },
          { words: ["Gisterochtend", "heb", "ik", "tot 11 uur", "geslapen."], hl: [1], hl2: [4], num: true, ko: "어제 아침에 11시까지 잤어요" }
        ] },
        ex: [["Ik heb mijn tanden gepoetst.", "이를 닦았어요."], ["Ik heb op mijn telefoon gekeken.", "휴대폰을 봤어요."], ["Gisterochtend heb ik tot 11 uur geslapen.", "어제 아침에는 11시까지 잤어요."]]
      },
      {
        title: "4단계. zijn을 쓰는 경우: 장소 이동 · 상태 변화",
        body: "<span class='nl'>vallen → Alex <b>is</b> gisteren van de trap <b>gevallen</b>.</span> (떨어졌어요)<br><span class='nl'>opstaan → Ik <b>ben</b> om 7 uur <b>opgestaan</b>.</span> (일어났어요)<br><span class='nl'>terugreizen → Ze <b>zijn</b> met de auto <b>teruggereisd</b>.</span> (돌아왔어요)<br><b>rijden</b>은 둘 다 돼요: 방식만 말하면 <b>hebben</b> — <span class='nl'>Ik <b>heb</b> met de auto gereden.</span> / 목적지(naar …)가 있으면 <b>zijn</b> — <span class='nl'>Ik <b>ben</b> van Antwerpen naar Leuven gereden.</span>",
        visual: { type: "twobox",
          left: { title: "HEBBEN", note: "대부분 · 방식만", items: [["Ik heb met de auto gereden.", "차를 운전했어요.", "auto"], ["Ik heb gedoucht.", "샤워했어요."]] },
          right: { title: "ZIJN", note: "이동 · 상태 변화 · 목적지", items: [["Ik ben naar Leuven gereden.", "차로 루벤에 갔어요.", "auto"], ["Alex is van de trap gevallen.", "알렉스가 계단에서 떨어졌어요."]] } },
        ex: [["Daarmee zijn ze bijna 3.200 km ver gereden.", "그걸 타고 거의 3,200km를 갔어요."], ["Ik ben gisteren vroeg opgestaan.", "어제 일찍 일어났어요."], ["Ze zijn met de trein teruggereisd.", "그들은 기차로 돌아왔어요."]]
      },
      {
        title: "5단계. 분리동사와 be- 동사",
        body: "분리동사: 앞부분 + <b>ge</b> + 나머지 — <span class='nl'>ophalen → op<b>ge</b>haald</span>, <span class='nl'>aanzetten → aan<b>ge</b>zet</span>, <span class='nl'>uitnodigen → uit<b>ge</b>nodigd</span>, <span class='nl'>terugreizen → terug<b>ge</b>reisd</span>, <span class='nl'>meegeven → mee<b>ge</b>geven</span><br><b>be-, ver-, ge-, ont-</b>로 시작하면 ge- 없음: <span class='nl'>betalen → betaald</span>, <span class='nl'>beschrijven → beschreven</span>, <span class='nl'>gebruiken → gebruikt</span>, <span class='nl'>vertellen → verteld</span><br>단순과거도 하나: <span class='nl'>duren → duurde</span>, <span class='nl'>leven → leefde</span> (<span class='nl'>Milo leefde nog.</span> 밀로는 아직 살아 있었어요)",
        visual: { type: "formula", parts: ["aan", "+", "ge", "+", "zet"], result: "aangezet", caption: "Ik heb de verwarming aangezet." },
        ex: [["De dokter heeft een folder meegegeven.", "의사가 안내문을 줬어요."], ["Ik heb de verwarming aangezet.", "난방을 켰어요."], ["Ik heb mijn vrienden uitgenodigd.", "친구들을 초대했어요."]]
      },
      {
        title: "6단계. 어디에 뒀어요? Ik heb + 물건 + 장소 + gezet / gelegd / gehangen",
        body: "교재 문제: <span class='nl'>Wat hebben de verhuizers gisteren gedaan?</span> / <span class='nl'>Waar heb je de tafel gezet?</span><br>순서: 주어 + <b>heb/heeft/hebben</b> + 물건 + 장소 + <b>과거분사</b>(맨 끝).<br><span class='nl'>Hij <b>heeft</b> het schilderij aan de muur in de woonkamer <b>gehangen</b>.</span><br><span class='nl'>Ze <b>hebben</b> de matras op het bed <b>gelegd</b>.</span><br><span class='nl'>Zij <b>hebben</b> de sofa naast het raam <b>gezet</b>.</span><br>주어 확인: ik heb · hij/zij heeft · ze/zij hebben (zij는 단수·복수 둘 다 → 동사로 구별).<br>시간을 앞에 두면 도치: <span class='nl'>Vorige week <b>heb ik</b> de sofa naast het raam gezet.</span><br>상태 동사 staan/liggen은 이 문형에 안 써요 (놓은 '동작'이니까 zetten/leggen/hangen).",
        visual: { type: "blocks", caption: "heeft(2) … 물건 … 장소 … 과거분사(끝)", rows: [
          { words: ["Zij", "heeft", "de handdoeken", "in de hoge kast", "gelegd."], hl: [1], hl2: [4], num: true, ko: "그녀는 수건을 키 큰 장에 넣었어요" },
          { words: ["Vorige week", "heb", "ik", "de sofa", "naast het raam", "gezet."], hl: [1], hl2: [5], num: true, ko: "지난주에 소파를 창문 옆에 뒀어요" }
        ] },
        ex: [["Hij heeft de boeken in de boekenkast gezet.", "그는 책을 책장에 꽂았어요."], ["Zij heeft de grijze gordijnen in de woonkamer gehangen.", "그녀는 거실에 회색 커튼을 달았어요."], ["Ik heb de spiegel boven de wastafel gehangen.", "세면대 위쪽에 거울을 달았어요."], ["Ik heb de deurmat voor de voordeur gelegd.", "현관문 앞에 매트를 깔았어요."]]
      }
    ],
    mistakes: [
      "<span class='nl'>Ik heb <s>geslappen</s></span> ✘ → <span class='nl'>Ik heb <b>geslapen</b></span> ✔ (교재에 쓰신 것) slapen의 p는 하나.",
      "<span class='nl'>Ik heb op de sofa <s>gezetten</s></span> ✘ → <span class='nl'><b>gezeten</b></span> ✔ zitten → gezeten.",
      "<span class='nl'>Ik heb een douche <s>nemen</s></span> ✘ → <span class='nl'>Ik heb een douche <b>genomen</b></span> ✔ 과거분사로.",
      "<span class='nl'>Alex <s>heeft</s> van de trap gevallen</span> ✘ → <span class='nl'>Alex <b>is</b> van de trap gevallen</span> ✔ vallen은 zijn.",
      "<span class='nl'>Ik heb het schilderij <s>gehangd</s></span> ✘ → <span class='nl'><b>gehangen</b></span> ✔"
    ],
    rules: [
      "현재완료 = hebben/zijn (2번) + 과거분사 (끝)",
      "규칙: ge + 어간 + t/d (soft ketchup → t)",
      "외우기: hangen → gehangen, liggen → gelegen, zitten → gezeten, staan → gestaan",
      "zijn: vallen, opstaan, terugreizen, (목적지 있는) rijden",
      "분리동사: op-ge-haald / be-·ver-·ge-: ge- 없음",
      "어디에 뒀어요? Ik heb + 물건 + 장소 + gezet/gelegd/gehangen"
    ],
    table: { head: ["동사원형", "과거분사", "현재완료 (ik)", "뜻"], rows: [
      ["zetten", "gezet", "ik heb … gezet", "놓았다"],
      ["leggen", "gelegd", "ik heb … gelegd", "눕혀 놓았다"],
      ["hangen", "gehangen", "ik heb … gehangen", "걸었다"],
      ["zitten", "gezeten", "ik heb … gezeten", "앉아 있었다"],
      ["liggen", "gelegen", "ik heb … gelegen", "누워 있었다"],
      ["douchen", "gedoucht", "ik heb gedoucht", "샤워했다"],
      ["slapen", "geslapen", "ik heb geslapen", "잤다"],
      ["vallen", "gevallen", "ik ben gevallen", "떨어졌다, 넘어졌다"],
      ["rijden", "gereden", "ik heb / ben gereden", "운전했다 / 차로 갔다"],
      ["terugreizen", "teruggereisd", "ik ben teruggereisd", "돌아왔다"]
    ] },
    examples: [
      ["Ik heb een douche genomen.", "샤워했어요."],
      ["Ik heb mijn tanden gepoetst.", "이를 닦았어요."],
      ["Dunia heeft het schilderij aan de muur gehangen.", "두니아가 그림을 벽에 걸었어요."],
      ["Alex is gisteren van de trap gevallen.", "알렉스가 어제 계단에서 떨어졌어요."],
      ["Ik ben van Antwerpen naar Leuven gereden.", "앤트워프에서 루벤까지 차로 갔어요."],
      ["De reis heeft drie weken geduurd.", "여행은 3주 걸렸어요."]
    ],
    tip: "zetten(gezet) / zitten(gezeten), leggen(gelegd) / liggen(gelegen): 놓은 건 짧게, 있었던 건 길게!",
    drill: "#perfectum",
    mc: [
      { q: "zetten → 과거분사", opts: ["gezet", "gezett", "gezeten"], a: 0, ex: "ge + zet, t가 이미 있어서 gezet." },
      { q: "leggen → 과거분사", opts: ["gelegd", "gelegt", "gelegen"], a: 0, ex: "g는 soft ketchup에 없음 → -d: gelegd." },
      { q: "hangen → 과거분사", opts: ["gehangen", "gehangd", "gehangt"], a: 0, ex: "불규칙 → gehangen." },
      { q: "zitten → 과거분사", opts: ["gezeten", "gezetten", "gezit"], a: 0, ex: "gezeten (gezetten ✘)." },
      { q: "slapen → 과거분사", opts: ["geslapen", "geslappen", "geslaapt"], a: 0, ex: "geslapen, p 하나." },
      { q: "douchen → 과거분사", opts: ["gedoucht", "gedouchd", "gedouchen"], a: 0, ex: "ch → -t: gedoucht." },
      { q: "Alex ___ van de trap gevallen.", opts: ["is", "heeft"], a: 0, ex: "vallen → zijn." },
      { q: "Ik ___ met de auto gereden. (방식만)", opts: ["heb", "ben"], a: 0, ex: "목적지 없이 방식만 → hebben." },
      { q: "Ik ___ van Antwerpen naar Leuven gereden.", opts: ["ben", "heb"], a: 0, ex: "목적지(naar Leuven) → zijn." },
      { q: "Ik heb een douche ___.", opts: ["genomen", "geneemd", "nemen"], a: 0, ex: "nemen → genomen." },
      { q: "aanzetten → 과거분사", opts: ["aangezet", "geaanzet", "aanzetten"], a: 0, ex: "분리동사: aan + ge + zet." },
      { q: "beschrijven → 과거분사", opts: ["beschreven", "gebeschreven", "beschrijfd"], a: 0, ex: "be- → ge- 없음, 불규칙 beschreven." },
      { q: "Ze ___ met de auto teruggereisd.", opts: ["zijn", "hebben"], a: 0, ex: "여행해서 돌아옴(이동) → zijn." },
      { q: "De dokter heeft een folder ___.", opts: ["meegegeven", "gemeegeven", "meegegeefd"], a: 0, ex: "mee + ge + geven." },
      { q: "어순이 맞는 문장은?", opts: ["Gisterochtend heb ik tot 11 uur geslapen.", "Gisterochtend ik heb tot 11 uur geslapen.", "Gisterochtend heb ik geslapen tot 11 uur uur."], a: 0, ex: "시간(1) + heb(2) + ik + … + 과거분사(끝)." },
      { q: "Ze ___ de matras op het bed gelegd. (그들)", opts: ["hebben", "heeft", "zijn"], a: 0, ex: "ze(복수) → hebben." },
      { q: "Zij ___ de grijze gordijnen in de woonkamer gehangen. (그녀)", opts: ["heeft", "hebben", "is"], a: 0, ex: "zij(단수) → heeft." },
      { q: "zwemmen → 과거분사", opts: ["gezwommen", "gezwemd", "gezwemmen"], a: 0, ex: "불규칙 → gezwommen." },
      { q: "zeggen → 과거분사", opts: ["gezegd", "gezegt", "gezeggen"], a: 0, ex: "g → -d: gezegd." },
      { q: "uitlenen → 과거분사", opts: ["uitgeleend", "geuitleend", "uitgeleent"], a: 0, ex: "uit + ge + leend." }
    ],
    fill: [
      { q: "Ik heb de lamp op de kast ___. <span class='muted'>(zetten)</span>", a: ["gezet"], hint: "ge…", ex: "gezet." },
      { q: "Ik heb het tapijt in de slaapkamer ___. <span class='muted'>(leggen)</span>", a: ["gelegd"], hint: "-d", ex: "gelegd." },
      { q: "Dunia heeft het schilderij aan de muur ___. <span class='muted'>(hangen)</span>", a: ["gehangen"], hint: "불규칙", ex: "gehangen." },
      { q: "Ik heb mijn tanden ___. <span class='muted'>(poetsen)</span>", a: ["gepoetst"], hint: "s → t", ex: "gepoetst." },
      { q: "Ik heb ___. <span class='muted'>(slapen)</span>", a: ["geslapen"], hint: "p 하나", ex: "geslapen." },
      { q: "Ik heb op mijn telefoon ___. <span class='muted'>(kijken)</span>", a: ["gekeken"], hint: "불규칙", ex: "gekeken." },
      { q: "Ik heb op de sofa ___. <span class='muted'>(zitten)</span>", a: ["gezeten"], hint: "gez…", ex: "gezeten." },
      { q: "Alex ___ van de trap gevallen. <span class='muted'>(zijn/hebben)</span>", a: ["is"], hint: "이동·변화", ex: "is gevallen." },
      { q: "Ik ___ om 7 uur opgestaan. <span class='muted'>(zijn/hebben)</span>", a: ["ben"], hint: "ik", ex: "ben opgestaan." },
      { q: "De reis heeft drie weken ___. <span class='muted'>(duren)</span>", a: ["geduurd"], hint: "-d", ex: "geduurd." },
      { q: "Ik heb de verwarming ___. <span class='muted'>(aanzetten)</span>", a: ["aangezet"], hint: "분리동사", ex: "aangezet." },
      { q: "Ik heb mijn vrienden ___. <span class='muted'>(uitnodigen)</span>", a: ["uitgenodigd"], hint: "분리동사", ex: "uitgenodigd." },
      { q: "Ik heb een douche ___. <span class='muted'>(nemen)</span>", a: ["genomen"], hint: "불규칙", ex: "genomen." },
      { q: "Ze zijn met de auto ___. <span class='muted'>(terugreizen)</span>", a: ["teruggereisd"], hint: "terug + ge …", ex: "teruggereisd." },
      { q: "Milo ___ nog. <span class='muted'>(leven, 단순과거)</span>", a: ["leefde"], hint: "v → f", ex: "leefde." },
      { q: "Hij heeft de boeken in de boekenkast ___. <span class='muted'>(zetten)</span>", a: ["gezet"], hint: "ge…", ex: "gezet." },
      { q: "Zij heeft de handdoeken in de hoge kast ___. <span class='muted'>(leggen)</span>", a: ["gelegd"], hint: "-d", ex: "gelegd." },
      { q: "Ik heb de handdoek aan een haakje ___. <span class='muted'>(hangen)</span>", a: ["gehangen"], hint: "불규칙", ex: "gehangen." },
      { q: "Waar heb je de plant ___? <span class='muted'>(zetten)</span>", a: ["gezet"], hint: "ge…", ex: "gezet." },
      { q: "verkopen → Ik heb mijn oude sofa ___.", a: ["verkocht"], hint: "ver- → ge- 없음", ex: "verkocht." }
    ],
    order: [
      { ko: "샤워했어요.", a: ["Ik heb een douche genomen.", "Ik heb gedoucht."], ex: "heb … genomen." },
      { ko: "이를 닦았어요.", a: ["Ik heb mijn tanden gepoetst."], ex: "gepoetst." },
      { ko: "휴대폰을 봤어요.", a: ["Ik heb op mijn telefoon gekeken."], ex: "gekeken." },
      { ko: "어제 아침에는 11시까지 잤어요. (Gisterochtend로 시작)", a: ["Gisterochtend heb ik tot 11 uur geslapen."], ex: "도치: heb ik." },
      { ko: "두니아가 그림을 벽에 걸었어요.", a: ["Dunia heeft het schilderij aan de muur gehangen."], ex: "gehangen." },
      { ko: "알렉스가 어제 계단에서 떨어졌어요.", a: ["Alex is gisteren van de trap gevallen."], ex: "is … gevallen." },
      { ko: "차를 운전했어요.", a: ["Ik heb met de auto gereden."], ex: "방식만 → heb." },
      { ko: "앤트워프에서 루벤까지 차로 갔어요.", a: ["Ik ben van Antwerpen naar Leuven gereden."], ex: "목적지 → ben." },
      { ko: "조명을 장 위에 뒀어요.", a: ["Ik heb de lamp op de kast gezet."], ex: "gezet." },
      { ko: "카펫을 침실에 깔았어요.", a: ["Ik heb het tapijt in de slaapkamer gelegd."], ex: "gelegd." },
      { ko: "의사가 안내문을 줬어요.", a: ["De dokter heeft een folder meegegeven."], ex: "meegegeven." },
      { ko: "여행은 3주 걸렸어요.", a: ["De reis heeft drie weken geduurd."], ex: "geduurd." },
      { ko: "그는 거실 벽에 그림을 걸었어요.", a: ["Hij heeft het schilderij aan de muur in de woonkamer gehangen."], ex: "heeft … gehangen." },
      { ko: "그들은 소파를 창문 옆에 뒀어요.", a: ["Ze hebben de sofa naast het raam gezet.", "Zij hebben de sofa naast het raam gezet."], ex: "hebben … gezet." },
      { ko: "지난주에 소파를 창문 옆에 뒀어요. (Vorige week로 시작)", a: ["Vorige week heb ik de sofa naast het raam gezet."], ex: "시간 → heb ik." },
      { ko: "옷을 맨 위 서랍에 넣었어요.", a: ["Ik heb de kleren in de bovenste lade gelegd."], ex: "gelegd." }
    ]
  }
];
