/* =========================================================
   Deel 4 문법 레슨 (13–20): 집 구하기 · 교통
   교재 Deel 4 "Ondersteunende kennis: grammatica" + 수업 노트 기준
   문제 형식: mc(객관식) · fill(빈칸) · order(단어 블록으로 문장 만들기)
   order: { ko: "한국어 뜻", a: ["정답 문장", "다른 정답(선택)"], ex: "해설" }
   ========================================================= */
window.GRAMMAR_D4 = [
  /* ------------------------------------------------------- 13 */
  {
    id: 13, deel: 4,
    ko: "omdat: 이유 말하기 (동사는 맨 끝!)",
    nl: "Onderschikking: bijzin met omdat",
    emoji: "trein",
    easy: "omdat(~이기 때문에) 뒤에서는 <b>동사가 문장 맨 끝</b>으로 가요. 한국어 '~하기 때문에'처럼요!",
    why: "'왜 버스를 타요?', '왜 이사해요?' 같은 질문에 이유를 말할 때 매일 써요. 교재 연습문제(omdat 문장 만들기)에서 가장 많이 틀리는 부분이에요.",
    terms: [
      ["절", "주어와 동사가 들어 있는 문장 한 조각이에요. 긴 문장은 절 두 개를 이어서 만들어요."],
      ["주절", "혼자서도 문장이 되는 큰 절. 예: <span class='nl'>Ik neem de bus</span> (나는 버스를 타요)"],
      ["종속절 (bijzin)", "혼자서는 문장이 안 되고 주절에 붙는 절. 예: <span class='nl'>omdat ik geen auto heb</span> (내가 차가 없기 때문에)"],
      ["동사1 (persoonsvorm)", "주어에 맞게 모양이 바뀐 동사예요. ik <b>heb</b>, hij <b>heeft</b>, ik <b>kan</b>처럼요."],
      ["동사2", "모양이 안 바뀌는 동사 조각이에요. 동사원형(<span class='nl'>slapen</span>)이나 과거분사(<span class='nl'>gemist</span>)."],
      ["omdat", "'왜냐하면, ~이기 때문에'. 이유를 말하는 연결어예요."]
    ],
    steps: [
      {
        title: "1단계. omdat는 두 문장을 '이유'로 이어요",
        body: "문장 두 개가 있어요. <span class='nl'>Ik neem de bus.</span>(나는 버스를 타요) + <span class='nl'>Ik heb geen auto.</span>(나는 차가 없어요). 두 번째 문장이 첫 번째 문장의 <b>이유</b>예요. 이걸 <b>omdat</b>로 이으면 '차가 없기 때문에 버스를 타요'가 돼요. 쉼표(,)를 omdat 앞에 찍는 게 보통이에요.",
        visual: { type: "blocks", caption: "omdat 뒤의 동사 heb가 맨 끝으로 갔어요!", rows: [
          { words: ["Ik", "heb", "geen auto"], hl: [1], num: true, ko: "원래 문장: 나는 차가 없어요 (동사 2번 자리)" },
          { words: ["omdat", "ik", "geen auto", "heb"], hl: [3], ko: "omdat 절: 동사가 맨 끝!" }
        ] },
        ex: [["Ik neem de bus, omdat ik geen auto heb.", "차가 없어서 버스를 타요."], ["Ik ga te voet, omdat de bakker dichtbij is.", "빵집이 가까워서 걸어가요."], ["Ze verhuizen, omdat hun appartement te klein is.", "아파트가 너무 작아서 그들은 이사해요."]]
      },
      {
        title: "2단계. 규칙은 하나: omdat + 주어 + … + 동사(끝)",
        body: "보통 네덜란드어 문장에서 동사는 <b>2번 자리</b>예요. 그런데 omdat 뒤(종속절)에서는 규칙이 바뀌어요. <b>omdat → 주어 → 나머지 말 → 동사</b> 순서예요.<br>좋은 소식! 한국어도 동사가 맨 끝이죠. '내가 / 차가 / 없기 때문에'. 그래서 omdat 절은 <b>한국어 순서와 똑같다</b>고 생각하면 쉬워요.",
        visual: { type: "blocks", caption: "omdat 절 = 한국어 어순 (동사가 마지막)", rows: [
          { words: ["omdat", "ze", "niet ver van de school", "woont"], hl: [3], ko: "그녀가 / 학교에서 멀지 않은 곳에 / 살기 때문에" },
          { words: ["omdat", "Marokko", "ver", "is"], hl: [3], ko: "모로코가 / 멀기 / 때문에" }
        ] },
        ex: [["Maya gaat te voet naar huis, omdat ze niet ver van de school woont.", "마야는 학교에서 멀지 않은 곳에 살아서 걸어서 집에 가요."], ["Adil neemt het vliegtuig, omdat Marokko ver is.", "모로코가 멀어서 아딜은 비행기를 타요."]]
      },
      {
        title: "3단계. 만드는 방법 3단계 (연습할 때 이렇게!)",
        body: "① 이유 문장을 평소처럼 써요: <span class='nl'>Ik lees graag op de trein.</span><br>② 맨 앞에 <b>omdat</b>를 붙여요: <span class='nl'>omdat ik lees graag op de trein</span> (아직 틀린 문장)<br>③ 주어 바로 뒤에 있던 <b>동사를 빼서 맨 끝</b>으로 옮겨요: <span class='nl'>omdat ik graag op de trein <b>lees</b></span> ✔<br>동사의 모양은 <b>그대로</b>예요. 주어가 ik이면 lees, hij면 leest, wij면 lezen. 끝으로 간다고 동사원형(lezen)으로 바뀌지 않아요!",
        visual: { type: "blocks", caption: "동사 lees를 들어서 맨 끝에 내려놓기", rows: [
          { words: ["omdat", "ik", "lees", "graag", "op de trein"], hl: [2], ko: "② 아직 틀림 (동사가 주어 뒤에 있어요)" },
          { words: ["omdat", "ik", "graag", "op de trein", "lees"], hl: [4], ko: "③ 정답! 동사가 맨 끝" }
        ] },
        ex: [["Ik neem de trein, omdat ik graag op de trein lees.", "기차에서 책 읽는 걸 좋아해서 기차를 타요."], ["Hij neemt de trein, omdat hij graag op de trein leest.", "그는 기차에서 읽는 걸 좋아해서 기차를 타요. (hij → leest)"], ["We nemen de bus, omdat we geen auto hebben.", "우리는 차가 없어서 버스를 타요. (we → hebben)"]]
      },
      {
        title: "4단계. 동사가 두 개일 때: 둘 다 끝으로",
        body: "<b>조동사</b>(kan, wil, moet)나 <b>현재완료</b>(heb + 과거분사)처럼 동사가 두 개면, <b>두 개 모두</b> 끝으로 가요.<br>• 조동사 + 동사원형: <span class='nl'>omdat ik op de bus <b>kan slapen</b></span> (kan → slapen 순서로 외우세요)<br>• 현재완료: <span class='nl'>omdat ik de bus <b>gemist heb</b></span> 또는 <span class='nl'>omdat ik de bus <b>heb gemist</b></span> — 완료형은 두 순서가 <b>모두 맞아요</b>.<br>• 알아두기: 전치사구나 비교 표현(dan …)은 동사 뒤에 올 수도 있어요. <span class='nl'>omdat mijn appartement energiezuiniger <b>is</b> dan het appartement van Yumi</span>. 그래서 동사가 '꼭 마지막 단어'인 건 아니에요. 하지만 처음엔 '동사는 끝'으로 연습하는 게 안전해요.",
        visual: { type: "blocks", caption: "동사 두 개 = 파란 칸 두 개가 함께 끝으로", rows: [
          { words: ["omdat", "ik", "op de bus", "kan", "slapen"], hl: [3], hl2: [4], ko: "버스에서 잘 수 있기 때문에" },
          { words: ["omdat", "ik", "de bus", "gemist", "heb"], hl: [4], hl2: [3], ko: "버스를 놓쳤기 때문에 (heb gemist도 OK)" }
        ] },
        ex: [["Ik ga met de bus op reis, omdat ik op de bus kan slapen.", "버스에서 잘 수 있어서 버스로 여행 가요."], ["Ik ben te laat op school, omdat ik de bus gemist heb.", "버스를 놓쳐서 학교에 늦었어요."], ["Ik ben te laat op school, omdat ik de bus heb gemist.", "(같은 뜻, 순서만 다름)"]]
      },
      {
        title: "5단계. 분리동사는 omdat 뒤에서 다시 붙어요",
        body: "<span class='nl'>meenemen</span>(가져가다), <span class='nl'>overstappen</span>(갈아타다) 같은 분리동사는 보통 문장에서 둘로 나뉘죠: <span class='nl'>Ik <b>neem</b> veel bagage <b>mee</b>.</span> 그런데 omdat 절에서는 동사가 끝으로 가면서 <b>다시 한 단어로 붙어요</b>: <span class='nl'>omdat ik veel bagage <b>meeneem</b></span>.",
        visual: { type: "blocks", caption: "neem … mee → meeneem (끝에서 다시 붙어요)", rows: [
          { words: ["Ik", "neem", "veel bagage", "mee"], hl: [1], hl2: [3], num: true, ko: "보통 문장: 나뉨" },
          { words: ["omdat", "ik", "veel bagage", "meeneem"], hl: [3], ko: "omdat 절: 붙음" }
        ] },
        ex: [["Ik neem de auto, omdat ik veel bagage meeneem.", "짐을 많이 가져가서 차를 타요."], ["Ken is laat, omdat hij in Gent overstapt.", "켄은 겐트에서 갈아타서 늦어요."], ["Ik ben moe, omdat ik vroeg opsta.", "일찍 일어나서 피곤해요."]]
      },
      {
        title: "6단계. graag / niet graag 는 동사 앞에 그대로",
        body: "좋아하는 이유는 <b>graag</b>, 싫어하는 이유는 <b>niet graag</b>로 말해요. omdat 절에서 graag와 niet은 <b>제자리</b>에 있고, 동사만 맨 끝으로 가요.<br>⚠ 교재 연습(19번)에서 자주 하는 실수: 끝으로 간 동사를 <b>동사원형</b>으로 쓰는 것. <span class='nl'>omdat ik graag met de auto <s>rijden</s></span> ✘ → <span class='nl'><b>rijd</b></span> ✔. 주어가 ik이니까 ik-형태(rijd)를 써요. graag 때문이 아니라 <b>주어 때문</b>이에요: hij → rijdt, wij → rijden.",
        visual: { type: "blocks", caption: "niet graag는 그대로, 동사(sta)만 끝으로", rows: [
          { words: ["omdat", "ik", "niet graag", "in de file", "sta"], hl: [4], ko: "차 막히는 걸 싫어하기 때문에" },
          { words: ["omdat", "ik", "graag", "met de auto", "rijd"], hl: [4], ko: "차 타는 걸 좋아하기 때문에" }
        ] },
        ex: [["Ik neem de trein, omdat ik niet graag in de file sta.", "차 막히는 게 싫어서 기차를 타요."], ["Ik neem de auto, omdat ik graag met de auto rijd.", "차 타는 걸 좋아해서 차를 타요."], ["Vera neemt de bus, omdat ze graag op de bus leest.", "베라는 버스에서 읽는 걸 좋아해서 버스를 타요."]]
      },
      {
        title: "7단계. 대답만 할 때 & omdat 절을 앞에 둘 때",
        body: "질문 <span class='nl'>Waarom …?</span>(왜?)에는 omdat 절만으로 대답해도 돼요: <span class='nl'>Waarom neem je de bus? — Omdat ik geen auto heb.</span><br>omdat 절을 <b>문장 앞</b>에 둘 수도 있어요. 그러면 omdat 절 전체가 '1번 자리'가 돼서, 뒤 문장은 <b>동사 → 주어</b> 순서(도치)가 돼요: <span class='nl'>Omdat ik geen auto heb, <b>neem ik</b> de bus.</span> 쉼표 양쪽에 동사가 나란히 와요(heb, neem). 이 모양을 기억하세요!",
        visual: { type: "blocks", caption: "omdat 절(1번 자리) → 동사(2번) → 주어(3번)", rows: [
          { words: ["Omdat ik geen auto heb,", "neem", "ik", "de bus"], hl: [1], num: true, ko: "차가 없어서 나는 버스를 타요" }
        ] },
        ex: [["Waarom neem je de trein? — Omdat de trein goed voor het milieu is.", "왜 기차 타요? — 기차가 환경에 좋으니까요."], ["Omdat ik geen auto heb, neem ik de bus.", "차가 없어서 버스를 타요."], ["Omdat het appartement goedkoop is, wonen ze in Deinze.", "아파트가 싸서 그들은 데인제에 살아요."]]
      }
    ],
    mistakes: [
      "<span class='nl'>omdat ik <s>heb geen auto</s></span> ✘ → <span class='nl'>omdat ik geen auto <b>heb</b></span> ✔ 동사를 끝으로 보내는 걸 잊지 마세요.",
      "<span class='nl'>omdat ik veel bagage <s>meenemen</s></span> ✘ → <span class='nl'><b>meeneem</b></span> ✔ 끝으로 가도 주어(ik)에 맞는 모양!",
      "<span class='nl'>omdat ik veel nodig <s>hebt</s></span> ✘ → <span class='nl'>omdat ik veel nodig <b>heb</b></span> ✔ ik 뒤에는 -t가 없어요.",
      "<span class='nl'>omdat goed voor het milieu is</span> ✘ 주어가 없어요! → <span class='nl'>omdat <b>het</b> goed voor het milieu is</span> ✔"
    ],
    rules: [
      "omdat = 왜냐하면, ~ 때문에 (이유)",
      "omdat + 주어 + … + 동사 (동사는 맨 끝)",
      "동사 모양은 주어에 맞게: ik heb, hij heeft, wij hebben",
      "동사 두 개: kan slapen / gemist heb (또는 heb gemist) 모두 끝으로",
      "분리동사는 끝에서 다시 붙어요: meeneem, overstap, opsta",
      "omdat 절이 앞이면: Omdat …, + 동사 + 주어 …"
    ],
    table: { head: ["보통 문장", "omdat 절", "뜻"], rows: [
      ["Ik ben moe.", "omdat ik moe ben", "피곤하기 때문에"],
      ["Ik koop een huis.", "omdat ik een huis koop", "집을 사기 때문에"],
      ["Ik wil een huis kopen.", "omdat ik een huis wil kopen", "집을 사고 싶기 때문에"],
      ["Ik woon in Leuven.", "omdat ik in Leuven woon", "루벤에 살기 때문에"],
      ["Ik heb de bus gemist.", "omdat ik de bus gemist heb", "버스를 놓쳤기 때문에"],
      ["Ik neem veel bagage mee.", "omdat ik veel bagage meeneem", "짐을 많이 가져가기 때문에"]
    ] },
    examples: [
      ["Ik neem het vliegtuig, omdat het snel is.", "빨라서 비행기를 타요."],
      ["Ik neem de bus niet, omdat ik ver van een bushalte woon.", "버스 정류장에서 멀리 살아서 버스를 안 타요."],
      ["Ik neem de bus, omdat ik op de bus kan slapen.", "버스에서 잘 수 있어서 버스를 타요."],
      ["Ik ga met de fiets, omdat fietsen gezond is.", "자전거가 건강에 좋아서 자전거로 가요."],
      ["Ik ben te laat, omdat ik de bus gemist heb.", "버스를 놓쳐서 늦었어요."],
      ["Omdat het energielabel goed is, is de factuur niet hoog.", "에너지 등급이 좋아서 요금이 많이 안 나와요."]
    ],
    tip: "omdat가 나오면 머릿속으로 한국어 '~하기 때문에'를 떠올리세요. 한국어처럼 동사가 맨 뒤! (omdat = 동사 꼬리 잡기)",
    mc: [
      { q: "올바른 문장은?", opts: ["Ik neem de bus, omdat ik heb geen auto.", "Ik neem de bus, omdat ik geen auto heb.", "Ik neem de bus, omdat heb ik geen auto."], a: 1, ex: "omdat 뒤에서는 동사(heb)가 맨 끝으로 가요." },
      { q: "omdat 뒤(종속절)에서 동사는 어디에 와요?", opts: ["주어 바로 뒤 (2번 자리)", "문장 맨 끝", "문장 맨 앞"], a: 1, ex: "omdat 절은 한국어처럼 동사가 맨 끝이에요." },
      { q: "Yumi en Ken verhuizen, omdat hun appartement te klein ___.", opts: ["is", "zijn", "ben"], a: 0, ex: "주어는 hun appartement(아파트 하나) → 단수라서 is. 위치만 끝이고 모양은 주어에 맞춰요." },
      { q: "올바른 문장은?", opts: ["Ik ga te voet, omdat de supermarkt dichtbij is.", "Ik ga te voet, omdat is de supermarkt dichtbij.", "Ik ga te voet, omdat de supermarkt is dichtbij."], a: 0, ex: "omdat + 주어(de supermarkt) + dichtbij + 동사(is)." },
      { q: "Ik neem de trein, omdat ik op de trein ___.", opts: ["kan lezen", "lees kan", "kunnen lezen"], a: 0, ex: "동사가 두 개면 둘 다 끝으로: kan(주어 ik에 맞춤) + lezen(동사원형)." },
      { q: "Ik ben te laat, omdat ik de bus ___.", opts: ["gemist heb", "gemist hebt", "gemissen heb"], a: 0, ex: "현재완료 heb + gemist가 둘 다 끝으로. 'heb gemist' 순서도 맞아요. ik 뒤에는 heb (t 없음)." },
      { q: "Ik neem de auto, omdat ik veel bagage ___.", opts: ["meeneem", "neem mee", "mee neem"], a: 0, ex: "분리동사는 omdat 절 끝에서 다시 붙어요: meeneem." },
      { q: "'Ik stap in Brugge over.'를 omdat 절로 바꾸면?", opts: ["omdat ik in Brugge overstap", "omdat ik in Brugge stap over", "omdat ik stap in Brugge over"], a: 0, ex: "stap … over → 끝에서 overstap으로 붙어요." },
      { q: "Ik neem de fiets, omdat ik graag ___.", opts: ["fiets", "fietsen", "fietst"], a: 0, ex: "주어가 ik이라서 fiets. 끝으로 가도 동사원형이 되지 않아요." },
      { q: "올바른 문장은?", opts: ["omdat ik niet graag in de file sta", "omdat ik sta niet graag in de file", "omdat ik niet graag in de file staan"], a: 0, ex: "niet graag는 그대로, 동사 sta(ik 형태)만 끝으로." },
      { q: "Vera neemt nooit het vliegtuig, omdat dat slecht voor het milieu ___.", opts: ["is", "zijn", "heeft"], a: 0, ex: "dat(그것) = 단수 → is, 맨 끝으로." },
      { q: "Ik neem de bus, ___ ik heb geen auto. (동사가 주어 바로 뒤에 있어요)", opts: ["want", "omdat"], a: 0, ex: "동사(heb)가 주어 뒤 그대로면 want. omdat이면 'geen auto heb'가 돼야 해요." },
      { q: "Waarom woon je in Deinze? — ___", opts: ["Omdat het appartement goedkoop is.", "Omdat het appartement is goedkoop.", "Omdat is het appartement goedkoop."], a: 0, ex: "대답만 할 때도 omdat 절이라서 동사(is)가 끝이에요." },
      { q: "Omdat ik geen auto heb, ___ de bus.", opts: ["neem ik", "ik neem", "ik neem niet"], a: 0, ex: "omdat 절이 앞(1번 자리)이면 뒤 문장은 동사 → 주어 (도치)." },
      { q: "Ik neem de bus, omdat wij veel bagage ___.", opts: ["hebben", "heb", "heeft"], a: 0, ex: "주어 wij → hebben." }
    ],
    fill: [
      { q: "Ik woon in Deinze, omdat het appartement goedkoop ___. <span class='muted'>(zijn)</span>", a: ["is"], hint: "zijn → het …", ex: "het appartement → is, 맨 끝." },
      { q: "Ik neem de trein, omdat ik op de trein graag ___. <span class='muted'>(lezen)</span>", a: ["lees"], hint: "ik + lezen", ex: "ik lees (e 하나: lezen → lees)." },
      { q: "Adil neemt de auto, omdat hij veel bagage ___. <span class='muted'>(hebben)</span>", a: ["heeft"], hint: "hij + hebben", ex: "hij → heeft." },
      { q: "We nemen de bus, omdat we geen auto ___. <span class='muted'>(hebben)</span>", a: ["hebben"], hint: "we + hebben", ex: "we(wij) → hebben." },
      { q: "Ik ben moe, omdat ik slecht ___ heb. <span class='muted'>(slapen, 과거분사)</span>", a: ["geslapen"], hint: "ge…en", ex: "slapen → geslapen. 'slecht heb geslapen'도 가능하지만 여기선 빈칸 하나." },
      { q: "Ik ga te voet, omdat de bakker niet ver ___. <span class='muted'>(zijn)</span>", a: ["is"], hint: "de bakker …", ex: "de bakker → is." },
      { q: "Ik neem de bus, omdat ik op de bus kan ___. <span class='muted'>(slapen)</span>", a: ["slapen"], hint: "kan + 동사원형", ex: "조동사 kan 뒤에는 동사원형: slapen." },
      { q: "Ik neem de auto, omdat ik veel bagage ___. <span class='muted'>(meenemen)</span>", a: ["meeneem"], hint: "분리동사가 다시 붙어요", ex: "neem … mee → omdat 절 끝에서 meeneem." },
      { q: "Ken is laat, omdat hij in Gent ___. <span class='muted'>(overstappen)</span>", a: ["overstapt"], hint: "hij + overstappen", ex: "hij stapt over → omdat hij … overstapt." },
      { q: "Vera fietst, omdat fietsen gezond ___. <span class='muted'>(zijn)</span>", a: ["is"], hint: "fietsen(자전거 타기) = 하나의 일", ex: "fietsen(자전거 타기)은 하나의 일이라 단수 → is." },
      { q: "Ik neem de trein, omdat ik niet graag in de file ___. <span class='muted'>(staan)</span>", a: ["sta"], hint: "ik + staan", ex: "ik sta. niet graag는 그대로." },
      { q: "Ze verhuizen, omdat ze een baby ___. <span class='muted'>(verwachten)</span>", a: ["verwachten"], hint: "ze(그들) + verwachten", ex: "ze = 그들(복수) → verwachten." },
      { q: "Yumi stuurt een e-mail, omdat ze een appartement gevonden ___. <span class='muted'>(hebben)</span>", a: ["heeft"], hint: "ze(그녀) + hebben", ex: "ze = Yumi(그녀) → heeft. gevonden heeft / heeft gevonden 모두 OK." },
      { q: "Omdat ik geen fiets heb, ___ ik de bus. <span class='muted'>(nemen)</span>", a: ["neem"], hint: "… , 동사 + ik", ex: "omdat 절 뒤 → 동사(neem)가 바로 와요." },
      { q: "Ik blijf thuis, omdat ik ziek ___. <span class='muted'>(zijn)</span>", a: ["ben"], hint: "ik + zijn", ex: "ik ben, 맨 끝." }
    ],
    order: [
      { ko: "차가 없어서 버스를 타요.", a: ["Ik neem de bus, omdat ik geen auto heb."], ex: "omdat + ik + geen auto + heb(끝)." },
      { ko: "마야는 학교에서 멀지 않은 곳에 살아서 걸어서 집에 가요.", a: ["Maya gaat te voet naar huis, omdat ze niet ver van de school woont."], ex: "woont가 맨 끝." },
      { ko: "버스를 놓쳐서 학교에 늦었어요.", a: ["Ik ben te laat op school, omdat ik de bus gemist heb.", "Ik ben te laat op school, omdat ik de bus heb gemist."], ex: "완료형 두 동사는 끝에: gemist heb / heb gemist." },
      { ko: "버스에서 잘 수 있어서 버스로 여행을 가요.", a: ["Ik ga met de bus op reis, omdat ik op de bus kan slapen."], ex: "kan slapen이 끝으로." },
      { ko: "짐을 많이 가져가서 차를 타요.", a: ["Ik neem de auto, omdat ik veel bagage meeneem."], ex: "meeneem은 한 단어로 끝에." },
      { ko: "모로코가 멀어서 아딜은 비행기를 타요.", a: ["Adil neemt het vliegtuig, omdat Marokko ver is."], ex: "omdat Marokko ver is." },
      { ko: "신문 읽는 걸 좋아해서 버스를 타요.", a: ["Ik neem de bus, omdat ik graag de krant lees."], ex: "graag + de krant + lees(끝)." },
      { ko: "아파트가 너무 작아서 그들은 이사해요.", a: ["Ze verhuizen, omdat hun appartement te klein is."], ex: "hun appartement … is." },
      { ko: "차 막히는 게 싫어서 기차를 타요.", a: ["Ik neem de trein, omdat ik niet graag in de file sta."], ex: "niet graag … sta." },
      { ko: "거기 아파트가 더 싸서 그들은 데인제에 살아요.", a: ["Ze wonen in Deinze, omdat het appartement daar goedkoper is."], ex: "goedkoper is가 끝." },
      { ko: "차가 없어서 나는 버스를 타요. (omdat로 시작)", a: ["Omdat ik geen auto heb, neem ik de bus."], ex: "Omdat … heb, + neem ik (도치)." },
      { ko: "(왜 기차 타요?) 기차가 환경에 좋으니까요.", a: ["Omdat de trein goed voor het milieu is."], ex: "대답만 할 때도 동사(is)는 끝." }
    ]
  },

  /* ------------------------------------------------------- 14 */
  {
    id: 14, deel: 4,
    ko: "en · maar · want · of: 순서 그대로 잇기",
    nl: "Nevenschikking: en, maar, want, of",
    emoji: "trein",
    easy: "en(그리고), maar(하지만), want(왜냐하면), of(또는) 뒤에서는 <b>순서가 바뀌지 않아요</b>. 문장 두 개를 그냥 붙이면 끝!",
    why: "omdat보다 쉬워서 말할 때 훨씬 자주 써요. 특히 want와 omdat는 뜻이 같은데 순서가 달라서, 둘을 함께 익히면 실수가 확 줄어요.",
    terms: [
      ["연결어 (voegwoord)", "두 문장을 이어 주는 작은 말이에요. 예: en, maar, want, of, omdat"],
      ["대등 연결 (nevenschikking)", "두 문장이 '동등하게' 나란히 서는 연결. 뒤 문장의 순서가 그대로예요. en, maar, want, of"],
      ["종속 연결 (onderschikking)", "뒤 문장이 앞 문장에 '매달리는' 연결. 동사가 끝으로 가요. omdat (13과)"]
    ],
    steps: [
      {
        title: "1단계. 네 가지 연결어의 뜻",
        body: "<b>en</b> = 그리고 (더하기, 나열)<br><b>maar</b> = 하지만, 그런데 (반대 ><)<br><b>want</b> = 왜냐하면 (이유: 왜?)<br><b>of</b> = 또는, 아니면 (선택)<br>네 개 모두 <b>뒤 문장을 건드리지 않아요</b>. 원래 문장 그대로 '주어 + 동사 …'예요.",
        visual: { type: "pictures", items: [["huis", "en", "그리고"], ["auto", "maar", "하지만"], ["trein", "want", "왜냐하면"], ["fiets", "of", "또는"]] },
        ex: [["Maya heeft keelpijn en ze heeft koorts.", "마야는 목이 아프고 열도 나요."], ["We wonen ver van het werk, maar we hebben een auto.", "직장에서 멀지만 차가 있어요."], ["Wij gaan verhuizen, want ons appartement is te klein.", "우리는 이사해요, 아파트가 너무 작거든요."]]
      },
      {
        title: "2단계. 그냥 두 문장을 붙이면 돼요",
        body: "문장1 + 연결어 + 문장2. 문장2는 <b>평소 순서</b>(주어 1번, 동사 2번)예요. 연결어는 자리 번호에 <b>들어가지 않아요</b>(0번 자리). 그래서 want 뒤의 주어가 1번, 동사가 2번이에요.",
        visual: { type: "blocks", caption: "want는 0번! 뒤 문장은 주어(1) → 동사(2) 그대로", rows: [
          { words: ["Ik ga te voet naar huis,", "want", "ik", "heb", "de bus", "gemist"], hl: [3], hl2: [5], ko: "버스를 놓쳐서 걸어서 집에 가요" },
          { words: ["Ik wil met de fiets boodschappen doen,", "maar", "ik", "heb", "geen fiets"], hl: [3], ko: "자전거로 장 보고 싶지만 자전거가 없어요" }
        ] },
        ex: [["Ik ga te voet naar huis, want ik heb de bus gemist.", "버스를 놓쳐서 걸어서 집에 가요."], ["Ik wil boodschappen met de fiets doen, maar ik heb geen fiets.", "자전거로 장 보고 싶지만 자전거가 없어요."]]
      },
      {
        title: "3단계. want vs omdat: 뜻은 같고 순서만 달라요",
        body: "둘 다 '왜냐하면'이에요. 차이는 딱 하나, <b>동사 위치</b>예요.<br>• <b>want</b> + 주어 + <b>동사</b> + … (순서 그대로)<br>• <b>omdat</b> + 주어 + … + <b>동사</b> (동사 맨 끝)<br>말할 때 omdat 순서가 헷갈리면 want를 써도 뜻이 통해요. 하지만 시험·숙제에서 omdat를 요구하면 꼭 동사를 끝으로!",
        visual: { type: "twobox",
          left: { title: "WANT", note: "순서 그대로", items: [["want ik heb geen auto", "차가 없거든요"], ["want een auto is duur", "차는 비싸거든요"]] },
          right: { title: "OMDAT", note: "동사는 끝", items: [["omdat ik geen auto heb", "차가 없기 때문에"], ["omdat een auto duur is", "차가 비싸기 때문에"]] } },
        ex: [["Ik neem altijd de bus, want een auto is duur.", "차가 비싸서 항상 버스를 타요."], ["Ik neem altijd de bus, omdat een auto duur is.", "(같은 뜻)"], ["Ik neem altijd de trein, want ik lees graag op de trein.", "기차에서 읽는 걸 좋아해서 항상 기차를 타요."]]
      },
      {
        title: "4단계. of 로 질문하기 & 쉼표",
        body: "<b>of</b>는 두 가지 중 하나를 고를 때 써요. 교재 첫 페이지 질문처럼요: <span class='nl'>Woon je in een huis of een appartement?</span> 문장 두 개를 이을 때도 써요: <span class='nl'>Neem je de bus of neem je de trein?</span><br>쉼표: <b>want, maar</b> 앞에는 보통 쉼표(,)를 찍어요. <b>en, of</b> 앞에는 보통 안 찍어요.",
        ex: [["Woon je in een huis of een appartement?", "주택에 살아요, 아파트에 살아요?"], ["Neem je de bus of neem je de trein?", "버스 타? 아니면 기차 타?"], ["Heb je een bad of een douche?", "욕조가 있어요, 샤워기가 있어요?"]]
      },
      {
        title: "5단계. 집·교통 설명에 바로 쓰기",
        body: "집이나 출근 방법을 설명할 때 이 네 개만 있으면 문장이 길고 자연스러워져요. en으로 장점을 더하고, maar로 단점을 말하고, want로 이유를 붙여 보세요.",
        ex: [["We hebben een ruimere woonkamer en we hebben nu drie slaapkamers.", "거실이 더 넓어졌고 이제 침실이 세 개예요."], ["Het is op de derde verdieping, maar er is een lift.", "4층(셋째 위층)이지만 엘리베이터가 있어요."], ["Ik neem de trein, want ik sta niet graag in de file.", "차 막히는 게 싫어서 기차를 타요."]]
      }
    ],
    mistakes: [
      "<span class='nl'>want ik <s>geen auto heb</s></span> ✘ → <span class='nl'>want ik <b>heb</b> geen auto</span> ✔ want 뒤에서 동사를 끝으로 보내면 안 돼요.",
      "<span class='nl'>omdat ik <s>heb</s> geen auto</span> ✘ → <span class='nl'>omdat ik geen auto <b>heb</b></span> ✔ omdat과 want를 섞지 마세요.",
      "<span class='nl'>want <s>heb ik</s> geen auto</span> ✘ 연결어는 자리 번호가 없어요. 뒤 문장은 주어부터!"
    ],
    rules: [
      "en = 그리고 · maar = 하지만 · want = 왜냐하면 · of = 또는",
      "이 네 개 뒤에서는 순서 그대로: 주어 + 동사 + …",
      "want(순서 그대로) ↔ omdat(동사 끝): 뜻은 같아요",
      "want, maar 앞에는 쉼표가 보통이에요"
    ],
    table: { head: ["연결어", "뜻", "예문"], rows: [
      ["en", "그리고", "Er is een badkamer en er is een aparte wc."],
      ["maar", "하지만", "Het appartement is mooi, maar het is duur."],
      ["want", "왜냐하면", "Ik neem de bus, want ik heb geen auto."],
      ["of", "또는", "Neem je de bus of de trein?"],
      ["omdat", "왜냐하면 (동사 끝)", "Ik neem de bus, omdat ik geen auto heb."]
    ] },
    examples: [
      ["Ik neem nooit de trein, want ik heb een auto.", "차가 있어서 기차는 절대 안 타요."],
      ["Ik heb een auto, maar ik neem graag de trein.", "차가 있지만 기차 타는 걸 좋아해요."],
      ["Yumi werkt in Deinze en Ken werkt in Gent.", "유미는 데인제에서, 켄은 겐트에서 일해요."],
      ["Het appartement is groot, maar het is niet duur.", "아파트가 크지만 비싸지 않아요."],
      ["Ga je met de fiets of met de bus?", "자전거로 가? 버스로 가?"]
    ],
    tip: "want는 '그냥 붙이기', omdat는 '동사 꼬리 잡기'. 헷갈리면 want로 말해도 OK!",
    mc: [
      { q: "올바른 것은? Ik ga te voet naar huis, …", opts: ["want ik heb de bus gemist.", "want ik de bus gemist heb.", "want heb ik de bus gemist."], a: 0, ex: "want 뒤는 순서 그대로: ik(주어) heb(동사) … gemist." },
      { q: "want의 뜻은?", opts: ["왜냐하면", "하지만", "또는"], a: 0, ex: "want = 이유 (waarom?)." },
      { q: "maar의 뜻은?", opts: ["그리고", "하지만, 그런데", "왜냐하면"], a: 1, ex: "maar = 반대(><)." },
      { q: "Woon je in een huis ___ in een appartement?", opts: ["of", "en", "want"], a: 0, ex: "둘 중 하나를 고르는 질문 → of." },
      { q: "We wonen ver van het werk, ___ we hebben een auto.", opts: ["maar", "want", "of"], a: 0, ex: "멀다 ↔ 차가 있다 (반대) → maar." },
      { q: "Wij gaan verhuizen, ___ ons appartement is te klein.", opts: ["want", "maar", "of"], a: 0, ex: "이사하는 이유 → want." },
      { q: "Maya heeft keelpijn ___ ze heeft koorts.", opts: ["en", "maar", "of"], a: 0, ex: "아픈 것을 하나 더 더함 → en." },
      { q: "'want ik heb geen auto'와 같은 뜻의 omdat 절은?", opts: ["omdat ik geen auto heb", "omdat ik heb geen auto", "omdat heb ik geen auto"], a: 0, ex: "omdat이면 동사 heb가 끝으로." },
      { q: "<b>틀린</b> 문장은?", opts: ["Ik neem de bus, want ik heb geen auto.", "Ik neem de bus, omdat ik geen auto heb.", "Ik neem de bus, want ik geen auto heb."], a: 2, ex: "want 뒤에서 동사를 끝으로 보내면 틀려요." },
      { q: "Ik wil boodschappen met de fiets doen, maar ik ___ geen fiets.", opts: ["heb", "hebben", "heeft"], a: 0, ex: "maar 뒤도 보통 문장: ik heb." },
      { q: "Neem je de bus ___ neem je de trein?", opts: ["of", "want", "maar"], a: 0, ex: "선택 → of." },
      { q: "Het appartement is mooi, maar het ___ duur.", opts: ["is", "zijn", "duur is"], a: 0, ex: "maar 뒤 순서 그대로: het is duur." },
      { q: "Het appartement is op de derde verdieping, ___ er is een lift.", opts: ["maar", "want", "of"], a: 0, ex: "높은 층(불편) ↔ 엘리베이터 있음(좋음) → maar." },
      { q: "Ik neem de trein, ___ ik lees graag op de trein.", opts: ["want", "maar", "of"], a: 0, ex: "기차를 타는 이유 → want." },
      { q: "Ik neem nooit de bus, want ik ___ niet graag met de bus.", opts: ["rijd", "rijden", "rijdt"], a: 0, ex: "want 뒤 보통 문장: ik rijd (ik 뒤 t 없음)." }
    ],
    fill: [
      { q: "Ik neem altijd de bus, ___ een auto is duur. <span class='muted'>(왜냐하면)</span>", a: ["want"], hint: "w…", ex: "뒤 순서가 그대로(een auto is)라서 want." },
      { q: "Ik heb een auto, ___ ik neem graag de trein. <span class='muted'>(하지만)</span>", a: ["maar"], hint: "m…", ex: "반대 → maar." },
      { q: "Er is een badkamer ___ er is een aparte wc. <span class='muted'>(그리고)</span>", a: ["en"], hint: "e…", ex: "더하기 → en." },
      { q: "Wil je koffie ___ thee? <span class='muted'>(또는)</span>", a: ["of"], hint: "o…", ex: "선택 → of." },
      { q: "Ik ga te voet, want de bakker ___ dichtbij. <span class='muted'>(zijn)</span>", a: ["is"], hint: "want 뒤 순서 그대로", ex: "de bakker is dichtbij." },
      { q: "Ik neem de trein, want ik ___ graag op de trein. <span class='muted'>(lezen)</span>", a: ["lees"], hint: "ik + lezen", ex: "ik lees." },
      { q: "We hebben een ruimere woonkamer en we ___ nu drie slaapkamers. <span class='muted'>(hebben)</span>", a: ["hebben"], hint: "we + hebben", ex: "en 뒤도 순서 그대로: we hebben." },
      { q: "Ken neemt de trein, want hij ___ in het station van Gent. <span class='muted'>(werken)</span>", a: ["werkt"], hint: "hij + werken", ex: "hij werkt." },
      { q: "Het appartement is groot, maar het ___ niet duur. <span class='muted'>(zijn)</span>", a: ["is"], hint: "het + zijn", ex: "het is niet duur." },
      { q: "Ik neem de bus, want ik ___ geen auto. <span class='muted'>(hebben)</span>", a: ["heb"], hint: "ik + hebben", ex: "want ik heb geen auto." },
      { q: "'want ik heb geen auto' → omdat ik geen auto ___.", a: ["heb"], hint: "동사를 끝으로", ex: "omdat ik geen auto heb." },
      { q: "Ik blijf thuis, want ik ___ ziek. <span class='muted'>(zijn)</span>", a: ["ben"], hint: "ik + zijn", ex: "ik ben ziek." },
      { q: "Vera neemt haar fiets mee, want ze ___ graag op vakantie. <span class='muted'>(fietsen)</span>", a: ["fietst"], hint: "ze(그녀) + fietsen", ex: "ze fietst." },
      { q: "Yumi werkt in Deinze, ___ Ken werkt in Gent. <span class='muted'>(그리고 / 하지만)</span>", a: ["en", "maar"], hint: "e… / m…", ex: "둘 다 가능: 나열(en) 또는 대조(maar)." },
      { q: "Wij gaan verhuizen, want ons appartement ___ te klein. <span class='muted'>(zijn)</span>", a: ["is"], hint: "ons appartement + zijn", ex: "ons appartement is te klein." }
    ],
    order: [
      { ko: "우리 아파트가 너무 작아서 우리는 이사해요. (want)", a: ["Wij gaan verhuizen, want ons appartement is te klein."], ex: "want + 순서 그대로." },
      { ko: "직장에서 멀지만 우리는 차가 있어요.", a: ["We wonen ver van het werk, maar we hebben een auto."], ex: "maar + we hebben." },
      { ko: "버스를 놓쳐서 걸어서 집에 가요. (want)", a: ["Ik ga te voet naar huis, want ik heb de bus gemist."], ex: "want ik heb … gemist." },
      { ko: "자전거로 장을 보고 싶지만 자전거가 없어요.", a: ["Ik wil boodschappen met de fiets doen, maar ik heb geen fiets.", "Ik wil met de fiets boodschappen doen, maar ik heb geen fiets."], ex: "wil … doen, maar ik heb …" },
      { ko: "마야는 목이 아프고 열이 나요.", a: ["Maya heeft keelpijn en ze heeft koorts."], ex: "en + ze heeft." },
      { ko: "버스 타? 아니면 기차 타?", a: ["Neem je de bus of neem je de trein?"], ex: "of로 두 질문 연결." },
      { ko: "차가 비싸서 항상 버스를 타요. (want)", a: ["Ik neem altijd de bus, want een auto is duur."], ex: "want een auto is duur." },
      { ko: "차가 비싸서 항상 버스를 타요. (omdat)", a: ["Ik neem altijd de bus, omdat een auto duur is."], ex: "omdat → duur is (동사 끝)." },
      { ko: "4층(셋째 위층)이지만 엘리베이터가 있어요.", a: ["Het is op de derde verdieping, maar er is een lift."], ex: "maar er is een lift." },
      { ko: "욕실이 두 개 있고 별도 화장실도 두 개 있어요.", a: ["Er zijn twee badkamers en er zijn twee aparte wc's."], ex: "en으로 연결." },
      { ko: "아파트가 예쁘지만 비싸요.", a: ["Het appartement is mooi, maar het is duur."], ex: "maar het is duur." },
      { ko: "기차에서 읽는 걸 좋아해서 항상 기차를 타요. (want)", a: ["Ik neem altijd de trein, want ik lees graag op de trein."], ex: "want ik lees graag …" }
    ]
  },

  /* ------------------------------------------------------- 15 */
  {
    id: 15, deel: 4,
    ko: "er is / er zijn: ~이 있어요",
    nl: "Er als voorlopig subject",
    emoji: "huis",
    easy: "집을 설명할 때 '~이 있어요'는 <b>er is</b>(하나), <b>er zijn</b>(여러 개)로 말해요.",
    why: "집 광고(Immoweb), 집 소개, 동네 설명은 거의 다 'Er is … / Er zijn …'로 시작해요. 이것만 알면 내 집을 바로 설명할 수 있어요.",
    terms: [
      ["er", "여기서는 뜻이 없는 '자리 채우기' 말이에요. 영어 there is의 there와 비슷해요."],
      ["정해지지 않은 것", "처음 말하는 것, '어떤 ~'. een, geen, 숫자(twee, drie), 관사 없는 명사가 붙어요."],
      ["정해진 것", "이미 아는 '그' 것. de, het, mijn, ons 같은 말이 붙어요."],
      ["셀 수 없는 명사", "하나, 둘 셀 수 없는 것. water, gas, verkeer, centrale verwarming"]
    ],
    steps: [
      {
        title: "1단계. 하나면 er is, 여러 개면 er zijn",
        body: "<b>Er is</b> + 하나 / 셀 수 없는 것: <span class='nl'>Er is een lift.</span> <span class='nl'>Er is centrale verwarming.</span><br><b>Er zijn</b> + 여러 개: <span class='nl'>Er zijn drie slaapkamers.</span><br>is/zijn은 er가 아니라 <b>뒤에 오는 명사</b>를 보고 골라요.",
        visual: { type: "twobox",
          left: { title: "ER IS", note: "하나 · 셀 수 없는 것", items: [["Er is een lift.", "엘리베이터가 있어요."], ["Er is een tuin.", "정원이 있어요."], ["Er is centrale verwarming.", "중앙난방이 있어요."]] },
          right: { title: "ER ZIJN", note: "두 개 이상 (복수)", items: [["Er zijn twee badkamers.", "욕실이 두 개 있어요."], ["Er zijn drie slaapkamers.", "침실이 세 개 있어요."], ["Er zijn veel winkels.", "가게가 많아요."]] } },
        ex: [["Er is een badkamer met douche.", "샤워실이 있는 욕실이 있어요."], ["Er zijn twee aparte wc's.", "별도 화장실이 두 개 있어요."], ["Er is weinig verkeer in die straat.", "그 거리는 차가 별로 없어요."]]
      },
      {
        title: "2단계. 언제 er를 써요? '처음 말하는 것'일 때",
        body: "교재 설명: 진짜 주어가 <b>정해지지 않은 것</b>(een, geen, 숫자, 관사 없음)이고 문장 뒤쪽에 있으면 <b>er</b>로 시작해요.<br>반대로 <b>정해진 것</b>(de, het, mijn)이면 er 없이 보통 문장으로 말해요.<br>• <span class='nl'>Er is een badkamer.</span> (욕실이 하나 있어요 — 처음 소개)<br>• <span class='nl'>De badkamer is groot.</span> (그 욕실은 커요 — 이미 아는 욕실)",
        visual: { type: "blocks", caption: "een → er is … / de → er 없이", rows: [
          { words: ["Er", "is", "een badkamer"], hl: [1], num: true, ko: "욕실이 하나 있어요" },
          { words: ["De badkamer", "is", "groot"], hl: [1], num: true, ko: "그 욕실은 커요" }
        ] },
        ex: [["Er is een terras. Het terras is klein.", "테라스가 있어요. 그 테라스는 작아요."], ["Er zijn twee slaapkamers. De slaapkamers zijn licht.", "침실이 두 개 있어요. 침실들은 밝아요."]]
      },
      {
        title: "3단계. '없어요'는 er is geen / er zijn geen",
        body: "있다의 반대는 <b>geen</b>을 써요. een → geen, 숫자 → geen, 관사 없는 명사 앞 → geen.<br><span class='nl'>Er is een lift.</span> → <span class='nl'>Er is <b>geen</b> lift.</span><br><span class='nl'>Er zijn twee bussen.</span> → <span class='nl'>Er zijn <b>geen</b> bussen.</span><br><span class='nl'>Er is centrale verwarming.</span> → <span class='nl'>Er is <b>geen</b> centrale verwarming.</span><br>niet이 아니라 geen이에요! (<span class='nl'>er is niet een lift</span> ✘)",
        ex: [["Er is geen zolder.", "다락방이 없어요."], ["Er is geen autostaanplaats of garage.", "주차 자리나 차고가 없어요."], ["Er zijn geen bussen 's avonds.", "저녁에는 버스가 없어요."]]
      },
      {
        title: "4단계. 질문: Is er …? / Zijn er …? / Hoeveel … zijn er?",
        body: "질문할 때는 동사를 앞으로: <span class='nl'><b>Is er</b> een lift?</span> <span class='nl'><b>Zijn er</b> twee badkamers?</span><br>'몇 개'를 물을 때는 <span class='nl'>Hoeveel slaapkamers <b>zijn er</b>?</span> (Hoeveel 뒤 명사가 복수라서 zijn)<br>대답: <span class='nl'>Ja, er is een lift.</span> / <span class='nl'>Nee, er is geen lift.</span>",
        visual: { type: "blocks", caption: "질문 = 동사가 1번 (또는 의문사 다음 2번)", rows: [
          { words: ["Is", "er", "een lift"], hl: [0], num: true, ko: "엘리베이터 있어요?" },
          { words: ["Hoeveel slaapkamers", "zijn", "er"], hl: [1], num: true, ko: "침실이 몇 개예요?" }
        ] },
        ex: [["Is er een lift of een trap?", "엘리베이터가 있어요, 계단이 있어요?"], ["Hoeveel verdiepingen zijn er?", "몇 층이에요?"], ["Is het appartement nog vrij?", "(참고) 아파트가 아직 비었나요? — 정해진 것이라 er 없음"]]
      },
      {
        title: "5단계. 장소를 앞에 두면: 장소 + is/zijn + er + …",
        body: "집을 층별로 설명할 때 장소를 먼저 말하는 경우가 많아요. 그러면 동사가 2번 자리를 지키고, <b>er는 동사 뒤</b>로 가요.<br><span class='nl'>Op het gelijkvloers <b>is er</b> een ingerichte keuken.</span><br><span class='nl'>In de kelder <b>zijn er</b> twee autostaanplaatsen.</span><br>(네덜란드에서는 이때 er를 빼기도 하지만, 벨기에에서는 'is er / zijn er'를 아주 많이 써요.)",
        visual: { type: "blocks", caption: "장소(1) → 동사(2) → er(3) → 무엇", rows: [
          { words: ["Op het gelijkvloers", "is", "er", "een keuken"], hl: [1], num: true, ko: "지상층에 주방이 있어요" },
          { words: ["In de kelder", "zijn", "er", "twee autostaanplaatsen"], hl: [1], num: true, ko: "지하에 주차 자리가 두 개 있어요" }
        ] },
        ex: [["Op het gelijkvloers is er een ingerichte keuken, een woonkamer en een aparte wc.", "지상층에는 설비된 주방, 거실, 별도 화장실이 있어요."], ["Op de eerste verdieping is er een kleine slaapkamer.", "2층(첫째 위층)에는 작은 침실이 있어요."], ["Gelukkig is er een lift.", "다행히 엘리베이터가 있어요."]]
      }
    ],
    mistakes: [
      "<span class='nl'><s>Er is</s> drie slaapkamers</span> ✘ → <span class='nl'>Er <b>zijn</b> drie slaapkamers</span> ✔ 여러 개면 zijn.",
      "<span class='nl'>Er is <s>niet een</s> lift</span> ✘ → <span class='nl'>Er is <b>geen</b> lift</span> ✔",
      "<span class='nl'><s>Er is de</s> badkamer</span> ✘ 정해진 것(de)에는 er를 쓰지 않아요 → <span class='nl'>De badkamer is boven.</span>",
      "참고: 교재 예문 <span class='nl'>Er is een wasmachine en een droogkast.</span>처럼 en으로 나열할 때 첫 단어가 하나면 is도 자주 써요. 헷갈리면 처음엔 하나씩 말해도 좋아요."
    ],
    rules: [
      "er is + 하나 / 셀 수 없는 것",
      "er zijn + 여러 개",
      "부정: er is geen … / er zijn geen …",
      "질문: Is er …? / Zijn er …? / Hoeveel … zijn er?",
      "장소가 앞이면: Op … is er … / In … zijn er …"
    ],
    table: { head: ["있어요", "없어요", "질문"], rows: [
      ["Er is een lift.", "Er is geen lift.", "Is er een lift?"],
      ["Er zijn twee badkamers.", "Er zijn geen badkamers.", "Zijn er twee badkamers?"],
      ["Er is centrale verwarming.", "Er is geen centrale verwarming.", "Is er centrale verwarming?"],
      ["Er is een tuin.", "Er is geen tuin.", "Hoeveel tuinen zijn er?"]
    ] },
    examples: [
      ["Er is een klein terras.", "작은 테라스가 있어요."],
      ["Er is één slaapkamer.", "침실이 하나 있어요."],
      ["Er is een zolder en er is een tuin met een terras.", "다락방이 있고, 테라스 있는 정원이 있어요."],
      ["Er is geen kelder.", "지하실은 없어요."],
      ["Er zijn drie slaapkamers: 2 grote en 1 kleine.", "침실이 세 개예요: 큰 방 둘, 작은 방 하나."],
      ["Is er een garage? Nee, maar er is een autostaanplaats.", "차고 있어요? 아니요, 하지만 주차 자리는 있어요."]
    ],
    tip: "집 소개는 이 공식으로: Ik woon in … + Er is … + Er zijn … + Er is geen …",
    mc: [
      { q: "___ een lift.", opts: ["Er is", "Er zijn", "Het is"], a: 0, ex: "een lift = 하나 → er is." },
      { q: "___ drie slaapkamers.", opts: ["Er zijn", "Er is", "Zijn er"], a: 0, ex: "세 개 = 복수 → er zijn. (Zijn er는 질문)" },
      { q: "Er is ___ zolder. (다락방이 없어요)", opts: ["geen", "niet", "niet een"], a: 0, ex: "een + 명사의 부정 → geen." },
      { q: "Hoeveel slaapkamers ___?", opts: ["zijn er", "er zijn", "is er"], a: 0, ex: "질문이라 동사가 er 앞. 복수 → zijn er." },
      { q: "___ er een lift?", opts: ["Is", "Zijn", "Heeft"], a: 0, ex: "하나 → Is er …?" },
      { q: "이미 아는 '그 욕실'이 커요: ___ is groot.", opts: ["De badkamer", "Er is een badkamer", "Er de badkamer"], a: 0, ex: "정해진 것(de)은 er 없이 보통 문장." },
      { q: "'Er is centrale verwarming.'의 부정은?", opts: ["Er is geen centrale verwarming.", "Er is niet centrale verwarming.", "Er is centrale verwarming geen."], a: 0, ex: "관사 없는 명사의 부정 → geen." },
      { q: "Er ___ geen bussen 's avonds.", opts: ["zijn", "is"], a: 0, ex: "bussen = 복수 → zijn." },
      { q: "In de kelder ___ twee autostaanplaatsen.", opts: ["zijn er", "er zijn", "is er"], a: 0, ex: "장소가 앞 → 동사(zijn) 2번, er 3번." },
      { q: "Op het gelijkvloers ___ een keuken.", opts: ["is er", "er is", "zijn er"], a: 0, ex: "장소 + is + er + 하나." },
      { q: "Er is ___ aparte wc. (하나 있어요)", opts: ["een", "geen", "de"], a: 0, ex: "있음, 하나 → een." },
      { q: "Er zijn ___ autostaanplaatsen. (2개)", opts: ["twee", "een", "geen een"], a: 0, ex: "숫자 + 복수명사." },
      { q: "Is er een tuin? — Nee, ___", opts: ["er is geen tuin.", "er is niet een tuin.", "er is geen een tuin."], a: 0, ex: "Nee, er is geen tuin." },
      { q: "올바른 문장은?", opts: ["Er is een badkamer met douche.", "Er is de badkamer met douche.", "Er zijn een badkamer met douche."], a: 0, ex: "처음 소개 + 하나 → Er is een …" },
      { q: "___ veel verkeer in die straat.", opts: ["Er is", "Er zijn"], a: 0, ex: "verkeer(교통량)는 셀 수 없는 말 → er is." }
    ],
    fill: [
      { q: "Er ___ een ruime berging. <span class='muted'>(zijn)</span>", a: ["is"], hint: "하나", ex: "een berging → is." },
      { q: "Er ___ twee badkamers. <span class='muted'>(zijn)</span>", a: ["zijn"], hint: "여러 개", ex: "twee badkamers → zijn." },
      { q: "Er is ___ lift. <span class='muted'>(없어요)</span>", a: ["geen"], hint: "g…", ex: "없어요 → geen." },
      { q: "Er zijn ___ slaapkamers. <span class='muted'>(3)</span>", a: ["drie"], hint: "숫자를 글자로", ex: "3 = drie." },
      { q: "Hoeveel verdiepingen ___ er? <span class='muted'>(zijn)</span>", a: ["zijn"], hint: "복수", ex: "verdiepingen(복수) → zijn er." },
      { q: "___ er een tuin? <span class='muted'>(질문, zijn)</span>", a: ["Is"], hint: "하나", ex: "Is er een tuin?" },
      { q: "Er ___ geen autostaanplaats of garage. <span class='muted'>(zijn)</span>", a: ["is"], hint: "하나씩", ex: "단수 명사 → is." },
      { q: "Er zijn ___ bussen 's avonds. <span class='muted'>(없어요)</span>", a: ["geen"], hint: "g…", ex: "복수도 geen." },
      { q: "In de kelder ___ er een wasmachine. <span class='muted'>(zijn)</span>", a: ["is"], hint: "장소 + 동사 + er", ex: "een wasmachine → is er." },
      { q: "Er ___ veel winkels in de buurt. <span class='muted'>(zijn)</span>", a: ["zijn"], hint: "winkels = 복수", ex: "veel winkels → zijn." },
      { q: "Er is ___ klein terras. <span class='muted'>(하나 있어요)</span>", a: ["een"], hint: "e…", ex: "een klein terras." },
      { q: "Op de eerste verdieping zijn ___ twee slaapkamers.", a: ["er"], hint: "자리 채우는 말", ex: "장소 + zijn + er + …" },
      { q: "Er is ___ centrale verwarming. <span class='muted'>(없어요)</span>", a: ["geen"], hint: "g…", ex: "관사 없는 명사 → geen." },
      { q: "___ er twee aparte wc's? <span class='muted'>(질문, zijn)</span>", a: ["Zijn"], hint: "복수 질문", ex: "Zijn er …?" },
      { q: "Er ___ weinig verkeer in die straat. <span class='muted'>(zijn)</span>", a: ["is"], hint: "셀 수 없는 말", ex: "verkeer → is." }
    ],
    order: [
      { ko: "엘리베이터가 없어요.", a: ["Er is geen lift."], ex: "Er is geen …" },
      { ko: "침실이 세 개 있어요.", a: ["Er zijn drie slaapkamers."], ex: "복수 → zijn." },
      { ko: "샤워실이 있는 욕실이 있어요.", a: ["Er is een badkamer met douche."], ex: "Er is een … met …" },
      { ko: "엘리베이터 있어요?", a: ["Is er een lift?"], ex: "질문: Is er …?" },
      { ko: "침실이 몇 개예요?", a: ["Hoeveel slaapkamers zijn er?"], ex: "Hoeveel + 명사 + zijn er?" },
      { ko: "지하에 주차 자리가 두 개 있어요. (In de kelder로 시작)", a: ["In de kelder zijn er twee autostaanplaatsen."], ex: "장소 + zijn + er." },
      { ko: "지상층에 주방이 있어요. (Op het gelijkvloers로 시작)", a: ["Op het gelijkvloers is er een keuken."], ex: "장소 + is + er." },
      { ko: "정원이 없어요.", a: ["Er is geen tuin."], ex: "geen tuin." },
      { ko: "중앙난방이 있어요.", a: ["Er is centrale verwarming."], ex: "관사 없이 is." },
      { ko: "다행히 엘리베이터가 있어요.", a: ["Gelukkig is er een lift."], ex: "Gelukkig(1) + is(2) + er." },
      { ko: "제 동네에는 가게가 많아요.", a: ["Er zijn veel winkels in mijn buurt.", "In mijn buurt zijn er veel winkels."], ex: "veel winkels → zijn." },
      { ko: "다락방은 있지만 지하실은 없어요.", a: ["Er is een zolder, maar er is geen kelder."], ex: "maar로 연결." }
    ]
  },

  /* ------------------------------------------------------- 16 */
  {
    id: 16, deel: 4,
    ko: "geen과 niet: '없어요'와 '안 해요'",
    nl: "Negatie met geen en niet",
    emoji: "auto",
    easy: "명사를 '하나도 없다'고 할 때는 <b>geen</b>, 나머지는 모두 <b>niet</b>예요. niet은 위치가 중요해요!",
    why: "'차가 없어요', '매일 버스를 타지는 않아요', '시내에 사는 건 싫어요'처럼 부정은 매일 써요. 교재 109쪽 규칙을 예문으로 연습해요.",
    terms: [
      ["부정", "'아니다, 안 하다, 없다'라고 말하는 것이에요."],
      ["geen", "'하나도 없는'. een + 명사, 또는 관사 없는 명사 앞에 와요."],
      ["niet", "'안, 않다'. 동사, 형용사, de/het 명사, 장소 등을 부정해요."],
      ["전치사", "op, in, naar, van 같은 작은 말. 'op de derde verdieping'처럼 장소 앞에 와요."]
    ],
    steps: [
      {
        title: "1단계. geen = een + 명사 / 관사 없는 명사",
        body: "교재 규칙: <b>een + 명사</b> → geen. <b>관사 없는 명사</b> → geen.<br><span class='nl'>Er is <b>een</b> lift.</span> → <span class='nl'>Er is <b>geen</b> lift.</span><br><span class='nl'>Er is centrale verwarming.</span> → <span class='nl'>Er is <b>geen</b> centrale verwarming.</span><br><span class='nl'>Ik heb tijd.</span> → <span class='nl'>Ik heb <b>geen</b> tijd.</span>",
        visual: { type: "formula", parts: ["niet", "+", "een"], result: "geen", caption: "niet + een = geen 이라고 생각하면 쉬워요" },
        ex: [["Ik heb geen auto.", "저는 차가 없어요."], ["Er is geen zolder.", "다락방이 없어요."], ["Ik heb geen bagage.", "짐이 없어요."]]
      },
      {
        title: "2단계. niet은 나머지 전부",
        body: "geen이 아닌 경우는 모두 <b>niet</b>이에요.<br>• 동사(행동): <span class='nl'>Ik werk <b>niet</b>.</span><br>• 형용사: <span class='nl'>Het appartement is <b>niet</b> duur.</span><br>• de/het/mijn이 붙은 명사: <span class='nl'>Ik neem de trein <b>niet</b>.</span><br>• 이름·장소: <span class='nl'>Ken woont <b>niet</b> in Deinze.</span>",
        visual: { type: "twobox",
          left: { title: "GEEN", note: "een · 관사 없음", items: [["geen auto", "차 없음", "auto"], ["geen lift", "엘리베이터 없음"], ["geen tijd", "시간 없음"]] },
          right: { title: "NIET", note: "그 밖의 모든 것", items: [["de trein niet", "그 기차는 안 타요", "trein"], ["niet duur", "안 비싸요"], ["niet graag", "안 좋아해요"]] } },
        ex: [["Het appartement is niet duur.", "아파트가 비싸지 않아요."], ["Ik neem de trein niet.", "저는 (그) 기차를 안 타요."], ["Gas en water zijn niet inbegrepen.", "가스와 수도는 포함되지 않아요."]]
      },
      {
        title: "3단계. niet의 자리 ①: 문장 끝 / 동사2 앞",
        body: "짧은 문장에서 행동 전체를 부정할 때 niet은 <b>문장 끝</b>에 와요: <span class='nl'>Ik werk morgen <b>niet</b>.</span> <span class='nl'>Ik neem de trein <b>niet</b>.</span><br>동사2(동사원형, 과거분사, 분리 접두사)가 있으면 niet은 <b>그 바로 앞</b>이에요: <span class='nl'>Ik heb de bus <b>niet</b> genomen.</span> <span class='nl'>Ik kan morgen <b>niet</b> komen.</span> <span class='nl'>Ik neem veel bagage <b>niet</b> mee.</span>",
        visual: { type: "blocks", caption: "niet(주황) → 동사2(파랑) 바로 앞", rows: [
          { words: ["Ik", "heb", "de bus", "niet", "genomen"], hl: [3], hl2: [4], ko: "버스를 안 탔어요" },
          { words: ["Ik", "kan", "morgen", "niet", "komen"], hl: [3], hl2: [4], ko: "내일 못 와요" }
        ] },
        ex: [["Ik werk morgen niet.", "저는 내일 일 안 해요."], ["Ik heb de krant niet gelezen.", "신문을 안 읽었어요."], ["Ik kan morgen niet komen.", "내일 못 와요."]]
      },
      {
        title: "3단계. niet의 자리 ②: 형용사·전치사·elke dag·graag 앞",
        body: "교재 109쪽 규칙이에요. niet은 이런 말들 <b>바로 앞</b>에 와요.<br>• 형용사 앞: <span class='nl'>Het is <b>niet</b> duur.</span><br>• 전치사(op, in, naar, van…) 앞: <span class='nl'>Ik woon <b>niet</b> op de derde verdieping.</span> <span class='nl'>Ik woon <b>niet</b> ver van het station.</span><br>• elke dag 앞: <span class='nl'>Ik neem <b>niet</b> elke dag de bus.</span><br>• graag 앞: <span class='nl'>Ik woon <b>niet</b> graag in het centrum.</span>",
        visual: { type: "blocks", caption: "niet은 '부정하고 싶은 말' 바로 앞", rows: [
          { words: ["Ik", "neem", "niet", "elke dag", "de bus"], hl: [2], ko: "매일 버스를 타는 건 아니에요" },
          { words: ["Ik", "woon", "niet", "graag", "in het centrum"], hl: [2], ko: "시내에 사는 건 안 좋아해요" },
          { words: ["Ik", "woon", "niet", "op de derde verdieping"], hl: [2], ko: "4층(셋째 위층)에 살지 않아요" }
        ] },
        ex: [["Ik neem niet elke dag de bus.", "매일 버스를 타지는 않아요."], ["Ik woon niet graag in het centrum.", "시내에 사는 건 싫어요."], ["Ik woon niet op de derde verdieping.", "저는 그 층에 살지 않아요."]]
      },
      {
        title: "4단계. omdat 절과 nooit",
        body: "omdat 절에서도 niet은 제자리(graag, 형용사 앞)에 있고 <b>동사만 끝</b>으로 가요: <span class='nl'>omdat ik <b>niet</b> graag in de file sta</span>.<br><b>nooit</b>(절대 안)는 보통 동사 바로 뒤에 와요: <span class='nl'>Ik neem <b>nooit</b> het vliegtuig.</span> <span class='nl'>Vera neemt <b>nooit</b> het vliegtuig.</span>",
        ex: [["Ik neem de trein, omdat ik niet graag in de file sta.", "차 막히는 게 싫어서 기차를 타요."], ["Ik neem nooit de bus.", "버스는 절대 안 타요."], ["Dat vind ik echt niet leuk!", "그거 정말 싫어요!"]]
      }
    ],
    mistakes: [
      "<span class='nl'>Ik heb <s>niet een</s> auto</span> ✘ → <span class='nl'>Ik heb <b>geen</b> auto</span> ✔",
      "<span class='nl'>Ik neem elke dag <s>niet</s> de bus</span> ✘ → <span class='nl'>Ik neem <b>niet</b> elke dag de bus</span> ✔ (niet은 elke dag 앞)",
      "<span class='nl'>Ik heb de bus genomen <s>niet</s></span> ✘ → <span class='nl'>Ik heb de bus <b>niet</b> genomen</span> ✔ (동사2 앞)",
      "<span class='nl'>Het is <s>geen</s> duur</span> ✘ → <span class='nl'>Het is <b>niet</b> duur</span> ✔ 형용사에는 niet."
    ],
    rules: [
      "een + 명사 → geen · 관사 없는 명사 → geen",
      "그 밖에는 niet",
      "niet: 문장 끝 / 동사2 앞",
      "niet: 형용사 · 전치사 · elke dag · graag 바로 앞",
      "nooit은 보통 동사 바로 뒤"
    ],
    table: { head: ["긍정", "부정", "규칙"], rows: [
      ["Er is een lift.", "Er is geen lift.", "een → geen"],
      ["Er is centrale verwarming.", "Er is geen centrale verwarming.", "관사 없음 → geen"],
      ["Ik neem elke dag de bus.", "Ik neem niet elke dag de bus.", "elke dag 앞"],
      ["Ik woon graag in het centrum.", "Ik woon niet graag in het centrum.", "graag 앞"],
      ["Ik woon op de derde verdieping.", "Ik woon niet op de derde verdieping.", "전치사 앞"],
      ["Ik heb de bus genomen.", "Ik heb de bus niet genomen.", "동사2 앞"]
    ] },
    examples: [
      ["Er is geen tuin.", "정원이 없어요."],
      ["Ik heb geen tijd.", "시간이 없어요."],
      ["De bus is niet warm.", "버스가 따뜻하지 않아요."],
      ["Ik fiets niet graag in de regen.", "비 올 때 자전거 타는 건 싫어요."],
      ["Ik woon niet ver van het station.", "역에서 멀지 않은 곳에 살아요."],
      ["Vera heeft geen auto.", "베라는 차가 없어요."]
    ],
    tip: "먼저 '명사가 없는 거야?'(→ geen)를 물어보고, 아니면 niet. 그다음 niet을 '부정하고 싶은 말' 바로 앞에 놓으세요.",
    mc: [
      { q: "Ik heb ___ auto.", opts: ["geen", "niet"], a: 0, ex: "een auto의 부정 → geen." },
      { q: "Ik woon ___ in het centrum.", opts: ["niet", "geen"], a: 0, ex: "장소(전치사 in) 앞 → niet." },
      { q: "Het appartement is ___ duur.", opts: ["niet", "geen"], a: 0, ex: "형용사 → niet." },
      { q: "Er is ___ centrale verwarming.", opts: ["geen", "niet"], a: 0, ex: "관사 없는 명사 → geen." },
      { q: "Ik neem de trein ___.", opts: ["niet", "geen"], a: 0, ex: "de trein(정해진 것) → niet, 문장 끝." },
      { q: "올바른 문장은?", opts: ["Ik neem niet elke dag de bus.", "Ik neem elke dag niet de bus.", "Ik neem elke dag de bus geen."], a: 0, ex: "niet은 elke dag 앞." },
      { q: "올바른 문장은?", opts: ["Ik woon niet graag in het centrum.", "Ik woon graag in het centrum niet.", "Ik niet woon graag in het centrum."], a: 0, ex: "niet은 graag 앞." },
      { q: "올바른 문장은?", opts: ["Ik woon niet op de derde verdieping.", "Ik niet woon op de derde verdieping.", "Ik woon op niet de derde verdieping."], a: 0, ex: "niet은 전치사(op) 앞." },
      { q: "올바른 문장은?", opts: ["Ik heb de bus niet genomen.", "Ik heb de bus genomen niet.", "Ik heb niet de bus genomen niet."], a: 0, ex: "niet은 과거분사(genomen) 앞." },
      { q: "올바른 문장은?", opts: ["Ik kan morgen niet komen.", "Ik kan morgen komen niet.", "Ik niet kan morgen komen."], a: 0, ex: "niet은 동사원형(komen) 앞." },
      { q: "올바른 omdat 절은?", opts: ["omdat ik niet graag in de file sta", "omdat ik sta niet graag in de file", "omdat ik graag in de file niet sta"], a: 0, ex: "niet graag는 그대로, 동사만 끝." },
      { q: "Ik heb ___ tijd.", opts: ["geen", "niet"], a: 0, ex: "관사 없는 명사 tijd → geen." },
      { q: "Dat vind ik ___ leuk.", opts: ["niet", "geen"], a: 0, ex: "형용사 leuk → niet." },
      { q: "Er zijn ___ bussen 's avonds.", opts: ["geen", "niet"], a: 0, ex: "복수 명사(관사 없음) → geen." },
      { q: "Ik vind de buurt ___ rustig.", opts: ["niet", "geen"], a: 0, ex: "형용사 rustig → niet." }
    ],
    fill: [
      { q: "Er is ___ lift.", a: ["geen"], hint: "geen / niet", ex: "een lift → geen lift." },
      { q: "Ik neem ___ elke dag de bus.", a: ["niet"], hint: "geen / niet", ex: "elke dag 앞 → niet." },
      { q: "De woonkamer is ___ groot.", a: ["niet"], hint: "geen / niet", ex: "형용사 → niet." },
      { q: "We hebben ___ tuin.", a: ["geen"], hint: "geen / niet", ex: "een tuin → geen." },
      { q: "Ik fiets ___ graag in de regen.", a: ["niet"], hint: "geen / niet", ex: "graag 앞 → niet." },
      { q: "Gas en water zijn ___ inbegrepen.", a: ["niet"], hint: "geen / niet", ex: "inbegrepen(포함된, 형용사) → niet." },
      { q: "Ik heb ___ fiets.", a: ["geen"], hint: "geen / niet", ex: "een fiets → geen." },
      { q: "Ken woont ___ in Deinze.", a: ["niet"], hint: "geen / niet", ex: "장소 → niet." },
      { q: "Er zijn ___ aparte wc's.", a: ["geen"], hint: "geen / niet", ex: "관사 없는 복수 → geen." },
      { q: "Ik heb de krant ___ gelezen.", a: ["niet"], hint: "geen / niet", ex: "과거분사 앞 → niet." },
      { q: "Dat vind ik echt ___ leuk!", a: ["niet"], hint: "geen / niet", ex: "형용사 → niet." },
      { q: "Ik heb ___ bagage.", a: ["geen"], hint: "geen / niet", ex: "관사 없는 명사 → geen." },
      { q: "Het station ligt ___ ver van het appartement.", a: ["niet"], hint: "geen / niet", ex: "ver → niet." },
      { q: "Ik drink ___ koffie.", a: ["geen"], hint: "geen / niet", ex: "관사 없는 명사 → geen." },
      { q: "Ik ga morgen ___.", a: ["niet"], hint: "geen / niet", ex: "행동 부정 → 문장 끝 niet." }
    ],
    order: [
      { ko: "저는 매일 버스를 타지는 않아요.", a: ["Ik neem niet elke dag de bus."], ex: "niet + elke dag." },
      { ko: "저는 시내에 사는 걸 안 좋아해요.", a: ["Ik woon niet graag in het centrum."], ex: "niet + graag." },
      { ko: "저는 4층(셋째 위층)에 살지 않아요.", a: ["Ik woon niet op de derde verdieping."], ex: "niet + op …" },
      { ko: "중앙난방이 없어요.", a: ["Er is geen centrale verwarming."], ex: "geen + 관사 없는 명사." },
      { ko: "저는 (그) 기차를 안 타요.", a: ["Ik neem de trein niet."], ex: "문장 끝 niet." },
      { ko: "아파트가 비싸지 않아요.", a: ["Het appartement is niet duur."], ex: "niet + 형용사." },
      { ko: "저는 차가 없어요.", a: ["Ik heb geen auto."], ex: "geen auto." },
      { ko: "버스를 안 탔어요.", a: ["Ik heb de bus niet genomen."], ex: "niet + genomen." },
      { ko: "내일 못 와요.", a: ["Ik kan morgen niet komen."], ex: "niet + komen." },
      { ko: "자전거가 없어서 자전거를 안 타요.", a: ["Ik fiets niet, omdat ik geen fiets heb."], ex: "niet + omdat … geen … heb." },
      { ko: "역에서 멀지 않은 곳에 살아요.", a: ["Ik woon niet ver van het station."], ex: "niet + ver van." },
      { ko: "그거 정말 싫어요!", a: ["Dat vind ik echt niet leuk!"], ex: "Dat(1) vind(2) ik echt niet leuk." }
    ]
  },

  /* ------------------------------------------------------- 17 */
  {
    id: 17, deel: 4,
    ko: "비교하기: even … als / -er dan / het -st",
    nl: "Vergelijken: comparatief en superlatief",
    emoji: "huis",
    easy: "같으면 <b>even … als</b>, 더 ~하면 <b>-er dan</b>, 가장 ~하면 <b>het -st</b>.",
    why: "두 아파트를 비교하고(겐트 vs 데인제), 교통수단을 비교할 때(버스가 차보다 싸요) 꼭 필요해요.",
    terms: [
      ["형용사", "'큰, 비싼, 넓은'처럼 모양이나 상태를 말하는 단어예요."],
      ["비교급 (comparatief)", "'더 ~한'. groot → groter (더 큰)"],
      ["최상급 (superlatief)", "'가장 ~한'. groot → grootst (가장 큰)"],
      ["dan / als", "dan = ~보다 (비교급과 함께), als = ~만큼 (even과 함께)"]
    ],
    steps: [
      {
        title: "1단계. 같을 때: even + 형용사 + als",
        body: "'~만큼 ~해요'는 <b>even</b> + 형용사 + <b>als</b>예요. 형용사는 모양이 안 바뀌어요.<br><span class='nl'>Ons appartement is <b>even duur als</b> jouw appartement.</span> (우리 아파트는 너희 아파트만큼 비싸요)",
        ex: [["Ons appartement is even duur als jouw appartement.", "우리 아파트는 너희 아파트만큼 비싸요."], ["Mijn huis is even groot als jouw huis.", "우리 집은 너희 집만큼 커요."], ["De bus is even snel als de tram.", "버스는 트램만큼 빨라요."]]
      },
      {
        title: "2단계. 더 ~할 때: 형용사 + er + dan",
        body: "형용사 끝에 <b>-er</b>을 붙이고, '~보다'는 <b>dan</b>이에요.<br><span class='nl'>ruim → ruim<b>er</b> (dan)</span>, <span class='nl'>klein → klein<b>er</b></span>, <span class='nl'>licht → licht<b>er</b></span>, <span class='nl'>modern → modern<b>er</b></span><br><span class='nl'>Mijn appartement is ruim<b>er dan</b> het appartement van Yumi en Ken.</span>",
        visual: { type: "scale", items: [["klein", "작은"], ["kleiner", "더 작은"], ["kleinst", "가장 작은"]], grow: false },
        ex: [["Mijn appartement is ruimer dan het appartement van Yumi en Ken.", "제 아파트가 유미와 켄의 아파트보다 넓어요."], ["Hun appartement is lichter en moderner dan mijn appartement.", "그들의 아파트가 제 아파트보다 밝고 현대적이에요."], ["Deinze is veel goedkoper dan Gent.", "데인제는 겐트보다 훨씬 싸요."]]
      },
      {
        title: "3단계. 철자 조심: 모음 · 자음 · -r 끝",
        body: "• 긴 모음 두 글자(oo, aa)는 -er 앞에서 <b>하나로</b>: <span class='nl'>groot → <b>groter</b></span>, <span class='nl'>goedkoop → <b>goedkoper</b></span>, <span class='nl'>zwaar → zwaarder</span>(아래 참고)<br>• 짧은 모음 + 자음 하나는 자음을 <b>두 번</b>: <span class='nl'>druk → <b>drukker</b></span>, <span class='nl'>snel → <b>sneller</b></span><br>• <b>-r로 끝나는 형용사</b>는 <b>-der</b>: <span class='nl'>duur → <b>duurder</b></span>, <span class='nl'>ver → <b>verder</b></span>, <span class='nl'>zwaar → <b>zwaarder</b></span>, <span class='nl'>donker → donkerder</span><br>(긴 단어는 그냥 -er: <span class='nl'>gemakkelijk → gemakkelijker</span>, <span class='nl'>energiezuinig → energiezuiniger</span>)",
        visual: { type: "formula", parts: ["duur", "+", "d", "+", "er"], result: "duurder", caption: "-r로 끝나면 d를 넣어요: duurder, verder, zwaarder" },
        ex: [["Mijn appartement is duurder dan jouw appartement.", "제 아파트가 너희 아파트보다 비싸요."], ["Ons nieuwe appartement ligt verder van het centrum dan het oude appartement.", "새 아파트는 예전 아파트보다 시내에서 더 멀어요."], ["Het appartement is groter.", "그 아파트가 더 커요."]]
      },
      {
        title: "4단계. 불규칙 4개는 통째로 외워요",
        body: "<span class='nl'>veel → <b>meer</b> → meest</span> (많은 → 더 많은 → 가장 많은)<br><span class='nl'>goed → <b>beter</b> → best</span> (좋은 → 더 좋은 → 가장 좋은)<br><span class='nl'>graag → <b>liever</b> → liefst</span> (좋아서 → 더 좋아서 → 가장 좋아서)<br><span class='nl'>weinig → <b>minder</b> → minst</span> (적은 → 더 적은 → 가장 적은)<br>meer/minder는 명사 앞에도 써요: <span class='nl'>meer slaapkamers</span>, <span class='nl'>minder wc's</span>.",
        ex: [["We hebben meer slaapkamers dan in het oude appartement.", "예전 아파트보다 침실이 더 많아요."], ["Het nieuwe appartement is beter dan het oude.", "새 아파트가 예전 것보다 좋아요."], ["Ik neem liever de trein dan de auto.", "차보다 기차가 더 좋아요."], ["Ze willen minder betalen voor gas.", "그들은 가스비를 덜 내고 싶어 해요."]]
      },
      {
        title: "5단계. 가장 ~할 때: het + 형용사 + st",
        body: "최상급은 형용사 + <b>-st</b>. 문장 끝(is 뒤)에서는 보통 <b>het</b>을 붙여요.<br><span class='nl'>De bus is goedkoper dan de auto, maar fietsen is <b>het goedkoopst</b>.</span><br><span class='nl'>Ik ga <b>het liefst</b> met de fiets naar het werk.</span> (자전거로 출근하는 게 제일 좋아요)<br>(-r 끝은 -st만: <span class='nl'>ver → verst</span>, <span class='nl'>duur → duurst</span>)",
        ex: [["De bus is goedkoper dan de auto, maar fietsen is het goedkoopst.", "버스가 차보다 싸지만 자전거가 제일 싸요."], ["Ik ga het liefst met de fiets naar het werk.", "자전거로 출근하는 게 제일 좋아요."], ["Fietsen is het best voor het milieu.", "자전거가 환경에 제일 좋아요."]]
      },
      {
        title: "6단계. 명사 앞 비교급에도 -e (de woning / het appartement)",
        body: "교재 글 제목 <span class='nl'>Op zoek naar een grotere woning</span>를 보세요. 비교급이 명사 앞에 오면 보통 형용사처럼 <b>-e</b>가 붙어요: <span class='nl'>een grot<b>ere</b> woning</span> (de woning).<br>단, <b>een + het-명사</b>는 -e가 없어요: <span class='nl'>een groter appartement</span> (het appartement). 자세한 건 18과에서!",
        ex: [["Ze zoeken een grotere woning.", "그들은 더 큰 집을 찾아요. (de woning)"], ["Ze zoeken een groter appartement met 2 of 3 slaapkamers.", "침실 2~3개인 더 큰 아파트를 찾아요. (het appartement)"], ["We hebben een ruimere woonkamer.", "거실이 더 넓어졌어요. (de woonkamer)"]]
      }
    ],
    mistakes: [
      "<span class='nl'>groter <s>als</s> jouw huis</span> ✘ → <span class='nl'>groter <b>dan</b></span> ✔ (비교급 + dan, even + als)",
      "<span class='nl'><s>duurer</s></span> ✘ → <span class='nl'><b>duurder</b></span> ✔ -r로 끝나면 d 추가.",
      "<span class='nl'><s>grooter</s></span> ✘ → <span class='nl'><b>groter</b></span> ✔ oo가 하나로.",
      "<span class='nl'><s>meer duur</s></span> ✘ 네덜란드어는 보통 -er을 붙여요 (영어 more expensive와 달라요)."
    ],
    rules: [
      "같다: even + 형용사 + als",
      "더: 형용사 + er + dan",
      "-r 끝: duurder, verder, zwaarder",
      "불규칙: meer, beter, liever, minder",
      "가장: het + 형용사 + st (het goedkoopst, het liefst)"
    ],
    table: { head: ["형용사", "=", "비교급", "최상급"], rows: [
      ["ruim", "even ruim als", "ruimer (dan)", "ruimst"],
      ["groot", "even groot als", "groter (dan)", "grootst"],
      ["goedkoop", "even goedkoop als", "goedkoper (dan)", "goedkoopst"],
      ["gemakkelijk", "even gemakkelijk als", "gemakkelijker (dan)", "gemakkelijkst"],
      ["duur", "even duur als", "duurder (dan)", "duurst"],
      ["ver", "even ver als", "verder (dan)", "verst"],
      ["veel", "even veel als", "meer (dan)", "meest"],
      ["goed", "even goed als", "beter (dan)", "best"],
      ["graag", "even graag als", "liever (dan)", "liefst"],
      ["weinig", "even weinig als", "minder (dan)", "minst"]
    ] },
    examples: [
      ["Het appartement in Deinze is groter dan het appartement in Gent.", "데인제 아파트가 겐트 아파트보다 커요."],
      ["Het appartement in Gent heeft minder wc's.", "겐트 아파트는 화장실이 더 적어요."],
      ["Het appartement in Deinze heeft een betere energiescore.", "데인제 아파트가 에너지 점수가 더 좋아요."],
      ["Het appartement in Gent is verder van het centrum.", "겐트 아파트가 시내에서 더 멀어요."],
      ["Mijn huis is ruimer en energiezuiniger dan het appartement van Yumi en Ken.", "우리 집은 유미와 켄의 아파트보다 넓고 에너지 효율이 좋아요."]
    ],
    tip: "dan = than(영어), als = as(영어). '-er dan', 'even … als' 세트로 외우세요!",
    mc: [
      { q: "groot의 비교급은?", opts: ["groter", "grooter", "meer groot"], a: 0, ex: "oo → o: groter." },
      { q: "duur의 비교급은?", opts: ["duurder", "duurer", "meer duur"], a: 0, ex: "-r 끝 → -der." },
      { q: "ver의 비교급은?", opts: ["verder", "verrer", "meer ver"], a: 0, ex: "-r 끝 → verder." },
      { q: "goed의 비교급은?", opts: ["beter", "goeder", "meer goed"], a: 0, ex: "불규칙: beter." },
      { q: "veel의 비교급은?", opts: ["meer", "veeler", "meest"], a: 0, ex: "불규칙: meer (meest는 최상급)." },
      { q: "graag의 비교급은?", opts: ["liever", "graager", "liefst"], a: 0, ex: "graag → liever → liefst." },
      { q: "Mijn appartement is groter ___ jouw appartement.", opts: ["dan", "als", "of"], a: 0, ex: "비교급 + dan." },
      { q: "Ons appartement is even duur ___ jouw appartement.", opts: ["als", "dan", "of"], a: 0, ex: "even + als." },
      { q: "Fietsen is het ___. (goedkoop, 최상급)", opts: ["goedkoopst", "goedkooper", "goedkoopste dan"], a: 0, ex: "het + goedkoop + st." },
      { q: "We hebben ___ slaapkamers dan in het oude appartement.", opts: ["meer", "veeler", "meest"], a: 0, ex: "veel → meer." },
      { q: "Het appartement in Gent heeft ___ wc's. (더 적은)", opts: ["minder", "weiniger", "minst"], a: 0, ex: "weinig → minder." },
      { q: "Ik ga het ___ met de fiets naar het werk. (가장 좋아서)", opts: ["liefst", "liever", "graagst"], a: 0, ex: "het liefst." },
      { q: "Ze zoeken een ___ woning. (de woning, 더 큰)", opts: ["grotere", "groter", "grootste dan"], a: 0, ex: "명사 앞 + de-명사 → -e: grotere." },
      { q: "Ze zoeken een ___ appartement. (het appartement, 더 큰)", opts: ["groter", "grotere", "grootter"], a: 0, ex: "een + het-명사 → -e 없음: groter." },
      { q: "Deinze is veel ___ dan Gent. (goedkoop)", opts: ["goedkoper", "goedkooper", "goedkoopst"], a: 0, ex: "oo → o: goedkoper." }
    ],
    fill: [
      { q: "ruim → (비교급) ___", a: ["ruimer"], hint: "-er", ex: "ruimer." },
      { q: "licht → (비교급) ___", a: ["lichter"], hint: "-er", ex: "lichter." },
      { q: "modern → (비교급) ___", a: ["moderner"], hint: "-er", ex: "moderner." },
      { q: "duur → (비교급) ___", a: ["duurder"], hint: "-r 끝!", ex: "duurder." },
      { q: "ver → (비교급) ___", a: ["verder"], hint: "-r 끝!", ex: "verder." },
      { q: "goed → (비교급) ___", a: ["beter"], hint: "불규칙", ex: "beter." },
      { q: "weinig → (비교급) ___", a: ["minder"], hint: "불규칙", ex: "minder." },
      { q: "gemakkelijk → (최상급) ___", a: ["gemakkelijkst"], hint: "-st", ex: "gemakkelijkst." },
      { q: "Het nieuwe appartement is ___ dan het oude. <span class='muted'>(groot)</span>", a: ["groter"], hint: "비교급", ex: "groter dan." },
      { q: "Mijn huis is even groot ___ jouw huis.", a: ["als"], hint: "even … ?", ex: "even … als." },
      { q: "De bus is goedkoper ___ de auto.", a: ["dan"], hint: "-er … ?", ex: "goedkoper dan." },
      { q: "Ik neem ___ de trein dan de auto. <span class='muted'>(graag 비교급)</span>", a: ["liever"], hint: "불규칙", ex: "liever … dan." },
      { q: "Het appartement in Deinze is ___ dan het appartement in Gent. <span class='muted'>(energiezuinig)</span>", a: ["energiezuiniger"], hint: "-er", ex: "energiezuiniger." },
      { q: "Fietsen is het ___ voor het milieu. <span class='muted'>(goed 최상급)</span>", a: ["best"], hint: "불규칙", ex: "goed → beter → best." },
      { q: "De bus is ___ dan de trein. <span class='muted'>(druk)</span>", a: ["drukker"], hint: "자음 두 번", ex: "druk → drukker." }
    ],
    order: [
      { ko: "제 아파트가 너희 아파트보다 비싸요.", a: ["Mijn appartement is duurder dan jouw appartement."], ex: "duurder dan." },
      { ko: "우리 아파트는 너희 아파트만큼 비싸요.", a: ["Ons appartement is even duur als jouw appartement."], ex: "even duur als." },
      { ko: "새 아파트는 예전 것보다 시내에서 더 멀어요.", a: ["Het nieuwe appartement ligt verder van het centrum dan het oude."], ex: "verder … dan." },
      { ko: "예전 아파트보다 침실이 더 많아요.", a: ["We hebben meer slaapkamers dan in het oude appartement."], ex: "meer … dan." },
      { ko: "버스가 차보다 싸지만 자전거가 제일 싸요.", a: ["De bus is goedkoper dan de auto, maar fietsen is het goedkoopst."], ex: "goedkoper dan / het goedkoopst." },
      { ko: "자전거로 출근하는 게 제일 좋아요.", a: ["Ik ga het liefst met de fiets naar het werk."], ex: "het liefst." },
      { ko: "데인제는 겐트보다 훨씬 싸요.", a: ["Deinze is veel goedkoper dan Gent."], ex: "veel goedkoper dan." },
      { ko: "그들의 아파트가 내 아파트보다 밝고 현대적이에요.", a: ["Hun appartement is lichter en moderner dan mijn appartement."], ex: "lichter en moderner dan." },
      { ko: "그들은 더 큰 집을 찾고 있어요. (de woning)", a: ["Ze zoeken een grotere woning."], ex: "een grotere woning." },
      { ko: "새 아파트가 예전 것보다 좋아요.", a: ["Het nieuwe appartement is beter dan het oude."], ex: "beter dan." },
      { ko: "우리 거실이 이제 더 넓어요.", a: ["Onze woonkamer is nu ruimer."], ex: "ruimer." },
      { ko: "저는 차보다 기차가 더 좋아요.", a: ["Ik neem liever de trein dan de auto."], ex: "liever … dan." }
    ]
  },

  /* ------------------------------------------------------- 18 */
  {
    id: 18, deel: 4,
    ko: "집 묘사 형용사: -e를 붙일까, 말까?",
    nl: "Het bijvoeglijk naamwoord in beschrijvingen",
    emoji: "huis",
    easy: "형용사가 명사 <b>앞</b>에 오면 대부분 <b>-e</b>를 붙여요. 딱 하나 예외: <b>een + het-명사</b>.",
    why: "een rustige straat, een groot balkon, een ruime berging… 집 광고와 집 설명은 형용사 + 명사 덩어리로 가득해요. 이 규칙 하나로 실수를 크게 줄일 수 있어요.",
    terms: [
      ["형용사", "'조용한, 큰, 넓은'처럼 명사를 꾸미는 말이에요."],
      ["명사 앞 / 명사 뒤", "앞: een rustige straat (조용한 거리). 뒤: De straat is rustig. (거리가 조용해요)"],
      ["de-명사 / het-명사", "관사가 de인 명사와 het인 명사. 복수는 전부 de예요."]
    ],
    steps: [
      {
        title: "1단계. is 뒤(명사 뒤)에서는 그대로",
        body: "형용사가 <b>is, zijn</b> 뒤에 오면 모양이 <b>안 바뀌어요</b>.<br><span class='nl'>De straat is rustig.</span> <span class='nl'>Het appartement is modern.</span> <span class='nl'>De berging is ruim.</span>",
        ex: [["De woonkamer is klein en donker.", "거실이 작고 어두워요."], ["Het balkon is groot en zonnig.", "발코니가 크고 햇볕이 잘 들어요."], ["Het appartement is modern.", "아파트가 현대적이에요."]]
      },
      {
        title: "2단계. 명사 앞에서는 대부분 -e",
        body: "형용사가 명사 <b>앞</b>에 오면 보통 <b>-e</b>가 붙어요.<br>• de-명사: <span class='nl'>de rustig<b>e</b> straat</span>, <span class='nl'>een rustig<b>e</b> straat</span><br>• het-명사 + het: <span class='nl'>het grot<b>e</b> balkon</span>, <span class='nl'>het nieuw<b>e</b> appartement</span><br>• 복수: <span class='nl'>grot<b>e</b> ramen</span>, <span class='nl'>twee grot<b>e</b> slaapkamers</span><br>• mijn/ons/hun + 명사: <span class='nl'>ons nieuw<b>e</b> appartement</span>",
        ex: [["Ik woon in een rustige straat.", "조용한 거리에 살아요."], ["Overal zijn er grote ramen.", "곳곳에 큰 창문이 있어요."], ["Het nieuwe appartement is duurder dan het vorige.", "새 아파트가 이전 것보다 비싸요."]]
      },
      {
        title: "3단계. 예외 단 하나: een + het-명사 (단수)",
        body: "<b>een</b>(또는 geen, 관사 없이) + <b>het-명사 하나</b>일 때만 -e가 <b>없어요</b>.<br><span class='nl'>een groot balkon</span> (het balkon), <span class='nl'>een licht appartement</span> (het appartement), <span class='nl'>een klein terras</span> (het terras), <span class='nl'>geen groot huis</span> (het huis)<br>같은 명사라도 het이 붙으면 다시 -e: <span class='nl'>het grote balkon</span>.",
        visual: { type: "twobox",
          left: { title: "-e 붙음", note: "de-명사 · het/de 뒤 · 복수", items: [["een ruime berging", "넓은 수납실"], ["het grote balkon", "그 큰 발코니"], ["grote ramen", "큰 창문들"]] },
          right: { title: "-e 없음", note: "een + het-명사 (하나)", items: [["een groot balkon", "큰 발코니", "huis"], ["een licht appartement", "밝은 아파트"], ["een klein terras", "작은 테라스"]] } },
        ex: [["Er is een groot en zonnig balkon.", "크고 햇볕 드는 발코니가 있어요. (het balkon)"], ["Ze hebben een mooi, ruim, energiezuinig appartement gevonden.", "예쁘고 넓고 에너지 효율 좋은 아파트를 찾았어요."], ["Er is een klein terras.", "작은 테라스가 있어요."]]
      },
      {
        title: "4단계. -e를 붙일 때 철자 변화",
        body: "• 긴 모음 두 글자는 하나로: <span class='nl'>groot → grote</span>, <span class='nl'>duur → dure</span>, <span class='nl'>zwaar → zware</span>, <span class='nl'>hoog → hoge</span>, <span class='nl'>laag → lage</span><br>• 짧은 모음 + 자음 하나는 자음을 두 번: <span class='nl'>druk → drukke</span>, <span class='nl'>tof → toffe</span>, <span class='nl'>snel → snelle</span><br>• 나머지는 그냥 -e: <span class='nl'>ruim → ruime</span>, <span class='nl'>rustig → rustige</span>, <span class='nl'>klein → kleine</span>, <span class='nl'>apart → aparte</span>, <span class='nl'>modern → moderne</span><br>• 안 바뀌는 말: <span class='nl'>gratis, extra, eigen</span> (gratis spullen, extra spullen, hun eigen kamer)",
        visual: { type: "formula", parts: ["tof", "+", "f", "+", "e"], result: "toffe", caption: "een toffe buurt (멋진 동네) — f가 두 개!" },
        ex: [["Ik woon in een toffe buurt.", "멋진 동네에 살아요."], ["Ze wonen in een drukke straat.", "복잡한 거리에 살아요."], ["Ik draag niet graag zware zakken.", "무거운 봉지 드는 건 싫어요."], ["Ze hebben een hoge factuur.", "요금이 많이 나왔어요."]]
      },
      {
        title: "5단계. 집 광고 문장 읽기",
        body: "Immoweb 같은 광고에서 이런 덩어리가 계속 나와요. 관사와 형용사 끝을 같이 보세요.<br><span class='nl'>een ingerichte keuken</span>(de keuken), <span class='nl'>een aparte wc</span>(de wc), <span class='nl'>een ruime berging</span>(de berging), <span class='nl'>de lichte woon- en eetkamer</span>, <span class='nl'>dit moderne, ruime appartement</span>(dit/het 뒤 → -e), <span class='nl'>overdekte parkeerplaatsen</span>(복수).",
        ex: [["Er is een ingerichte keuken met alle toestellen.", "가전이 다 갖춰진 주방이 있어요."], ["Dit moderne, ruime appartement ligt in een rustige straat.", "이 현대적이고 넓은 아파트는 조용한 거리에 있어요."], ["Er zijn twee aparte wc's.", "별도 화장실이 두 개 있어요."]]
      }
    ],
    mistakes: [
      "<span class='nl'>een <s>grote</s> balkon</span> ✘ → <span class='nl'>een <b>groot</b> balkon</span> ✔ (een + het-명사)",
      "<span class='nl'>een <s>rustig</s> straat</span> ✘ → <span class='nl'>een <b>rustige</b> straat</span> ✔ (de straat)",
      "<span class='nl'>een <s>tofe</s> buurt</span> ✘ → <span class='nl'>een <b>toffe</b> buurt</span> ✔ 자음 두 번.",
      "<span class='nl'>De straat is <s>rustige</s></span> ✘ → <span class='nl'>De straat is <b>rustig</b></span> ✔ is 뒤에서는 그대로."
    ],
    rules: [
      "is/zijn 뒤: 그대로 (De straat is rustig)",
      "명사 앞: 대부분 -e (een rustige straat, het grote balkon, grote ramen)",
      "예외: een/geen + het-명사(하나) → -e 없음 (een groot balkon)",
      "철자: groot → grote, druk → drukke, tof → toffe"
    ],
    table: { head: ["", "de-명사 (de straat)", "het-명사 (het balkon)"], rows: [
      ["de/het + ", "de rustige straat", "het grote balkon"],
      ["een + ", "een rustige straat", "een groot balkon"],
      ["복수", "rustige straten", "grote balkons"],
      ["is 뒤", "De straat is rustig.", "Het balkon is groot."]
    ] },
    examples: [
      ["Ze wonen in een klein appartement.", "작은 아파트에 살아요. (het)"],
      ["Er is een ruime berging.", "넓은 수납실이 있어요. (de)"],
      ["De fiets is mijn favoriete transportmiddel.", "자전거는 제가 가장 좋아하는 교통수단이에요."],
      ["Er is 1 kleine en 1 grote slaapkamer.", "작은 침실 하나와 큰 침실 하나가 있어요."],
      ["Het is een licht appartement.", "밝은 아파트예요."]
    ],
    tip: "명사의 de/het를 먼저 확인하세요. 'een + het'만 -e가 빠져요. 나머지는 거의 다 -e!",
    mc: [
      { q: "een ___ straat (rustig)", opts: ["rustige", "rustig"], a: 0, ex: "de straat → -e." },
      { q: "een ___ balkon (groot)", opts: ["groot", "grote"], a: 0, ex: "een + het balkon → -e 없음." },
      { q: "het ___ balkon (groot)", opts: ["grote", "groot"], a: 0, ex: "het 뒤 → -e." },
      { q: "De straat is ___.", opts: ["rustig", "rustige"], a: 0, ex: "is 뒤에서는 그대로." },
      { q: "een ___ buurt (tof)", opts: ["toffe", "tofe", "tof"], a: 0, ex: "de buurt → -e, f 두 번: toffe." },
      { q: "een ___ berging (ruim)", opts: ["ruime", "ruim", "ruimme"], a: 0, ex: "de berging → ruime." },
      { q: "twee ___ slaapkamers (groot)", opts: ["grote", "groot", "groote"], a: 0, ex: "복수 → -e, oo → o." },
      { q: "een ___ appartement (licht)", opts: ["licht", "lichte"], a: 0, ex: "een + het appartement → -e 없음." },
      { q: "de ___ straat (druk)", opts: ["drukke", "druke", "druk"], a: 0, ex: "k 두 번: drukke." },
      { q: "ons ___ appartement (nieuw)", opts: ["nieuwe", "nieuw"], a: 0, ex: "ons + 명사 → -e (een이 아니에요)." },
      { q: "een ___ wc (apart)", opts: ["aparte", "apart"], a: 0, ex: "de wc → aparte." },
      { q: "Het appartement is ___.", opts: ["modern", "moderne"], a: 0, ex: "is 뒤 → 그대로." },
      { q: "een ___ keuken (ingericht)", opts: ["ingerichte", "ingericht"], a: 0, ex: "de keuken → ingerichte." },
      { q: "___ zakken (zwaar)", opts: ["zware", "zwaare", "zwaar"], a: 0, ex: "복수 → -e, aa → a: zware." },
      { q: "geen ___ huis (groot)", opts: ["groot", "grote"], a: 0, ex: "geen + het huis(하나) → -e 없음." }
    ],
    fill: [
      { q: "een ___ woning <span class='muted'>(groot)</span>", a: ["grote"], hint: "de woning", ex: "de → grote." },
      { q: "een ___ appartement <span class='muted'>(klein)</span>", a: ["klein"], hint: "een + het", ex: "-e 없음." },
      { q: "het ___ appartement <span class='muted'>(klein)</span>", a: ["kleine"], hint: "het + …", ex: "het 뒤 → kleine." },
      { q: "een ___ straat <span class='muted'>(druk)</span>", a: ["drukke"], hint: "자음 두 번", ex: "drukke." },
      { q: "een ___ keuken <span class='muted'>(modern)</span>", a: ["moderne"], hint: "de keuken", ex: "moderne." },
      { q: "een ___ balkon <span class='muted'>(zonnig)</span>", a: ["zonnig"], hint: "een + het", ex: "-e 없음." },
      { q: "de ___ woonkamer <span class='muted'>(donker)</span>", a: ["donkere"], hint: "de + …", ex: "donkere." },
      { q: "een ___ factuur <span class='muted'>(hoog)</span>", a: ["hoge"], hint: "oo → o", ex: "hoge." },
      { q: "De berging is ___. <span class='muted'>(ruim)</span>", a: ["ruim"], hint: "is 뒤", ex: "그대로." },
      { q: "een ___ appartement <span class='muted'>(energiezuinig)</span>", a: ["energiezuinig"], hint: "een + het", ex: "-e 없음." },
      { q: "mijn ___ transportmiddel <span class='muted'>(favoriet)</span>", a: ["favoriete"], hint: "mijn + …", ex: "mijn 뒤 → favoriete." },
      { q: "het ___ appartement <span class='muted'>(vorig)</span>", a: ["vorige"], hint: "het + …", ex: "vorige." },
      { q: "een ___ koffer <span class='muted'>(klein)</span>", a: ["kleine"], hint: "de koffer", ex: "kleine." },
      { q: "___ ramen <span class='muted'>(groot)</span>", a: ["grote"], hint: "복수", ex: "grote." },
      { q: "een ___ terras <span class='muted'>(klein)</span>", a: ["klein"], hint: "een + het", ex: "-e 없음." }
    ],
    order: [
      { ko: "저는 조용한 거리에 살아요.", a: ["Ik woon in een rustige straat."], ex: "een rustige straat." },
      { ko: "크고 햇볕 잘 드는 발코니가 있어요.", a: ["Er is een groot en zonnig balkon."], ex: "een + het balkon → -e 없음." },
      { ko: "넓은 수납실이 있어요.", a: ["Er is een ruime berging."], ex: "de berging → ruime." },
      { ko: "그들은 예쁘고 넓은 아파트를 찾았어요.", a: ["Ze hebben een mooi en ruim appartement gevonden."], ex: "een + het → mooi, ruim." },
      { ko: "거실이 작고 어두워요.", a: ["De woonkamer is klein en donker."], ex: "is 뒤 그대로." },
      { ko: "설비가 갖춰진 주방이 있어요.", a: ["Er is een ingerichte keuken."], ex: "ingerichte." },
      { ko: "저는 멋진 동네에 살아요.", a: ["Ik woon in een toffe buurt."], ex: "toffe." },
      { ko: "새 아파트는 아주 밝아요.", a: ["Het nieuwe appartement is heel licht."], ex: "het nieuwe … is licht." },
      { ko: "무거운 봉지 드는 걸 싫어해요.", a: ["Ik draag niet graag zware zakken."], ex: "zware zakken." },
      { ko: "작은 침실이 하나 있어요.", a: ["Er is een kleine slaapkamer."], ex: "de slaapkamer → kleine." },
      { ko: "그들은 요금이 많이 나왔어요.", a: ["Ze hebben een hoge factuur."], ex: "hoge factuur." },
      { ko: "자전거는 제가 제일 좋아하는 교통수단이에요.", a: ["De fiets is mijn favoriete transportmiddel."], ex: "mijn favoriete." }
    ]
  },

  /* ------------------------------------------------------- 19 */
  {
    id: 19, deel: 4,
    ko: "현재완료로 경험 말하기: al eens / nog nooit",
    nl: "Perfectum: ervaringen (al eens, nog nooit)",
    emoji: "fiets",
    easy: "'~해 본 적 있어?'는 <b>Heb je al eens … + 과거분사?</b>, '한 번도 안 해 봤어'는 <b>Ik heb nog nooit … + 과거분사</b>.",
    why: "이사한 일, 차 막혔던 일, 비행기 탔던 일처럼 지난 일과 경험을 말할 때 매일 써요. 교재 110~111쪽(Perfectumtraining)과 이번에 추가된 동사로 복습해요.",
    terms: [
      ["현재완료 (perfectum)", "지난 일을 말하는 형태. hebben/zijn + 과거분사"],
      ["과거분사 (participium)", "완료형에 쓰는 동사 모양. werken → gewerkt, vinden → gevonden"],
      ["어간 (stam)", "ik-형태와 같아요. huren → ik huur → 어간 huur"],
      ["soft ketchup", "s, f, t, k, ch, p. 어간 끝이 이 글자면 -t, 아니면 -d"]
    ],
    steps: [
      {
        title: "1단계. 공식: hebben/zijn(2번 자리) … 과거분사(끝)",
        body: "현재완료 = <b>hebben 또는 zijn</b> + <b>과거분사</b>. 대부분 hebben을 써요. hebben/zijn은 주어에 맞게 바뀌고(동사1, 2번 자리), 과거분사는 <b>맨 끝</b>이에요.",
        visual: { type: "blocks", caption: "heeft(주황) 2번 · gehuurd(파랑) 끝", rows: [
          { words: ["Ken", "heeft", "een vrachtwagen", "gehuurd"], hl: [1], hl2: [3], num: true, ko: "켄은 트럭을 빌렸어요" },
          { words: ["Ze", "zijn", "naar Deinze", "verhuisd"], hl: [1], hl2: [3], num: true, ko: "그들은 데인제로 이사했어요" }
        ] },
        ex: [["Luca heeft een pizza gegeten.", "루카는 피자를 먹었어요."], ["Fieke is met vriendinnen op restaurant geweest.", "피커는 친구들과 식당에 갔었어요."], ["Ze hebben spullen gevonden.", "그들은 물건을 찾았어요."]]
      },
      {
        title: "2단계. 규칙 과거분사: ge + 어간 + t/d",
        body: "① 어간 = ik-형태: <span class='nl'>huren → ik huur</span>, <span class='nl'>poetsen → ik poets</span><br>② 어간 마지막 글자가 <b>s f t k ch p</b> (soft ketchup)이면 <b>-t</b>, 아니면 <b>-d</b><br><span class='nl'>werken → ge+werk+t = gewerkt</span>, <span class='nl'>poetsen → gepoetst</span>, <span class='nl'>wachten → gewacht</span>(이미 t로 끝나면 t 하나)<br><span class='nl'>wonen → ge+woon+d = gewoond</span>, <span class='nl'>huren → gehuurd</span>, <span class='nl'>parkeren → geparkeerd</span>, <span class='nl'>reserveren → gereserveerd</span>",
        visual: { type: "softketchup" },
        ex: [["Ik heb het appartement gepoetst.", "아파트를 청소했어요."], ["Ken heeft een vrachtwagen gehuurd.", "켄은 트럭을 빌렸어요."], ["Ik heb een uur op de bus gewacht.", "버스를 한 시간 기다렸어요."]]
      },
      {
        title: "3단계. 분리동사·ge- 없는 동사·불규칙",
        body: "• <b>분리동사</b>: 앞부분 + 과거분사: <span class='nl'>ophalen → op<b>ge</b>haald</span>, <span class='nl'>overstappen → over<b>ge</b>stapt</span>, <span class='nl'>meenemen → mee<b>ge</b>nomen</span>, <span class='nl'>thuisblijven → thuis<b>ge</b>bleven</span><br>• <b>be-, ver-, ont-, ge-, her-</b>로 시작하면 ge- 없음: <span class='nl'>verhuizen → verhuisd</span>, <span class='nl'>bezoeken → bezocht</span>, <span class='nl'>verwachten → verwacht</span>, <span class='nl'>gebruiken → gebruikt</span>, <span class='nl'>ontbijten → ontbeten</span><br>• <b>불규칙</b>은 대부분 -en, 그리고 모음이 바뀌기도: <span class='nl'>vinden → gevonden</span>, <span class='nl'>nemen → genomen</span>, <span class='nl'>rijden → gereden</span>(ij → e), <span class='nl'>vliegen → gevlogen</span>, <span class='nl'>staan → gestaan</span>, <span class='nl'>lezen → gelezen</span>, <span class='nl'>slapen → geslapen</span>",
        ex: [["Ken heeft de spullen opgehaald.", "켄은 물건을 가지러 갔다 왔어요."], ["Om de twee jaar heeft Adil zijn familie bezocht.", "아딜은 2년마다 가족을 방문했어요."], ["Ik heb een boek in de tram gelezen.", "트램에서 책을 읽었어요."]]
      },
      {
        title: "4단계. zijn을 쓰는 동사",
        body: "<b>이동해서 장소가 바뀌거나 상태가 바뀌는</b> 동사는 zijn이에요: <span class='nl'>verhuizen</span>(이사), <span class='nl'>vertrekken, aankomen, overstappen, instappen, uitstappen, gaan, komen, thuisblijven, zijn(geweest)</span>.<br><b>fietsen, rijden, vliegen</b>은 목적지(naar …)가 있으면 zijn, 없으면 hebben:<br><span class='nl'>Ik <b>ben</b> naar België gevlogen.</span> (목적지) / <span class='nl'>Ik <b>heb</b> al eens in een helikopter gevlogen.</span> (경험만)",
        visual: { type: "twobox",
          left: { title: "HEBBEN", note: "대부분의 동사", items: [["heeft gehuurd", "빌렸다"], ["heeft gevonden", "찾았다"], ["heeft in de file gestaan", "막혀 있었다"]] },
          right: { title: "ZIJN", note: "이동 · 변화", items: [["is verhuisd", "이사했다", "huis"], ["is overgestapt", "갈아탔다", "trein"], ["is naar Gent gefietst", "자전거로 겐트에 갔다", "fiets"]] } },
        ex: [["Ken en Yumi zijn verhuisd naar een nieuw appartement.", "켄과 유미는 새 아파트로 이사했어요."], ["Ik ben in Brugge overgestapt.", "브뤼허에서 갈아탔어요."], ["Vorige zomer ben ik naar Marokko geweest.", "지난 여름에 모로코에 다녀왔어요."]]
      },
      {
        title: "5단계. 경험 묻고 답하기: al eens / nog nooit",
        body: "<b>al eens</b> = (전에) 한 번이라도. <b>nog nooit</b> = 아직 한 번도 안.<br>둘 다 <b>hebben/zijn 뒤</b>(질문에서는 주어 뒤)에 와요.<br>질문: <span class='nl'>Heb je <b>al eens</b> met een tandem gefietst?</span> (je가 뒤에 오면 heb, -t 없음)<br>대답: <span class='nl'>Ja, ik heb al eens met een tandem gefietst.</span> / <span class='nl'>Nee, ik heb <b>nog nooit</b> met een tandem gefietst.</span>",
        visual: { type: "blocks", caption: "질문: Heb(1) je(2) al eens … 과거분사(끝)?", rows: [
          { words: ["Heb", "je", "al eens", "in een helikopter", "gevlogen"], hl: [0], hl2: [4], ko: "헬리콥터 타 본 적 있어?" },
          { words: ["Ik", "heb", "nog nooit", "in een helikopter", "gevlogen"], hl: [1], hl2: [4], num: true, ko: "한 번도 타 본 적 없어요" }
        ] },
        ex: [["Hoeveel cursisten hebben al eens met de auto in de file gestaan?", "차가 막혀 본 적 있는 학생은 몇 명이에요?"], ["Ik heb nog nooit de trein genomen.", "기차를 한 번도 타 본 적 없어요."], ["Heb je de auto al eens fout geparkeerd?", "차를 잘못 주차해 본 적 있어?"]]
      }
    ],
    mistakes: [
      "<span class='nl'>Ze <s>hebben</s> verhuisd</span> ✘ → <span class='nl'>Ze <b>zijn</b> verhuisd</span> ✔ 이사는 zijn.",
      "<span class='nl'><s>geverhuisd</s></span> ✘ → <span class='nl'><b>verhuisd</b></span> ✔ ver-로 시작하면 ge- 없음.",
      "<span class='nl'><s>gehuurt</s></span> ✘ → <span class='nl'><b>gehuurd</b></span> ✔ r은 soft ketchup이 아니에요 → -d.",
      "<span class='nl'><s>geophaald</s></span> ✘ → <span class='nl'><b>opgehaald</b></span> ✔ 분리동사는 ge-가 가운데.",
      "<span class='nl'><s>Hebt je</s> al eens …?</span> ✘ → <span class='nl'><b>Heb je</b> al eens …?</span> ✔"
    ],
    rules: [
      "hebben/zijn(2번 자리) + 과거분사(끝)",
      "규칙: ge + 어간 + t (soft ketchup) / d (나머지)",
      "분리동사: op + ge + haald → opgehaald",
      "be-/ver-/ont-/ge-/her-: ge- 없음 (verhuisd, bezocht)",
      "이동·변화는 zijn (is verhuisd, ben overgestapt)",
      "경험: al eens / nog nooit (hebben/zijn 뒤)"
    ],
    table: { head: ["동사원형", "과거분사", "예문"], rows: [
      ["verhuizen", "(is) verhuisd", "Ze zijn verhuisd."],
      ["vinden", "(heeft) gevonden", "Ze hebben spullen gevonden."],
      ["reserveren", "(heeft) gereserveerd", "Ze hebben spullen gereserveerd."],
      ["ophalen", "(heeft) opgehaald", "Ken heeft de spullen opgehaald."],
      ["huren", "(heeft) gehuurd", "Hij heeft een vrachtwagen gehuurd."],
      ["bezoeken", "(heeft) bezocht", "Ik heb mijn familie bezocht."],
      ["poetsen", "(heeft) gepoetst", "Ik heb gepoetst."],
      ["vliegen", "(heeft/is) gevlogen", "Ik ben naar België gevlogen."],
      ["thuisblijven", "(is) thuisgebleven", "Ik ben thuisgebleven."]
    ] },
    examples: [
      ["Ik heb bezocht. / Zij heeft bezocht. / Wij hebben bezocht.", "방문했어요 (ik / zij / wij)"],
      ["Ik ben verhuisd. / Hij is verhuisd. / Wij zijn verhuisd.", "이사했어요 (ik / hij / wij)"],
      ["Heb jij al eens met een vrachtwagen gereden?", "트럭 운전해 본 적 있어?"],
      ["Ik heb al eens langer dan een uur op een trein gewacht.", "기차를 한 시간 넘게 기다려 본 적 있어요."],
      ["Ik heb nog nooit in een bus geslapen.", "버스에서 자 본 적이 한 번도 없어요."]
    ],
    tip: "뒤집기 카드(draaikaartjes)처럼: 동사원형을 보고 → hebben/zijn + 과거분사를 소리 내서 말해 보세요. 단어 트레이너의 '현재완료' 모드도 같은 연습이에요!",
    drill: "#perfectum",
    mc: [
      { q: "verhuizen의 현재완료(hij)는?", opts: ["is verhuisd", "heeft verhuisd", "is geverhuisd"], a: 0, ex: "이사(장소 변화) → zijn, ver- → ge- 없음." },
      { q: "huren의 현재완료(hij)는?", opts: ["heeft gehuurd", "heeft gehuurt", "is gehuurd"], a: 0, ex: "어간 huur, r은 soft ketchup 아님 → -d." },
      { q: "vinden의 과거분사는?", opts: ["gevonden", "gevindt", "gevind"], a: 0, ex: "불규칙: gevonden." },
      { q: "ophalen의 과거분사는?", opts: ["opgehaald", "geophaald", "opgehaalt"], a: 0, ex: "op + ge + haal + d." },
      { q: "reserveren의 과거분사는?", opts: ["gereserveerd", "reserveerd", "gereserveert"], a: 0, ex: "re-는 접두사가 아니라서 ge-가 붙어요. 어간 reserveer → -d." },
      { q: "Ze ___ naar een nieuw appartement verhuisd.", opts: ["zijn", "hebben"], a: 0, ex: "verhuizen → zijn." },
      { q: "Ken ___ een vrachtwagen gehuurd.", opts: ["heeft", "is"], a: 0, ex: "huren → hebben." },
      { q: "Ik ___ naar België gevlogen.", opts: ["ben", "heb"], a: 0, ex: "목적지(naar België)가 있으면 zijn." },
      { q: "Ik ___ al eens in een helikopter gevlogen.", opts: ["heb", "ben"], a: 0, ex: "목적지 없이 경험만 → hebben." },
      { q: "___ je al eens met een tandem gefietst?", opts: ["Heb", "Ben", "Hebt"], a: 0, ex: "je가 뒤에 오면 -t가 빠져요: Heb je." },
      { q: "올바른 문장은?", opts: ["Ik heb nog nooit de trein genomen.", "Ik nog nooit heb de trein genomen.", "Ik heb genomen nog nooit de trein."], a: 0, ex: "heb(2번) + nog nooit + … + genomen(끝)." },
      { q: "bezoeken의 과거분사는?", opts: ["bezocht", "gebezocht", "bezoekt"], a: 0, ex: "be- → ge- 없음, 불규칙 bezocht." },
      { q: "parkeren의 과거분사는?", opts: ["geparkeerd", "parkeerd", "geparkeert"], a: 0, ex: "ge + parkeer + d." },
      { q: "올바른 문장은?", opts: ["Ik ben in Brugge overgestapt.", "Ik heb in Brugge overgestapt.", "Ik ben in Brugge geoverstapt."], a: 0, ex: "overstappen → zijn, over + ge + stapt." },
      { q: "thuisblijven의 현재완료(ik)는?", opts: ["ben thuisgebleven", "heb thuisgebleven", "ben gethuisblijfd"], a: 0, ex: "blijven은 zijn, thuis + ge + bleven." }
    ],
    fill: [
      { q: "wonen → ge…", a: ["gewoond"], hint: "ge + woon + ?", ex: "n은 soft ketchup 아님 → d." },
      { q: "werken → ge…", a: ["gewerkt"], hint: "k → ?", ex: "k는 soft ketchup → t." },
      { q: "poetsen → ge…", a: ["gepoetst"], hint: "s → ?", ex: "s → t." },
      { q: "wachten → ge…", a: ["gewacht"], hint: "이미 t로 끝나요", ex: "t 하나만: gewacht." },
      { q: "nemen → (과거분사)", a: ["genomen"], hint: "불규칙", ex: "genomen." },
      { q: "rijden → (과거분사)", a: ["gereden"], hint: "ij → e", ex: "gereden." },
      { q: "staan → (과거분사)", a: ["gestaan"], hint: "ge + 동사원형", ex: "gestaan." },
      { q: "lezen → (과거분사)", a: ["gelezen"], hint: "ge + 동사원형", ex: "gelezen." },
      { q: "slapen → (과거분사)", a: ["geslapen"], hint: "ge + 동사원형", ex: "geslapen." },
      { q: "meenemen → (과거분사)", a: ["meegenomen"], hint: "mee + ge + …", ex: "meegenomen." },
      { q: "Ken ___ de spullen opgehaald. <span class='muted'>(hebben/zijn)</span>", a: ["heeft"], hint: "hij + hebben", ex: "ophalen → hebben." },
      { q: "Ze ___ naar Deinze verhuisd. <span class='muted'>(hebben/zijn)</span>", a: ["zijn"], hint: "이사 = 이동", ex: "verhuizen → zijn." },
      { q: "Ik ___ al eens in de file gestaan. <span class='muted'>(hebben/zijn)</span>", a: ["heb"], hint: "staan", ex: "staan → hebben." },
      { q: "Vorige zomer ___ ik naar Marokko geweest. <span class='muted'>(hebben/zijn)</span>", a: ["ben"], hint: "zijn → geweest", ex: "zijn의 완료형은 zijn + geweest." },
      { q: "Yumi ___ een e-mail gestuurd. <span class='muted'>(hebben/zijn)</span>", a: ["heeft"], hint: "zij + hebben", ex: "sturen → hebben." }
    ],
    order: [
      { ko: "그들은 새 아파트로 이사했어요.", a: ["Ze zijn naar een nieuw appartement verhuisd.", "Ze zijn verhuisd naar een nieuw appartement."], ex: "zijn … verhuisd." },
      { ko: "켄은 작은 트럭을 빌렸어요.", a: ["Ken heeft een kleine vrachtwagen gehuurd."], ex: "heeft … gehuurd." },
      { ko: "2인용 자전거 타 본 적 있어?", a: ["Heb je al eens met een tandem gefietst?"], ex: "Heb je al eens … gefietst?" },
      { ko: "저는 헬리콥터를 한 번도 타 본 적이 없어요.", a: ["Ik heb nog nooit in een helikopter gevlogen."], ex: "heb nog nooit … gevlogen." },
      { ko: "저는 비행기로 벨기에에 왔어요.", a: ["Ik ben naar België gevlogen."], ex: "목적지 → ben." },
      { ko: "지난 여름 저는 모로코에 다녀왔어요. (Vorige zomer로 시작)", a: ["Vorige zomer ben ik naar Marokko geweest."], ex: "도치: ben ik." },
      { ko: "그들은 물건을 예약했어요.", a: ["Ze hebben spullen gereserveerd."], ex: "hebben … gereserveerd." },
      { ko: "기차를 한 시간 넘게 기다려 본 적 있어요.", a: ["Ik heb al eens langer dan een uur op een trein gewacht."], ex: "al eens … gewacht." },
      { ko: "버스를 놓쳤어요.", a: ["Ik heb de bus gemist."], ex: "heb … gemist." },
      { ko: "브뤼허에서 갈아탔어요.", a: ["Ik ben in Brugge overgestapt."], ex: "ben … overgestapt." },
      { ko: "유미는 클라라에게 이메일을 보냈어요.", a: ["Yumi heeft een e-mail naar Clara gestuurd."], ex: "heeft … gestuurd." },
      { ko: "차를 잘못 주차해 본 적 있어?", a: ["Heb je de auto al eens fout geparkeerd?"], ex: "Heb je … fout geparkeerd?" }
    ]
  },

  /* ------------------------------------------------------- 20 */
  {
    id: 20, deel: 4,
    ko: "어순 총정리: 보통 문장 · 도치 · 질문 · want · omdat",
    nl: "Zinsconstructie: de gewone zin, inversie, bijzin",
    emoji: "trein",
    easy: "동사1은 <b>2번 자리</b>, 동사2는 <b>끝</b>. 앞에 다른 말이 오면 주어가 동사 뒤로. omdat 뒤에서만 동사가 끝!",
    why: "교재 116~117쪽 'Zinsconstructie'를 한 장에 정리했어요. 문장을 블록으로 직접 만들어 보며 어순 실수를 없애요.",
    terms: [
      ["동사1 (persoonsvorm)", "주어에 맞게 바뀐 동사: ga, heb, ben, kan, neemt"],
      ["동사2", "동사원형이나 과거분사: verhuizen, genomen. 보통 문장 끝"],
      ["도치 (inversie)", "첫 단어가 주어가 아니면 동사1이 주어 앞에 오는 것"],
      ["시간·장소 표현 (bepaling)", "vandaag, vorige zomer, in de stad 같은 말"]
    ],
    steps: [
      {
        title: "1단계. 보통 문장: 주어(1) + 동사1(2) … 동사2(끝)",
        body: "교재 규칙: 주어는 1번, 동사1은 2번. <b>주어와 동사1은 항상 붙어 있어요</b>. 동사2(동사원형·과거분사)는 보통 맨 뒤예요.",
        visual: { type: "blocks", caption: "주어 + 동사1이 나란히, 동사2는 끝", rows: [
          { words: ["Ik", "ga", "te voet", "naar de bakker"], hl: [1], num: true, ko: "걸어서 빵집에 가요" },
          { words: ["Ik", "heb", "nog nooit", "het vliegtuig", "genomen"], hl: [1], hl2: [4], num: true, ko: "비행기를 한 번도 안 타 봤어요" }
        ] },
        ex: [["Ik ga te voet naar de bakker.", "걸어서 빵집에 가요."], ["We bezoeken om de twee jaar onze familie.", "우리는 2년마다 가족을 방문해요."], ["Ik heb nog nooit het vliegtuig genomen.", "비행기를 한 번도 안 타 봤어요."]]
      },
      {
        title: "2단계. 도치: 다른 말이 1번이면 동사1 → 주어",
        body: "첫 자리에 주어가 아닌 말(시간, 장소, Daarom, Gelukkig …)이 오면, 동사1이 2번을 지키고 <b>주어는 3번</b>으로 가요.<br><span class='nl'><b>Vorige zomer</b> ben ik naar Marokko geweest.</span><br><span class='nl'><b>In de stad</b> is een auto niet praktisch.</span><br><span class='nl'><b>Daarom</b> hebben ze extra spullen nodig.</span>",
        visual: { type: "blocks", caption: "1번: 시간/장소 → 2번: 동사1 → 3번: 주어", rows: [
          { words: ["Vorige zomer", "ben", "ik", "naar Marokko", "geweest"], hl: [1], hl2: [4], num: true, ko: "지난 여름 모로코에 다녀왔어요" },
          { words: ["In de stad", "is", "een auto", "niet praktisch"], hl: [1], num: true, ko: "도시에서는 차가 실용적이지 않아요" }
        ] },
        ex: [["Vorige zomer ben ik naar Marokko geweest.", "지난 여름 모로코에 다녀왔어요."], ["In de stad is een auto niet praktisch.", "도시에서는 차가 실용적이지 않아요."], ["Volgende maand gaan ze verhuizen.", "다음 달에 그들은 이사해요."]]
      },
      {
        title: "3단계. 질문은 언제나 도치",
        body: "• 예/아니오 질문: <b>동사1이 1번</b>: <span class='nl'>Neem jij de bus naar het werk?</span><br>• 의문사 질문: 의문사(1) + 동사1(2) + 주어(3): <span class='nl'>Hoe ga je meestal op vakantie?</span> <span class='nl'>Waar gaat Adil meestal naartoe?</span><br>(je/jij가 동사 뒤에 오면 -t가 빠져요: ga je, neem je)",
        visual: { type: "blocks", caption: "의문사 → 동사1 → 주어", rows: [
          { words: ["Hoe", "ga", "je", "meestal", "op vakantie"], hl: [1], num: true, ko: "보통 휴가 어떻게 가요?" },
          { words: ["Hoelang", "ben", "je", "onderweg", "geweest"], hl: [1], hl2: [4], num: true, ko: "얼마나 걸려서 왔어요?" }
        ] },
        ex: [["Hoe ga je meestal op vakantie?", "보통 휴가 어떻게 가요?"], ["Hoe is Vera naar de studio gekomen?", "베라는 스튜디오에 어떻게 왔어요?"], ["Neem jij de bus naar het werk?", "버스로 출근해?"]]
      },
      {
        title: "4단계. 두 문장 잇기: want/en/maar/of vs omdat",
        body: "• <b>en, maar, want, of</b>: 뒤 문장 순서 <b>그대로</b> (14과)<br>• <b>omdat</b>: 뒤 문장 동사가 <b>맨 끝</b> (13과). 동사가 둘이면 둘 다 끝: <span class='nl'>omdat ik de bus gemist heb</span>, <span class='nl'>omdat ik op de bus kan slapen</span>",
        visual: { type: "blocks", caption: "want: 그대로 / omdat: 동사 끝", rows: [
          { words: ["…, want", "ik", "heb", "de bus", "gemist"], hl: [2], hl2: [4], ko: "want 뒤: ik heb … gemist" },
          { words: ["…, omdat", "ik", "de bus", "gemist", "heb"], hl: [4], hl2: [3], ko: "omdat 뒤: … gemist heb" }
        ] },
        ex: [["Ik ga te voet naar huis, want ik heb de bus gemist.", "버스를 놓쳐서 걸어서 집에 가요."], ["Ik ben te laat op school, omdat ik de bus gemist heb.", "버스를 놓쳐서 학교에 늦었어요."], ["Ik ga met de bus op reis, omdat ik op de bus kan slapen.", "버스에서 잘 수 있어서 버스로 여행 가요."]]
      },
      {
        title: "5단계. 자리표 한 장 요약",
        body: "아래 표를 보고 문장을 만들 때마다 '동사1은 몇 번 자리?'를 확인하세요. 분리동사의 앞부분(mee, over, op)도 동사2처럼 <b>끝</b>으로 가요: <span class='nl'>Ik <b>neem</b> veel bagage <b>mee</b> op vakantie.</span> (단, 장소·시간 같은 말이 그 뒤에 붙기도 해요.)",
        ex: [["Vandaag gaat Ken samen met een vriend de spullen ophalen.", "오늘 켄은 친구와 물건을 가지러 가요."], ["Op de bus sta ik altijd recht.", "버스에서 저는 항상 서서 가요."], ["'s Morgens sta ik vroeg op.", "아침에 일찍 일어나요."]]
      }
    ],
    mistakes: [
      "<span class='nl'>Vorige zomer <s>ik ben</s> …</span> ✘ → <span class='nl'>Vorige zomer <b>ben ik</b> …</span> ✔",
      "<span class='nl'>Ik heb <s>genomen</s> nog nooit het vliegtuig</span> ✘ → 과거분사는 끝: <span class='nl'>… het vliegtuig <b>genomen</b></span>",
      "<span class='nl'>Hoe <s>je gaat</s> …?</span> ✘ → <span class='nl'>Hoe <b>ga je</b> …?</span> ✔",
      "<span class='nl'>Ik <s>overstap</s> in Brugge</span> ✘ → <span class='nl'>Ik <b>stap</b> in Brugge <b>over</b></span> ✔ 보통 문장에서는 분리!"
    ],
    rules: [
      "보통 문장: 주어(1) + 동사1(2) + … + 동사2(끝)",
      "도치: 다른 말(1) + 동사1(2) + 주어(3)",
      "질문: (의문사) + 동사1 + 주어 …",
      "en/maar/want/of 뒤: 순서 그대로",
      "omdat 뒤: 동사 끝"
    ],
    table: { head: ["1", "2 (동사1)", "3", "가운데", "끝 (동사2)"], rows: [
      ["Ik", "heb", "—", "nog nooit het vliegtuig", "genomen"],
      ["Vorige zomer", "ben", "ik", "naar Marokko", "geweest"],
      ["Hoe", "ga", "je", "meestal op vakantie", "—"],
      ["Volgende maand", "gaan", "ze", "—", "verhuizen"],
      ["Ik", "neem", "—", "veel bagage", "mee"]
    ] },
    examples: [
      ["Elke dag ben ik een uur onderweg naar mijn werk.", "매일 출근하는 데 한 시간 걸려요."],
      ["Daarom hebben ze extra spullen nodig.", "그래서 물건이 더 필요해요."],
      ["Gelukkig is er een lift.", "다행히 엘리베이터가 있어요."],
      ["Waarom neemt Adil soms het vliegtuig?", "아딜은 왜 가끔 비행기를 타요?"],
      ["Om de twee jaar bezoekt Adil zijn familie in Marokko.", "아딜은 2년마다 모로코의 가족을 방문해요."]
    ],
    tip: "문장을 만들기 전에 손가락으로 세어 보세요: 1번에 뭐가 있지? → 2번은 무조건 동사1!",
    mc: [
      { q: "올바른 문장은?", opts: ["Ik ga te voet naar de bakker.", "Ik te voet ga naar de bakker.", "Te voet ik ga naar de bakker."], a: 0, ex: "주어(1) + 동사(2)." },
      { q: "Vorige zomer ___ naar Marokko geweest.", opts: ["ben ik", "ik ben", "ik geweest ben"], a: 0, ex: "시간이 1번 → 동사(ben) 2번, 주어 3번." },
      { q: "Hoe ___ meestal op vakantie?", opts: ["ga je", "je gaat", "gaat je"], a: 0, ex: "의문사 + 동사 + 주어. je 뒤로 가면 -t 없음." },
      { q: "In de stad ___ niet praktisch.", opts: ["is een auto", "een auto is"], a: 0, ex: "장소가 1번 → 도치: is een auto." },
      { q: "올바른 문장은?", opts: ["Ik heb nog nooit het vliegtuig genomen.", "Ik heb genomen nog nooit het vliegtuig.", "Ik nog nooit heb het vliegtuig genomen."], a: 0, ex: "과거분사는 끝." },
      { q: "Morgen ___ met de trein.", opts: ["ga ik", "ik ga"], a: 0, ex: "Morgen(1) + ga(2) + ik(3)." },
      { q: "올바른 것은? Ik ga te voet, …", opts: ["want ik heb de bus gemist.", "want ik de bus gemist heb."], a: 0, ex: "want 뒤 순서 그대로." },
      { q: "올바른 것은? Ik ben te laat, …", opts: ["omdat ik de bus gemist heb.", "omdat ik heb de bus gemist."], a: 0, ex: "omdat 뒤 동사 끝. (heb gemist 순서도 OK지만 '… heb de bus gemist'는 ✘)" },
      { q: "Elke dag ___ een uur onderweg.", opts: ["ben ik", "ik ben"], a: 0, ex: "Elke dag(1) → 도치." },
      { q: "올바른 질문은?", opts: ["Neem jij de bus naar het werk?", "Neemt jij de bus naar het werk?", "Jij de bus neemt naar het werk?"], a: 0, ex: "동사가 1번, jij 앞에서는 -t 없음." },
      { q: "'Ik wil boodschappen doen.'에서 동사1은?", opts: ["wil", "doen", "boodschappen"], a: 0, ex: "주어에 맞게 바뀐 동사 = wil. doen은 동사2." },
      { q: "Om de twee jaar ___ onze familie.", opts: ["bezoeken we", "we bezoeken"], a: 0, ex: "시간 표현이 1번 → 도치." },
      { q: "Vandaag ___ de spullen ophalen.", opts: ["gaat Ken", "Ken gaat", "gaat ophalen Ken"], a: 0, ex: "Vandaag(1) + gaat(2) + Ken(3) … ophalen(끝)." },
      { q: "올바른 문장은?", opts: ["Ik stap in Brugge over.", "Ik overstap in Brugge.", "Ik in Brugge stap over."], a: 0, ex: "보통 문장에서 분리동사는 나뉘어요: stap … over." },
      { q: "Daarom ___ extra spullen nodig.", opts: ["hebben ze", "ze hebben"], a: 0, ex: "Daarom(1) → 동사(2) → 주어(3)." }
    ],
    fill: [
      { q: "Vandaag ___ ik thuis. <span class='muted'>(werken)</span>", a: ["werk"], hint: "2번 자리", ex: "Vandaag werk ik thuis." },
      { q: "___ je meestal de bus? <span class='muted'>(nemen)</span>", a: ["Neem"], hint: "질문 1번", ex: "Neem je … (je 앞 -t 없음)." },
      { q: "In Deinze ___ het appartement goedkoper. <span class='muted'>(zijn)</span>", a: ["is"], hint: "장소(1) + ?", ex: "In Deinze is het appartement goedkoper." },
      { q: "Ik heb de trein ___. <span class='muted'>(nemen, 끝)</span>", a: ["genomen"], hint: "과거분사", ex: "genomen." },
      { q: "Morgen ___ we verhuizen. <span class='muted'>(gaan)</span>", a: ["gaan"], hint: "we + gaan", ex: "Morgen gaan we verhuizen." },
      { q: "Waar ___ Adil meestal naartoe? <span class='muted'>(gaan)</span>", a: ["gaat"], hint: "Adil = hij", ex: "Waar gaat Adil …" },
      { q: "Ik ga met de bus, omdat ik op de bus kan ___. <span class='muted'>(slapen)</span>", a: ["slapen"], hint: "동사원형", ex: "kan slapen." },
      { q: "Volgende maand gaan ze ___. <span class='muted'>(verhuizen)</span>", a: ["verhuizen"], hint: "동사원형, 끝", ex: "gaan … verhuizen." },
      { q: "Op de bus ___ ik altijd recht. <span class='muted'>(staan)</span>", a: ["sta"], hint: "2번 자리", ex: "Op de bus sta ik altijd recht." },
      { q: "Hoelang ___ je onderweg geweest? <span class='muted'>(zijn)</span>", a: ["ben"], hint: "je 앞", ex: "Hoelang ben je onderweg geweest?" },
      { q: "Hoe ___ Vera naar de studio gekomen? <span class='muted'>(zijn)</span>", a: ["is"], hint: "Vera = zij", ex: "komen → zijn: is gekomen." },
      { q: "'s Morgens ___ ik vroeg op. <span class='muted'>(opstaan)</span>", a: ["sta"], hint: "분리동사 앞부분", ex: "sta … op." },
      { q: "Ik ga te voet, omdat ik de bus gemist ___. <span class='muted'>(hebben)</span>", a: ["heb"], hint: "omdat → 끝", ex: "gemist heb." },
      { q: "Gelukkig ___ er een lift. <span class='muted'>(zijn)</span>", a: ["is"], hint: "2번 자리", ex: "Gelukkig is er een lift." },
      { q: "Wanneer ___ de trein? <span class='muted'>(vertrekken)</span>", a: ["vertrekt"], hint: "de trein = hij", ex: "Wanneer vertrekt de trein?" }
    ],
    order: [
      { ko: "저는 걸어서 빵집에 가요.", a: ["Ik ga te voet naar de bakker."], ex: "주어 + 동사 …" },
      { ko: "우리는 2년마다 가족을 방문해요.", a: ["We bezoeken om de twee jaar onze familie.", "Om de twee jaar bezoeken we onze familie."], ex: "둘 다 가능 (도치)." },
      { ko: "저는 비행기를 한 번도 안 타 봤어요.", a: ["Ik heb nog nooit het vliegtuig genomen."], ex: "genomen은 끝." },
      { ko: "보통 휴가 어떻게 가요?", a: ["Hoe ga je meestal op vakantie?"], ex: "Hoe + ga + je." },
      { ko: "지난 여름 모로코에 다녀왔어요. (Vorige zomer로 시작)", a: ["Vorige zomer ben ik naar Marokko geweest."], ex: "도치." },
      { ko: "도시에서는 차가 실용적이지 않아요. (In de stad로 시작)", a: ["In de stad is een auto niet praktisch."], ex: "In de stad + is + een auto." },
      { ko: "오늘 켄은 친구와 함께 물건을 가지러 가요.", a: ["Vandaag gaat Ken samen met een vriend de spullen ophalen."], ex: "Vandaag gaat Ken … ophalen." },
      { ko: "그래서 그들은 물건이 더 필요해요.", a: ["Daarom hebben ze extra spullen nodig."], ex: "Daarom + hebben + ze." },
      { ko: "다음 달에 그들은 이사해요.", a: ["Volgende maand gaan ze verhuizen."], ex: "도치 + 동사원형 끝." },
      { ko: "저는 매일 출근하는 데 한 시간 걸려요.", a: ["Ik ben elke dag een uur onderweg naar mijn werk.", "Elke dag ben ik een uur onderweg naar mijn werk."], ex: "onderweg zijn." },
      { ko: "너 버스로 출근해?", a: ["Neem jij de bus naar het werk?", "Neem je de bus naar het werk?"], ex: "동사가 1번." },
      { ko: "아침에 일찍 일어나요. ('s Morgens로 시작)", a: ["'s Morgens sta ik vroeg op."], ex: "sta … op." },
      { ko: "버스를 놓쳐서 걸어서 집에 가요. (omdat)", a: ["Ik ga te voet naar huis, omdat ik de bus gemist heb.", "Ik ga te voet naar huis, omdat ik de bus heb gemist."], ex: "omdat → 동사 끝." },
      { ko: "우리는 새 아파트를 찾았어요.", a: ["We hebben een nieuw appartement gevonden."], ex: "gevonden 끝." },
      { ko: "휴가 때 짐을 많이 가져가요.", a: ["Ik neem veel bagage mee op vakantie.", "Ik neem op vakantie veel bagage mee."], ex: "neem … mee." }
    ]
  }
];
