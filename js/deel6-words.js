/* =========================================================
   주제별 단어 추가: 메시지 · 이메일 (교재 Deel 6 "Heb je mijn bericht al gelezen?")
   출처: 교재 p.142–145 + 수업 노트 (2026-12-14)
   형식은 deel4-words.js와 같음. 번호는 6000번대로 고정, deel: 6
   ========================================================= */
(function () {
  var D = window.DEEL4;
  if (!D) return;

  var CATS = [
    ["berichten", "메시지 · 이메일 쓰기", "brief"],
    ["ziek", "아플 때 · 결석 · 지각 알리기", "klok"]
  ];

  var RAW = [
    // ---------------- 메시지 · 이메일 ----------------
    "berichten|n|het bericht|berichten|메시지|Heb je mijn bericht gekregen?|내 메시지 받았어요?|een bericht sturen / krijgen",
    "berichten|n|de e-mail|e-mails|이메일|Ik stuur een e-mail naar de lerares.|선생님께 이메일을 보내요.|",
    "berichten|n|het onderwerp|onderwerpen|(이메일) 제목, 주제|Onderwerp: afwezigheid 31/10|제목: 10월 31일 결석|",
    "berichten|n|de voornaam|voornamen|이름 (성 빼고)|Dag + voornaam: Dag Hua|Dag + 이름: Dag Hua|비격식",
    "berichten|n|de achternaam|achternamen|성|Beste meneer + achternaam: Beste meneer Van den Abeele|Beste meneer + 성|격식. = de familienaam",
    "berichten|n|de familienaam|familienamen|성 (가족 이름)|Beste mevrouw + familienaam|Beste mevrouw + 성|",
    "berichten|n|de begroeting|begroetingen|첫인사|De begroeting is: Beste mevrouw Dalemans.|첫인사는 Beste mevrouw Dalemans예요.|",
    "berichten|n|het afscheid|-|작별 인사, 끝인사|Neem afscheid: Met vriendelijke groeten.|끝인사를 하세요: Met vriendelijke groeten.|afscheid nemen",
    "berichten|n|de lerares|leraressen|(여자) 선생님|Kan jij dit aan onze lerares zeggen?|이거 우리 선생님께 말해 줄래?|남자 선생님: de leraar",
    "berichten|n|de leerkracht|leerkrachten|선생님 (남녀 모두)|Stuur een e-mail naar de leerkracht van je kind.|아이 선생님께 이메일을 보내세요.|",
    "berichten|n|het secretariaat|secretariaten|(학교·회사) 사무실, 행정실|Hina kan vandaag niet komen. Ik stuur een e-mail naar het secretariaat.|히나가 오늘 못 와요. 행정실에 이메일을 보내요.|",
    "berichten|n|de baas|bazen|상사, 사장|Kan je dit aan onze baas doorgeven?|이거 우리 상사에게 전해 줄래?|",
    "berichten|n|de collega|collega's|동료|Stuur een bericht naar een collega.|동료에게 메시지를 보내세요.|",
    "berichten|n|de verkoper|verkopers|판매자|Ik stuur een bericht naar de verkoper van de kast.|수납장 판매자에게 메시지를 보내요.|",
    "berichten|n|het lokaal|lokalen|교실|In welk lokaal hebben we les?|어느 교실에서 수업해요?|het → welk (de klas → welke)",
    "berichten|n|het examen|examens|시험|Hoe laat begint het examen?|시험은 몇 시에 시작해요?|",
    "berichten|n|de VDAB|-|VDAB (플랑드르 고용 지원 기관)|Ik heb een afspraak bij de VDAB.|VDAB에 약속이 있어요.|",
    "berichten|n|de paraplu|paraplu's|우산|Ik heb gisteren mijn paraplu in de klas vergeten.|어제 교실에 우산을 두고 왔어요.|",
    "berichten|n|het huiswerk|-|숙제|Kan Elise het huiswerk brengen?|엘리제가 숙제를 가져다줄 수 있어요?|",
    "berichten|n|de oefening|oefeningen|연습 문제|Welke oefeningen moet ik maken?|어떤 연습 문제를 해야 해요?|",
    "berichten|adj|formeel||격식 있는|Naar de lerares schrijf je formeel.|선생님께는 격식 있게 써요.|",
    "berichten|adj|informeel||격식 없는, 친근한|Naar een vriendin schrijf je informeel.|친구에게는 편하게 써요.|",
    "berichten|adj|vriendelijk||친절한|Hij is vriendelijk. / een vriendelijke man|그는 친절해요. / 친절한 남자|",
    "berichten|zin|Beste meneer …||(격식) ~님께 (남자)|Beste meneer Van den Abeele,|반 덴 아벨레 님께,|+ 성 (achternaam)",
    "berichten|zin|Beste mevrouw …||(격식) ~님께 (여자)|Beste mevrouw Dalemans,|달레만스 님께,|+ 성",
    "berichten|zin|Dag …||(친근) 안녕, ~야|Dag Hua,|후아, 안녕,|+ 이름. Hallo도 돼요",
    "berichten|zin|Met vriendelijke groeten||(격식) 감사합니다 / 드림|Met vriendelijke groeten, Asuka Ito|아스카 이토 드림|groeten 복수 → vriendelijke",
    "berichten|zin|Groetjes||(친근) 안녕, 잘 지내|Groetjes, Asuka|아스카가|",
    "berichten|zin|Dat zal ik doen!||그렇게 할게요!|Kan jij dit aan de lerares zeggen? — Dat zal ik doen!|선생님께 말해 줄래? — 그렇게 할게!|메시지에 답할 때",
    "berichten|zin|Kan jij dit aan de lerares zeggen?||이거 선생님께 말해 줄래?|Ik ben ziek. Kan jij dit aan de lerares zeggen?|나 아파. 선생님께 말해 줄래?|",
    "berichten|zin|Kan jij dit bericht doorgeven?||이 메시지 전해 줄래?|Kan jij dit bericht aan onze baas doorgeven?|이 메시지 상사에게 전해 줄래?|doorgeven = 전달하다",
    "berichten|zin|Kunnen we de afspraak verzetten?||약속을 옮길 수 있을까요?|Kunnen we de afspraak verzetten naar volgende week?|약속을 다음 주로 옮길 수 있을까요?|",
    "berichten|zin|Heb jij die gezien?||그거 봤어?|Het is een kleine, rode paraplu. Heb jij die gezien?|작은 빨간 우산이야. 그거 봤어?|",
    "berichten|zin|Hoe laat begint het examen?||시험은 몇 시에 시작해요?|Hoe laat begint het examen?|시험 몇 시에 시작해요?|",
    "berichten|sv|doorgeven|ik geef door; hij geeft door; heeft doorgegeven|전달하다|Kan je dit aan onze baas doorgeven?|이거 상사에게 전해 줄래?|",
    "berichten|v|sturen|ik stuur; hij stuurt; heeft gestuurd|보내다|Welke berichten heeft Asuka gestuurd?|아스카는 어떤 메시지를 보냈어요?|",
    "berichten|v|krijgen|ik krijg; hij krijgt; heeft gekregen|받다|Heb je mijn bericht gekregen?|내 메시지 받았어?|",
    "berichten|v|verzetten|ik verzet; hij verzet; heeft verzet|(일정을) 옮기다 / (물건을) 옮기다|Ik heb de afspraak naar maandag verzet.|약속을 월요일로 옮겼어요.|과거분사도 verzet",
    "berichten|v|vergeten|ik vergeet; hij vergeet; is vergeten|잊다, 두고 오다|Ik ben mijn sleutels vergeten.|열쇠를 깜빡했어요.|'두고 왔다'는 보통 zijn",
    "berichten|expr|vragen om … te …||~해 달라고 부탁하다|Ze vraagt me om de lamp op tafel te zetten.|그녀는 나에게 램프를 탁자에 놓아 달라고 해요.|te + 동사원형은 맨 끝",
    "berichten|expr|laten weten||알려 주다|Ik wil laten weten dat mijn kind niet kan komen.|우리 아이가 못 간다고 알려드리고 싶어요.|dat 뒤 동사는 끝",

    // ---------------- 아플 때 · 결석 · 지각 ----------------
    "ziek|n|de hoofdpijn|-|두통|Ik heb hoofdpijn en keelpijn.|머리가 아프고 목이 아파요.|",
    "ziek|n|de rugpijn|-|허리 통증, 등 통증|Ik kan vandaag niet komen, omdat ik rugpijn heb.|허리가 아파서 오늘 못 가요.|",
    "ziek|n|de pijnstiller|pijnstillers|진통제|Je kan een pijnstiller nemen.|진통제를 먹어도 돼.|",
    "ziek|n|de honing|-|꿀|Drink dan maar thee met honing.|그럼 꿀 넣은 차를 마셔.|",
    "ziek|n|de afwezigheid|afwezigheden|결석, 부재|Onderwerp: afwezigheid Hina Sato 31/10|제목: 히나 사토 10월 31일 결석|",
    "ziek|n|de tram|trams|트램|Ik heb de tram gemist.|트램을 놓쳤어요.|",
    "ziek|adj|moe||피곤한|Ik heb keelpijn en ik ben heel moe.|목이 아프고 아주 피곤해요.|",
    "ziek|adj|afwezig||결석한, 자리에 없는|Hina is vandaag afwezig.|히나는 오늘 결석이에요.|",
    "ziek|adv|wat later||조금 늦게|Ik zal wat later in de les zijn.|수업에 조금 늦을 거예요.|",
    "ziek|adv|straks||이따가|Tot straks!|이따 봐!|",
    "ziek|adv|daarom||그래서|Ik heb de bus gemist. Daarom kom ik te laat.|버스를 놓쳤어요. 그래서 늦어요.|daarom 다음에 바로 동사",
    "ziek|zin|Wat scheelt er?||어디가 안 좋아?|Ik ben ziek. — Oei, wat scheelt er?|나 아파. — 어머, 어디가 안 좋아?|",
    "ziek|zin|Veel beterschap!||빨리 나아!|Rust goed, veel beterschap!|푹 쉬고, 빨리 나아!|Wens … veel beterschap = ~에게 쾌유를 빌어 줘",
    "ziek|zin|Rust goed!||푹 쉬어!|Drink thee met honing en rust goed!|꿀차 마시고 푹 쉬어!|",
    "ziek|zin|Het spijt me, maar ik kan morgen niet komen.||죄송하지만 내일 못 가요.|Het spijt me, maar ik kan morgen niet komen, omdat ik ziek ben.|죄송하지만 아파서 내일 못 가요.|",
    "ziek|zin|Ik zal wat later zijn.||조금 늦을 거예요.|Ik zal vandaag wat later op het werk zijn, omdat ik de bus heb gemist.|버스를 놓쳐서 오늘 회사에 조금 늦을 거예요.|",
    "ziek|zin|Ik heb een afspraak bij de dokter gemaakt.||병원 예약을 했어요.|Ik kan niet komen werken. Ik heb een afspraak bij de dokter gemaakt.|출근 못 해요. 병원 예약을 했어요.|",
    "ziek|sv|opeten|ik eet op; hij eet op; heeft opgegeten|다 먹다|Je mag de appel morgen opeten.|그 사과 내일 먹어도 돼.|",
    "ziek|v|rusten|ik rust; hij rust; heeft gerust|쉬다|Je moet veel rusten!|많이 쉬어야 해!|",
    "ziek|v|wensen|ik wens; hij wenst; heeft gewenst|바라다, 빌다|Wens Hina veel beterschap!|히나에게 빨리 낫길 바란다고 전해 줘!|",
    "ziek|v|bedoelen|ik bedoel; hij bedoelt; heeft bedoeld|뜻하다, 의미하다|Maar ik bedoel: moet ik naar de school bellen?|그게 아니라, 학교에 전화해야 하냐는 거야.|"
  ];

  var have = {};
  D.words.forEach(function (w) { have[w.nl] = 1; });
  var start = 6000, added = [];
  RAW.forEach(function (line) {
    var f = line.split("|");
    if (have[f[2]]) return;
    have[f[2]] = 1;
    var w = { id: start + added.length, deel: 6, cat: f[0], pos: f[1], nl: f[2], extra: f[3] || "", ko: f[4], ex: f[5] || "", exKo: f[6] || "", note: f[7] || "", art: "", noun: "" };
    if (w.pos === "n") {
      var m = /^(de|het) (.+)$/.exec(w.nl);
      if (m) { w.art = m[1]; w.noun = m[2]; }
      w.plural = w.extra === "-" || w.extra === "=" ? [] : w.extra.split(";").filter(Boolean);
      w.pluralOnly = w.extra === "=";
    }
    added.push(w);
  });
  CATS.forEach(function (c) { if (!D.cats.some(function (x) { return x[0] === c[0]; })) D.cats.push(c); });
  D.words = D.words.concat(added);

  if (window.NOUNS) {
    var hn = {};
    window.NOUNS.forEach(function (n) { hn[n.noun] = 1; });
    added.forEach(function (w) {
      if (w.pos !== "n" || !w.art || w.pluralOnly || hn[w.noun] || w.noun === "VDAB") return;
      hn[w.noun] = 1;
      window.NOUNS.push({ id: window.NOUNS.length, art: w.art, noun: w.noun, ko: w.ko, plural: w.plural || [], hint: "메시지 단어", pic: "", d4: true });
    });
  }
})();
