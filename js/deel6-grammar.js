/* =========================================================
   문법 레슨 26–28: 메시지 · 이메일 (교재 Deel 6 "Heb je mijn bericht al gelezen?")
   교재 p.142–145 + 수업 노트 (2026-12-14). 형식은 deel5-grammar.js와 같음
   ========================================================= */
window.GRAMMAR_D6 = [

  /* ------------------------------------------------------- 26 */
  {
    id: 26, deel: 6,
    ko: "메시지와 이메일 쓰기: 격식 · 비격식, 첫인사 · 끝인사",
    nl: "Een bericht of een e-mail schrijven (formeel / informeel)",
    emoji: "brief",
    easy: "받는 사람에 따라 말투가 달라요. 친구·같은 반 학생·동료에게는 <b>Dag / Hallo + 이름 … Groetjes</b>, 선생님·상사·기관에게는 <b>Beste meneer / mevrouw + 성 … Met vriendelijke groeten</b>.",
    why: "결석·지각 알리기, 약속 변경, 물건 찾기 같은 메시지는 벨기에 생활에서 매일 필요하고, 쓰기 시험 Part 6(메시지 보내기)이 바로 이 형식이에요.",
    terms: [
      ["informeel", "친근한 말투. 친구, 같은 반 학생, 동료에게. je / jij를 써요."],
      ["formeel", "격식 있는 말투. 선생님, 상사, VDAB, 학교 사무실에. u를 쓰면 더 정중해요."],
      ["voornaam / achternaam", "이름 / 성. 격식 인사에는 성(achternaam = familienaam)을 써요."],
      ["het onderwerp", "이메일 제목. 무엇에 대한 메일인지 짧게: afwezigheid 31/10"]
    ],
    steps: [
      {
        title: "1단계. 누구에게 쓰나요? 격식과 비격식",
        body: "교재 질문 순서대로 생각해요: <span class='nl'>Naar wie schrijf je? Waarom schrijf je? Wat voor tekst? Welke taal?</span><br>• <b>informeel</b>: een cursist uit je klas, een collega, een vriendin → WhatsApp 메시지가 많아요.<br>• <b>formeel</b>: de lerares, de baas, de VDAB, het secretariaat → 보통 e-mail이에요.",
        visual: { type: "twobox",
          left: { title: "INFORMEEL", note: "친구 · 같은 반 · 동료", items: [["Dag Ana,", "안녕 아나,"], ["Kan jij dit aan de lerares zeggen?", "선생님께 말해 줄래?"], ["Groetjes, Asuka", "아스카가"]] },
          right: { title: "FORMEEL", note: "선생님 · 상사 · 기관", items: [["Beste meneer Van den Abeele,", "반 덴 아벨레 님께,"], ["Kunnen we de afspraak verzetten?", "약속을 옮길 수 있을까요?"], ["Met vriendelijke groeten, Asuka Ito", "아스카 이토 드림"]] } },
        ex: [["Hallo Ana, ik zal wat later in de les zijn.", "안녕 아나, 수업에 조금 늦을 거야."], ["Beste mevrouw Dalemans, ik kan morgen niet komen werken.", "달레만스 님, 내일 출근하지 못합니다."]]
      },
      {
        title: "2단계. 첫인사와 끝인사",
        body: "<b>첫인사 (begroeting)</b><br>• 비격식: <span class='nl'>Dag</span> / <span class='nl'>Hallo</span> + <b>voornaam</b>: <span class='nl'>Dag Hua</span>, <span class='nl'>Hallo Ana</span><br>• 격식: <span class='nl'>Beste meneer</span> / <span class='nl'>Beste mevrouw</span> + <b>achternaam</b>: <span class='nl'>Beste mevrouw Dalemans</span> (이름을 모르면 <span class='nl'>Beste</span>만)<br><b>끝인사 (afscheid)</b><br>• 비격식: <span class='nl'>Groetjes</span> (+ <span class='nl'>tot straks!</span>)<br>• 격식: <span class='nl'>Met vriendelijke groeten</span> / <span class='nl'>Vriendelijke groeten</span><br>끝인사 <b>아래 줄에 이름</b>을 써요. vriendelijk<b>e</b> groeten: groeten이 복수라서 -e가 붙어요.",
        visual: { type: "blocks", caption: "이메일 뼈대", rows: [
          { words: ["Beste mevrouw Dalemans,", "정보", "질문 / 부탁", "Met vriendelijke groeten,", "Asuka Ito"], hl: [0, 3], ko: "격식" },
          { words: ["Dag Hua,", "정보", "질문", "Groetjes,", "Asuka"], hl: [0, 3], ko: "비격식" }
        ] },
        ex: [["Beste meneer Van den Abeele,", "반 덴 아벨레 님께,"], ["Met vriendelijke groeten,", "(격식 끝인사)"], ["Groetjes, Asuka", "아스카가"]]
      },
      {
        title: "3단계. 왜 쓰나요? 정보 주기 · 정보 묻기 · 부탁하기",
        body: "교재 3번: <span class='nl'>Waarom stuurt Asuka deze berichten?</span><br>• <b>Ze geeft informatie</b> (정보 주기): <span class='nl'>Ik zal wat later zijn, want ik heb de tram gemist.</span> <span class='nl'>Ik heb mijn paraplu in de klas vergeten.</span> <span class='nl'>Hina kan niet komen, omdat ze ziek is.</span><br>• <b>Ze vraagt informatie</b> (묻기): <span class='nl'>Hoe laat begint het examen?</span> <span class='nl'>In welk lokaal hebben wij examen?</span> <span class='nl'>Heb jij die gezien?</span><br>• <b>Ze vraagt om iets te doen</b> (부탁): <span class='nl'>Kan jij dit aan de lerares zeggen?</span> <span class='nl'>Kan Elise het huiswerk brengen?</span> <span class='nl'>Kunnen we de afspraak verzetten?</span><br>• 답장: <span class='nl'>Dat zal ik doen!</span>",
        ex: [["Kan jij dit bericht doorgeven?", "이 메시지 전해 줄래?"], ["Hoe laat begint het examen?", "시험 몇 시에 시작해?"], ["Dat zal ik doen, tot straks!", "그렇게 할게, 이따 봐!"]]
      },
      {
        title: "4단계. 쓰기 체크리스트 (Stappenplan schrijven)",
        body: "교재 Tips 그대로예요. 시험에서도 이걸 확인해요.<br>① <span class='nl'>Dag</span> 또는 <span class='nl'>Beste</span> + 이름으로 시작<br>② 줄 정보 쓰기 ③ 질문하기 (? 로 끝)<br>④ 문장마다 <b>대문자</b>로 시작, <b>문장부호</b>(. ? !)로 끝<br>⑤ 문장마다 <b>주어 + 맞는 동사</b>: <span class='nl'>Ik heb hoofdpijn.</span> <span class='nl'>Ik kan vanavond niet naar de les komen.</span><br>⑥ <b>omdat</b> 쓰기: <span class='nl'>Ik kan morgen niet komen, omdat ik moet werken.</span><br>⑦ 끝인사 + 이름 ⑧ 철자 확인, 고치기",
        ex: [["Beste juf Sara, Mijn zoon kan morgen niet naar de zwemles komen, omdat hij ziek is. Met vriendelijke groeten, Mina", "사라 선생님께, 제 아들이 아파서 내일 수영 수업에 못 갑니다. 미나 드림"]]
      }
    ],
    mistakes: [
      "<span class='nl'>Beste meneer <s>Daniele</s></span> ✘ (이름) → <span class='nl'>Beste meneer <b>Van den Abeele</b></span> ✔ 격식에는 성.",
      "<span class='nl'>Met <s>vriendelijk</s> groeten</span> ✘ → <span class='nl'>Met <b>vriendelijke</b> groeten</span> ✔",
      "선생님께 <span class='nl'>Groetjes</span>로 끝내도 틀린 건 아니지만, 시험에서는 격식 메일에 <span class='nl'>Met vriendelijke groeten</span>을 쓰세요.",
      "<span class='nl'><s>ik</s> kan niet komen</span> ✘ (소문자 시작) → <span class='nl'><b>Ik</b> kan niet komen.</span> ✔ 대문자로 시작, 마침표로 끝."
    ],
    rules: [
      "informeel: Dag/Hallo + voornaam … Groetjes",
      "formeel: Beste meneer/mevrouw + achternaam … Met vriendelijke groeten",
      "끝인사 아래 줄에 이름",
      "내용: 정보 주기 + 질문/부탁 (Kan jij …? / Kunnen we …?)",
      "대문자로 시작, 문장부호로 끝, 주어 + 동사"
    ],
    table: { head: ["", "informeel", "formeel"], rows: [
      ["받는 사람", "een cursist, een collega, een vriendin", "de lerares, de baas, de VDAB, het secretariaat"],
      ["첫인사", "Dag Ana, / Hallo Ana,", "Beste meneer Van den Abeele, / Beste mevrouw Dalemans,"],
      ["부탁", "Kan jij …?", "Kunnen we …? / Kunt u …?"],
      ["끝인사", "Groetjes, Asuka", "Met vriendelijke groeten, Asuka Ito"]
    ] },
    examples: [
      ["Hallo Ana, ik zal wat later in de les zijn, want ik heb de tram gemist. Kan jij dit aan onze lerares zeggen?", "안녕 아나, 트램을 놓쳐서 수업에 좀 늦을 거야. 선생님께 말해 줄래?"],
      ["Dag Magali, ik heb gisteren mijn paraplu in de klas vergeten. Heb jij die gezien?", "마갈리, 어제 교실에 우산을 두고 왔어. 혹시 봤어?"],
      ["Beste meneer Van den Abeele, het spijt me, maar ik kan morgen niet komen, omdat ik ziek ben.", "반 덴 아벨레 님, 죄송하지만 아파서 내일 갈 수 없습니다."],
      ["Kunnen we de afspraak verzetten naar volgende week?", "약속을 다음 주로 옮길 수 있을까요?"],
      ["Dag Hua, in welk lokaal hebben wij volgende week examen?", "후아, 다음 주 시험 어느 교실에서 봐?"]
    ],
    tip: "쓰기 전에 4가지: Naar wie? Waarom? Bericht of e-mail? Informeel of formeel?",
    mc: [
      { q: "같은 반 학생 Ana에게 쓰는 첫인사는?", opts: ["Dag Ana,", "Beste mevrouw Ana,", "Met vriendelijke groeten Ana,"], a: 0, ex: "비격식 → Dag + 이름." },
      { q: "VDAB의 Van den Abeele 씨에게 쓰는 첫인사는?", opts: ["Beste meneer Van den Abeele,", "Hallo Van den Abeele,", "Dag meneer Marcel,"], a: 0, ex: "격식 → Beste meneer + 성." },
      { q: "상사에게 쓰는 이메일의 끝인사는?", opts: ["Met vriendelijke groeten", "Groetjes", "Tot straks!"], a: 0, ex: "격식 끝인사." },
      { q: "친구에게 쓰는 메시지의 끝인사는?", opts: ["Groetjes", "Met vriendelijke groeten", "Beste"], a: 0, ex: "비격식." },
      { q: "Met ___ groeten", opts: ["vriendelijke", "vriendelijk", "vriendelijken"], a: 0, ex: "groeten 복수 → -e." },
      { q: "'Hoe laat begint het examen?'은 어떤 목적이에요?", opts: ["Ze vraagt informatie.", "Ze geeft informatie.", "Ze vraagt om iets te doen."], a: 0, ex: "정보 묻기." },
      { q: "'Kan jij dit aan de lerares zeggen?'은 어떤 목적이에요?", opts: ["Ze vraagt om iets te doen.", "Ze geeft informatie.", "Ze neemt afscheid."], a: 0, ex: "부탁." },
      { q: "'Ik heb mijn paraplu in de klas vergeten.'은?", opts: ["Ze geeft informatie.", "Ze vraagt informatie.", "Ze vraagt om iets te doen."], a: 0, ex: "정보 주기." },
      { q: "메시지를 받고 '그렇게 할게!'라고 답할 때:", opts: ["Dat zal ik doen!", "Dat heb ik gedaan!", "Dat moet ik doen?"], a: 0, ex: "Dat zal ik doen!" },
      { q: "학교 사무실(het secretariaat)에 결석을 알릴 때 쓰는 것은?", opts: ["een e-mail, formeel", "een whatsappbericht, informeel", "een tekst op een website"], a: 0, ex: "기관 → 격식 이메일." },
      { q: "이메일 제목은 네덜란드어로?", opts: ["het onderwerp", "de begroeting", "het afscheid"], a: 0, ex: "Onderwerp: afwezigheid 31/10." },
      { q: "격식 첫인사에 쓰는 것은?", opts: ["de achternaam", "de voornaam", "de bijnaam"], a: 0, ex: "Beste mevrouw + achternaam." },
      { q: "올바르게 쓴 문장은?", opts: ["Ik kan vanavond niet naar de les komen.", "ik kan vanavond niet naar de les komen", "Ik kan vanavond niet naar de les komen"], a: 0, ex: "대문자 시작 + 마침표." },
      { q: "약속을 옮기자고 정중하게 부탁할 때:", opts: ["Kunnen we de afspraak verzetten?", "We verzetten de afspraak!", "Verzet de afspraak maar."], a: 0, ex: "Kunnen we …?" },
      { q: "'Wens Hina veel beterschap!'의 뜻은?", opts: ["히나에게 빨리 나으라고 전해 줘!", "히나에게 숙제를 줘!", "히나를 학교에 데려다줘!"], a: 0, ex: "beterschap = 쾌유." }
    ],
    fill: [
      { q: "___ meneer Van den Abeele, <span class='muted'>(격식 첫인사)</span>", a: ["Beste"], hint: "B…", ex: "Beste." },
      { q: "Met vriendelijke ___, <span class='muted'>(끝인사)</span>", a: ["groeten"], hint: "g…", ex: "groeten." },
      { q: "___, Asuka <span class='muted'>(친근한 끝인사)</span>", a: ["Groetjes"], hint: "G…", ex: "Groetjes." },
      { q: "___ Ana, ik zal wat later zijn. <span class='muted'>(친근한 첫인사)</span>", a: ["Dag", "Hallo", "Hoi"], hint: "D… / H…", ex: "Dag / Hallo." },
      { q: "Kan jij dit aan de lerares ___? <span class='muted'>(말하다)</span>", a: ["zeggen"], hint: "동사원형", ex: "zeggen." },
      { q: "Kan jij dit bericht ___? <span class='muted'>(전달하다)</span>", a: ["doorgeven"], hint: "door…", ex: "doorgeven." },
      { q: "Kunnen we de afspraak ___? <span class='muted'>(옮기다)</span>", a: ["verzetten"], hint: "ver…", ex: "verzetten." },
      { q: "Dat zal ik ___! <span class='muted'>(하다)</span>", a: ["doen"], hint: "d…", ex: "Dat zal ik doen!" },
      { q: "In ___ lokaal hebben we examen? <span class='muted'>(어느)</span>", a: ["welk"], hint: "het lokaal", ex: "het → welk." },
      { q: "Hoe ___ begint het examen? <span class='muted'>(몇 시)</span>", a: ["laat"], hint: "Hoe l…", ex: "Hoe laat." },
      { q: "Heb jij mijn bericht ___? <span class='muted'>(krijgen)</span>", a: ["gekregen"], hint: "불규칙", ex: "gekregen." },
      { q: "Het is een kleine, rode paraplu. Heb jij die ___? <span class='muted'>(zien)</span>", a: ["gezien"], hint: "ge…", ex: "gezien." },
      { q: "Beste ___ Dalemans, <span class='muted'>(여자분께)</span>", a: ["mevrouw"], hint: "m…", ex: "mevrouw." },
      { q: "Het ___ me, maar ik kan morgen niet komen. <span class='muted'>(미안하다)</span>", a: ["spijt"], hint: "Het … me", ex: "Het spijt me." },
      { q: "Ik stuur een ___ naar een cursist uit mijn klas. <span class='muted'>(메시지)</span>", a: ["bericht"], hint: "het b…", ex: "het bericht." }
    ],
    order: [
      { ko: "선생님께 이거 말해 줄래?", a: ["Kan jij dit aan de lerares zeggen?"], ex: "Kan jij … zeggen?" },
      { ko: "약속을 다음 주로 옮길 수 있을까요?", a: ["Kunnen we de afspraak verzetten naar volgende week?", "Kunnen we de afspraak naar volgende week verzetten?"], ex: "Kunnen we …?" },
      { ko: "어제 교실에 우산을 두고 왔어.", a: ["Ik heb gisteren mijn paraplu in de klas vergeten."], ex: "heb … vergeten." },
      { ko: "다음 주 시험 어느 교실에서 봐?", a: ["In welk lokaal hebben wij volgende week examen?", "In welk lokaal hebben we volgende week examen?"], ex: "질문 → 동사 hebben이 앞." },
      { ko: "시험은 몇 시에 시작해요?", a: ["Hoe laat begint het examen?"], ex: "Hoe laat + 동사." },
      { ko: "그렇게 할게, 이따 봐!", a: ["Dat zal ik doen, tot straks!"], ex: "Dat zal ik doen." },
      { ko: "내 메시지 받았어?", a: ["Heb je mijn bericht gekregen?", "Heb jij mijn bericht gekregen?"], ex: "gekregen." },
      { ko: "이 메시지 우리 상사에게 전해 줄래?", a: ["Kan je dit bericht aan onze baas doorgeven?", "Kan jij dit bericht aan onze baas doorgeven?"], ex: "doorgeven 끝." },
      { ko: "엘리제가 이따 학교 끝나고 숙제를 가져다줄 수 있어?", a: ["Kan Elise straks na school het huiswerk brengen?"], ex: "Kan + 주어 + … + brengen." },
      { ko: "꿀 넣은 차를 마시고 푹 쉬어.", a: ["Drink thee met honing en rust goed."], ex: "명령문 두 개." },
      { ko: "히나에게 빨리 나으라고 전해 줘!", a: ["Wens Hina veel beterschap!"], ex: "Wens … veel beterschap." },
      { ko: "어디가 안 좋아?", a: ["Wat scheelt er?"], ex: "Wat scheelt er?" }
    ]
  },

  /* ------------------------------------------------------- 27 */
  {
    id: 27, deel: 6,
    ko: "이유와 소식 전하기: omdat · want · daarom · dat",
    nl: "Reden geven: omdat, want, daarom · Ik wil laten weten dat …",
    emoji: "klok",
    easy: "같은 이유도 연결하는 말에 따라 동사 위치가 달라요. <b>want</b> 뒤는 보통 순서, <b>omdat · dat · waarom(문장 속)</b> 뒤는 동사가 <b>맨 끝</b>, <b>daarom</b> 뒤는 동사가 <b>바로 다음</b>.",
    why: "결석·지각 메시지에는 항상 이유가 들어가요: '아파서 못 가요', '버스를 놓쳐서 늦어요'. 쓰기 체크리스트에도 'Gebruik omdat'이 있어요.",
    terms: [
      ["종속절", "omdat, dat, (문장 속) waarom으로 시작하는 작은 문장. 동사가 맨 끝으로 가요."],
      ["daarom", "'그래서'. 문장 맨 앞에 오면 바로 다음이 동사예요 (도치)."],
      ["zullen + 동사원형", "앞으로의 일·약속: Ik zal wat later zijn. Dat zal ik doen."]
    ],
    steps: [
      {
        title: "1단계. omdat 뒤에서는 동사가 맨 끝 (13과 복습)",
        body: "<span class='nl'>Mijn kind is ziek.</span> → <span class='nl'>…, omdat mijn kind ziek <b>is</b>.</span><br>동사가 두 개면 <b>둘 다 끝</b>, 조동사 + 동사원형 순서가 보통이에요:<br><span class='nl'>Mijn kind kan niet komen.</span> → <span class='nl'>…, omdat mijn kind niet <b>kan komen</b>.</span><br><span class='nl'>Ik heb de bus gemist.</span> → <span class='nl'>…, omdat ik de bus <b>heb gemist</b>.</span> (gemist heb도 돼요)",
        visual: { type: "blocks", caption: "omdat + 주어 … 동사(끝)", rows: [
          { words: ["Ik kan vandaag niet naar de les komen,", "omdat", "ik", "rugpijn", "heb."], hl: [4], hl2: [1], ko: "허리가 아파서 오늘 수업에 못 가요" },
          { words: ["…,", "omdat", "mijn kind", "niet", "kan komen."], hl: [4], hl2: [1], ko: "우리 아이가 못 가서" }
        ] },
        ex: [["Ik kan morgen niet komen werken, omdat ik ziek ben.", "아파서 내일 출근을 못 해요."], ["Hina kan vandaag niet naar school komen, omdat ze ziek is.", "히나는 아파서 오늘 학교에 못 가요."]]
      },
      {
        title: "2단계. want 뒤는 보통 순서",
        body: "<b>want</b>(왜냐하면)는 문장 순서를 안 바꿔요: 주어 + 동사.<br><span class='nl'>Ik zal wat later in de les zijn, <b>want</b> ik <b>heb</b> de tram gemist.</span><br><span class='nl'>Hina gaat vandaag niet naar school, <b>want</b> ze <b>is</b> ziek.</span><br>같은 뜻 omdat: <span class='nl'>…, omdat ze ziek <b>is</b>.</span>",
        visual: { type: "twobox",
          left: { title: "WANT", note: "주어 + 동사 (보통 순서)", items: [["…, want ik heb de tram gemist.", "트램을 놓쳤거든."], ["…, want ze is ziek.", "아프거든."]] },
          right: { title: "OMDAT", note: "동사는 맨 끝", items: [["…, omdat ik de tram heb gemist.", "트램을 놓쳐서."], ["…, omdat ze ziek is.", "아파서."]] } },
        ex: [["Ik ben te laat, want de bus was vol.", "버스가 꽉 차서 늦었어요."]]
      },
      {
        title: "3단계. daarom = 그래서: 바로 다음이 동사",
        body: "<span class='nl'>Ik heb de bus gemist. <b>Daarom kom ik</b> te laat op mijn werk.</span><br>daarom이 1번 자리 → 동사 2번 → 주어 3번 (도치).<br><span class='nl'><s>Daarom ik kom te laat.</s></span> ✘",
        visual: { type: "blocks", caption: "Daarom(1) + 동사(2) + 주어(3)", rows: [
          { words: ["Daarom", "kom", "ik", "te laat", "op mijn werk."], hl: [1], num: true, ko: "그래서 회사에 늦어요" }
        ] },
        ex: [["Ik ben ziek. Daarom kan ik niet komen.", "아파요. 그래서 못 가요."], ["Het regent. Daarom neem ik de bus.", "비가 와요. 그래서 버스를 타요."]]
      },
      {
        title: "4단계. dat · 문장 속 waarom · zullen",
        body: "<b>dat</b>(~라고) 뒤도 동사 끝: <span class='nl'>Ik wil laten weten <b>dat</b> mijn kind niet <b>kan komen</b>.</span><br>질문을 문장 안에 넣으면 동사 끝: <span class='nl'>Waarom <b>heb</b> ik rugpijn?</span> → <span class='nl'>Ik weet niet <b>waarom</b> ik rugpijn <b>heb</b>.</span> / <span class='nl'>Ik moet vragen in welk lokaal we les <b>hebben</b>.</span><br><b>zullen</b>(~할 거예요, ~할게요) + 동사원형 끝: <span class='nl'>Ik <b>zal</b> vandaag wat later <b>komen</b>.</span> <span class='nl'>Ik <b>zal</b> wat later op het werk <b>zijn</b>.</span> <span class='nl'>Dat <b>zal</b> ik <b>doen</b>!</span><br>te laat = 제시간보다 늦게 / wat later = 조금 늦게",
        ex: [["Ik zal vandaag wat later op het werk zijn, omdat ik de bus heb gemist.", "버스를 놓쳐서 오늘 회사에 조금 늦게 도착할 거예요."], ["Ik weet niet waarom ik rugpijn heb.", "왜 허리가 아픈지 모르겠어요."], ["Ik zal ook vragen welke oefeningen ik moet maken.", "어떤 연습 문제를 해야 하는지도 물어볼게요."]]
      }
    ],
    mistakes: [
      "<span class='nl'>omdat ik ziek <s>ben niet</s></span> 같은 꼬임 주의 → <span class='nl'>omdat ik niet kan komen</span> / <span class='nl'>omdat ik ziek ben</span>",
      "<span class='nl'>…, want ik de tram <s>heb</s> gemist</span> ✘ → <span class='nl'>…, want ik <b>heb</b> de tram gemist</span> ✔ want 뒤는 보통 순서.",
      "<span class='nl'>Daarom <s>ik kom</s> te laat</span> ✘ → <span class='nl'>Daarom <b>kom ik</b> te laat</span> ✔",
      "<span class='nl'>Ik weet niet waarom <s>heb ik</s> rugpijn</span> ✘ → <span class='nl'>… waarom ik rugpijn <b>heb</b></span> ✔"
    ],
    rules: [
      "omdat / dat / (문장 속) waarom … 동사 끝",
      "want … 보통 순서 (주어 + 동사)",
      "Daarom + 동사 + 주어",
      "zullen + … + 동사원형 끝: Ik zal wat later komen."
    ],
    table: { head: ["연결어", "예문", "동사 위치"], rows: [
      ["want", "…, want ik heb de bus gemist.", "주어 바로 뒤"],
      ["omdat", "…, omdat ik de bus heb gemist.", "맨 끝"],
      ["daarom", "Daarom kom ik te laat.", "daarom 바로 뒤"],
      ["dat", "Ik wil laten weten dat mijn kind niet kan komen.", "맨 끝"],
      ["waarom (문장 속)", "Ik weet niet waarom ik rugpijn heb.", "맨 끝"]
    ] },
    examples: [
      ["Ik kan vandaag niet naar de les komen, omdat ik rugpijn heb.", "허리가 아파서 오늘 수업에 못 가요."],
      ["Ik heb de bus gemist. Daarom kom ik te laat op mijn werk.", "버스를 놓쳤어요. 그래서 회사에 늦어요."],
      ["Ik wil laten weten dat mijn kind niet kan komen.", "우리 아이가 못 간다고 알려드리고 싶어요."],
      ["Ik zal vandaag wat later komen.", "오늘 조금 늦게 올 거예요."],
      ["Ze vraagt me om de lamp op tafel te zetten.", "그녀는 나에게 램프를 탁자에 놓아 달라고 해요."]
    ],
    tip: "omdat · dat · waarom(문장 속) → 동사 끝 / want → 그대로 / daarom → 동사 먼저!",
    mc: [
      { q: "Ik kan niet komen, omdat ik ziek ___.", opts: ["ben", "is", "zijn"], a: 0, ex: "ik ben, 끝에." },
      { q: "Ik zal wat later zijn, want …", opts: ["ik heb de tram gemist.", "ik de tram heb gemist.", "heb ik de tram gemist."], a: 0, ex: "want → 보통 순서." },
      { q: "Ik zal wat later zijn, omdat …", opts: ["ik de tram heb gemist.", "ik heb de tram gemist.", "heb ik de tram gemist."], a: 0, ex: "omdat → 동사 끝." },
      { q: "Ik heb de bus gemist. Daarom …", opts: ["kom ik te laat.", "ik kom te laat.", "ik te laat kom."], a: 0, ex: "Daarom + 동사 + 주어." },
      { q: "Mijn kind kan niet komen. → …, omdat mijn kind …", opts: ["niet kan komen.", "kan niet komen.", "komen niet kan."], a: 0, ex: "niet kan komen." },
      { q: "Ik weet niet waarom …", opts: ["ik rugpijn heb.", "heb ik rugpijn.", "ik heb rugpijn."], a: 0, ex: "문장 속 waarom → 동사 끝." },
      { q: "Ik wil laten weten dat …", opts: ["Hina vandaag niet kan komen.", "Hina kan vandaag niet komen.", "kan Hina vandaag niet komen."], a: 0, ex: "dat → 동사 끝." },
      { q: "Ik ___ vandaag wat later komen. (~할 거예요)", opts: ["zal", "zullen", "zult"], a: 0, ex: "ik zal." },
      { q: "'te laat'와 'wat later'의 차이는?", opts: ["늦게(제시간 넘김) / 조금 늦게", "조금 늦게 / 아주 늦게", "같은 뜻"], a: 0, ex: "te laat = 지각, wat later = 조금 늦게." },
      { q: "Ze vraagt me om de lamp op tafel ___ zetten.", opts: ["te", "om", "aan"], a: 0, ex: "om … te + 동사원형." },
      { q: "In ___ klas zit je? (de klas)", opts: ["welke", "welk"], a: 0, ex: "de-명사 → welke." },
      { q: "In ___ lokaal hebben we les? (het lokaal)", opts: ["welk", "welke"], a: 0, ex: "het-명사 → welk." },
      { q: "Ik moet vragen in welk lokaal …", opts: ["we les hebben.", "hebben we les.", "we hebben les."], a: 0, ex: "문장 속 질문 → 동사 끝." },
      { q: "Het regent. ___ neem ik de bus.", opts: ["Daarom", "Omdat", "Want"], a: 0, ex: "뒤가 동사 + 주어 → Daarom." },
      { q: "Ik neem de bus, ___ het regent.", opts: ["omdat", "daarom", "want het"], a: 0, ex: "동사 끝(regent) → omdat." }
    ],
    fill: [
      { q: "Ik kan morgen niet komen werken, omdat ik ziek ___.", a: ["ben"], hint: "zijn", ex: "ben." },
      { q: "Hina gaat vandaag niet naar school, want ze ___ ziek.", a: ["is"], hint: "zijn", ex: "is." },
      { q: "Ik heb de bus gemist. ___ kom ik te laat. <span class='muted'>(그래서)</span>", a: ["Daarom"], hint: "D…", ex: "Daarom." },
      { q: "…, omdat ik de bus heb ___. <span class='muted'>(missen)</span>", a: ["gemist"], hint: "ge…t", ex: "gemist." },
      { q: "Ik kan vandaag niet naar de les komen, omdat ik rugpijn ___.", a: ["heb"], hint: "hebben", ex: "heb." },
      { q: "Ik zal vandaag wat later ___. <span class='muted'>(komen)</span>", a: ["komen"], hint: "동사원형 끝", ex: "komen." },
      { q: "Ik wil laten ___ dat mijn kind niet kan komen. <span class='muted'>(알다)</span>", a: ["weten"], hint: "laten …", ex: "laten weten." },
      { q: "Ik weet niet waarom ik rugpijn ___.", a: ["heb"], hint: "끝", ex: "heb." },
      { q: "Ze vraagt me ___ de lamp op tafel te zetten.", a: ["om"], hint: "vragen … te", ex: "om … te." },
      { q: "Ik zal ook vragen welke oefeningen ik moet ___. <span class='muted'>(하다)</span>", a: ["maken"], hint: "oefeningen …", ex: "maken." },
      { q: "Ik ___ mijn sleutels vergeten. <span class='muted'>(zijn/hebben)</span>", a: ["ben"], hint: "두고 왔다", ex: "Ik ben … vergeten." },
      { q: "Ik heb de afspraak naar maandag ___. <span class='muted'>(verzetten)</span>", a: ["verzet"], hint: "그대로", ex: "verzet." },
      { q: "___ het niet! <span class='muted'>(잊지 마!)</span>", a: ["Vergeet"], hint: "명령문", ex: "Vergeet het niet!" },
      { q: "Ik ben vergeten om de lamp uit ___ doen.", a: ["te"], hint: "om … te", ex: "uit te doen." },
      { q: "In ___ lokaal hebben we les?", a: ["welk"], hint: "het lokaal", ex: "welk." }
    ],
    order: [
      { ko: "허리가 아파서 오늘 수업에 못 가요.", a: ["Ik kan vandaag niet naar de les komen, omdat ik rugpijn heb."], ex: "omdat … heb." },
      { ko: "버스를 놓쳤어요. 그래서 회사에 늦어요.", a: ["Ik heb de bus gemist. Daarom kom ik te laat op mijn werk."], ex: "Daarom kom ik." },
      { ko: "트램을 놓쳐서 수업에 조금 늦을 거예요. (want)", a: ["Ik zal wat later in de les zijn, want ik heb de tram gemist."], ex: "want + 보통 순서." },
      { ko: "버스를 놓쳐서 오늘 회사에 조금 늦게 도착할 거예요. (omdat)", a: ["Ik zal vandaag wat later op het werk zijn, omdat ik de bus heb gemist.", "Ik zal vandaag wat later op het werk zijn, omdat ik de bus gemist heb."], ex: "omdat … heb gemist." },
      { ko: "우리 아이가 못 간다고 알려드리고 싶어요.", a: ["Ik wil laten weten dat mijn kind niet kan komen."], ex: "dat … kan komen." },
      { ko: "왜 허리가 아픈지 모르겠어요.", a: ["Ik weet niet waarom ik rugpijn heb."], ex: "waarom … heb." },
      { ko: "히나는 아파서 오늘 학교에 못 가요. (omdat)", a: ["Hina kan vandaag niet naar school komen, omdat ze ziek is."], ex: "omdat ze ziek is." },
      { ko: "열쇠를 깜빡했어요.", a: ["Ik ben mijn sleutels vergeten."], ex: "ben … vergeten." },
      { ko: "약속을 월요일로 옮겼어요.", a: ["Ik heb de afspraak naar maandag verzet."], ex: "heb … verzet." },
      { ko: "그녀는 나에게 램프를 탁자에 놓아 달라고 해요.", a: ["Ze vraagt me om de lamp op tafel te zetten."], ex: "om … te zetten." },
      { ko: "어느 교실에서 수업하는지 물어봐야 해요.", a: ["Ik moet vragen in welk lokaal we les hebben."], ex: "… we les hebben." },
      { ko: "오늘 조금 늦게 올 거예요.", a: ["Ik zal vandaag wat later komen."], ex: "zal … komen." }
    ]
  }
];
