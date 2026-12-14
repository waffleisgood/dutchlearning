/* =========================================================
   시험 대비: 교재 연습문제 유형 세트 (Deel 4 · Deel 5)
   교재 지문은 그대로 옮기지 않고, 같은 내용으로 새로 쓴 글을 사용한다.
   item.t: "mc" | "jf"(juist/fout) | "fill" | "order"
     mc   { q, opts, a(정답 번호), ex }
     jf   { q, a: true|false, ex }
     fill { q, a: [정답들], hint, ex }
     order{ q(한국어 뜻), a: [정답 문장들], ex }
   set.solo: true면 지문 없이도 풀 수 있어서 모의고사에 섞어 냄
   새 Deel(6, 7 …)은 같은 형식으로 sets에 추가하면 된다.
   ========================================================= */
window.EXAM = {
  deels: [
    { n: 4, title: "Deel 4", ko: "집 구하기 · 교통수단", lessons: [13, 14, 15, 16, 17, 18, 19, 20] },
    { n: 5, title: "Deel 5", ko: "방 꾸미기 · 가구 · 위치", lessons: [21, 22, 23, 24, 25] },
    { n: 6, title: "Deel 6", ko: "교재 사진을 올려 주시면 추가돼요", soon: true },
    { n: 7, title: "Deel 7", ko: "교재 사진을 올려 주시면 추가돼요", soon: true }
  ],
  sets: [

    /* ===================== DEEL 4 ===================== */
    {
      id: "d4-woning", deel: 4, solo: true,
      title: "Hier woon ik! 우리 집 질문에 답하기",
      ko: "교재 1번 유형: 집에 대한 질문을 읽고 올바른 대답을 골라요. 대답 문장의 er is / er zijn, geen, 형용사 -e를 확인하세요.",
      items: [
        { t: "mc", q: "Woon je in een huis of een appartement?", opts: ["Ik woon in een appartement.", "Ik woon op een appartement.", "Ik ben in een appartement wonen."], a: 0, ex: "wonen + in een appartement / in een huis." },
        { t: "mc", q: "Hoeveel verdiepingen zijn er?", opts: ["Er zijn drie verdiepingen.", "Er is drie verdiepingen.", "Het zijn drie verdieping."], a: 0, ex: "여러 개 → er zijn + 복수 verdiepingen." },
        { t: "mc", q: "Woon je op het gelijkvloers of op een andere verdieping?", opts: ["Ik woon op de tweede verdieping.", "Ik woon in de tweede verdieping.", "Ik woon op het tweede verdieping."], a: 0, ex: "op + de verdieping (de-명사). op het gelijkvloers." },
        { t: "mc", q: "Is er een lift of een trap?", opts: ["Er is geen lift, alleen een trap.", "Er is niet een lift, alleen een trap.", "Er is geen een lift."], a: 0, ex: "een + 명사의 부정 → geen." },
        { t: "mc", q: "Heb je een badkamer met een bad of met een douche?", opts: ["Met een douche. Er is geen bad.", "Met een douche. Er is niet bad.", "Met een douche. Er geen bad is."], a: 0, ex: "Er is geen bad." },
        { t: "mc", q: "Heb je een ingerichte keuken?", opts: ["Ja, ik heb een ingerichte keuken.", "Ja, ik heb een ingericht keuken.", "Ja, ik heb ingerichte een keuken."], a: 0, ex: "de keuken → ingerichte (-e)." },
        { t: "mc", q: "Heb je centrale verwarming?", opts: ["Nee, ik heb geen centrale verwarming.", "Nee, ik heb niet centrale verwarming.", "Nee, ik heb centrale verwarming geen."], a: 0, ex: "관사 없는 명사의 부정 → geen." },
        { t: "mc", q: "Woon je in een rustige straat of in een drukke straat?", opts: ["Ik woon in een drukke straat.", "Ik woon in een druk straat.", "Ik woon in een drukke straten."], a: 0, ex: "de straat → drukke (k 두 번 + e)." },
        { t: "mc", q: "Heb je een garage of een autostaanplaats?", opts: ["Ik heb een autostaanplaats, maar geen garage.", "Ik heb een autostaanplaats, want geen garage.", "Ik heb een autostaanplaats, maar niet garage."], a: 0, ex: "반대 → maar, een garage의 부정 → geen garage." },
        { t: "mc", q: "Heb je een balkon of een terras?", opts: ["Ik heb een klein terras.", "Ik heb een kleine terras.", "Ik heb klein een terras."], a: 0, ex: "een + het terras → klein (-e 없음)." },
        { t: "fill", q: "Hoeveel slaapkamers ___ er? <span class='muted'>(zijn)</span>", a: ["zijn"], hint: "복수", ex: "slaapkamers → zijn er." },
        { t: "fill", q: "Heb je een ___? <span class='muted'>(다락방)</span>", a: ["zolder"], hint: "z…", ex: "de zolder." },
        { t: "fill", q: "Heb je een ___? <span class='muted'>(지하실)</span>", a: ["kelder"], hint: "k…", ex: "de kelder." },
        { t: "fill", q: "Heb je een ___? <span class='muted'>(창고 · 수납실)</span>", a: ["berging"], hint: "b…", ex: "de berging." },
        { t: "fill", q: "Ik woon op het ___. <span class='muted'>(지상층)</span>", a: ["gelijkvloers"], hint: "het g…", ex: "op het gelijkvloers." },
        { t: "order", q: "저는 조용한 거리에 살아요.", a: ["Ik woon in een rustige straat."], ex: "een rustige straat." },
        { t: "order", q: "지하실은 있지만 정원은 없어요.", a: ["Er is een kelder, maar er is geen tuin."], ex: "maar + er is geen …" }
      ]
    },
    {
      id: "d4-yumi", deel: 4,
      title: "읽기: 유미와 켄은 더 큰 집을 찾아요",
      ko: "교재 2번 유형(Op zoek naar een grotere woning). 글을 읽고 맞는 문장(juist)과 틀린 문장(fout)을 고르세요. 글에 없는 내용도 fout이에요.",
      text: "<p>Yumi en Ken wonen met hun zoontje Taro in een klein appartement in Gent. Het appartement ligt in een drukke straat. Er is maar één slaapkamer en de woonkamer is klein en donker. Taro slaapt nog bij zijn ouders op de kamer.</p><p>Yumi is zwanger: binnen twee maanden komt de baby. Ze betalen meer dan 800 euro huur per maand en de factuur voor gas, elektriciteit en water is ook hoog. Ze willen een groter appartement met 2 of 3 slaapkamers, maar in Gent is dat heel duur.</p><p>Ken werkt in het station van Gent en Yumi werkt in Deinze. In Deinze zijn de appartementen veel goedkoper. Op Immoweb vinden ze een mooi, ruim en energiezuinig appartement in een rustige straat in Deinze. Ken is met de trein maar tien minuten onderweg naar zijn werk. Yumi kan met de fiets of met de bus gaan. Volgende maand gaan ze verhuizen.</p>",
      items: [
        { t: "mc", q: "Wat is het onderwerp van de tekst?", opts: ["Yumi en Ken zoeken een grotere woning.", "Yumi en Ken gaan op vakantie.", "Yumi en Ken kopen een auto."], a: 0, ex: "onderwerp = 주제." },
        { t: "jf", q: "Yumi en Ken wonen nu in Deinze.", a: false, ex: "지금은 Gent에 살아요. Deinze로 이사 갈 거예요." },
        { t: "jf", q: "Yumi en Ken wonen in een klein appartement.", a: true, ex: "in een klein appartement in Gent." },
        { t: "jf", q: "Yumi en Ken gaan verhuizen.", a: true, ex: "Volgende maand gaan ze verhuizen." },
        { t: "jf", q: "Yumi en Ken verwachten een tweede zoontje.", a: false, ex: "아기가 태어나지만 아들인지는 글에 없어요. 글에 없는 내용 → fout." },
        { t: "jf", q: "Yumi werkt in Deinze.", a: true, ex: "Yumi werkt in Deinze." },
        { t: "jf", q: "Ken werkt in Deinze.", a: false, ex: "Ken werkt in het station van Gent." },
        { t: "jf", q: "Er zijn twee slaapkamers in hun appartement in Gent.", a: false, ex: "Er is maar één slaapkamer." },
        { t: "jf", q: "Ken en Yumi kunnen met het openbaar vervoer naar hun werk vanuit Deinze.", a: true, ex: "Ken met de trein, Yumi met de bus (of de fiets)." },
        { t: "jf", q: "Een appartement in Deinze is duurder dan in Gent.", a: false, ex: "In Deinze is het veel goedkoper." },
        { t: "fill", q: "Ze zoeken een groter appartement met 2 of 3 ___.", a: ["slaapkamers"], hint: "침실들", ex: "de slaapkamer → slaapkamers." },
        { t: "fill", q: "Het nieuwe appartement is mooi, ruim en ___. <span class='muted'>(에너지 효율이 좋은)</span>", a: ["energiezuinig"], hint: "e…", ex: "energiezuinig." },
        { t: "order", q: "그들은 다음 달에 이사할 거예요.", a: ["Volgende maand gaan ze verhuizen.", "Volgende maand verhuizen ze."], ex: "시간이 앞 → 동사 2번 (도치)." },
        { t: "order", q: "거실은 작고 어두워요.", a: ["De woonkamer is klein en donker."], ex: "is 뒤 형용사는 그대로." }
      ]
    },
    {
      id: "d4-immoweb", deel: 4,
      title: "Immoweb 광고 두 개: 겐트 vs 데인제",
      ko: "교재 4~6번 유형. 두 광고 정보를 보고 een/geen, 숫자, 질문, 비교 문제를 풀어요.",
      text: "<div class='exam-ads'><div class='panel'><b>Appartement te huur — Gent</b><br>€ 790 per maand + € 60 algemene kosten<br>1 slaapkamer · 52 m² · gelijkvloers (verdieping 0)<br>woonkamer met ingerichte open keuken<br>badkamer met douche (geen bad) · aparte wc<br>klein terras · geen berging<br>geen lift · geen autostaanplaats of garage<br>3 km van het centrum, straat met winkels, scholen en een bus<br>gas, elektriciteit en water: niet inbegrepen<br>bouwjaar 1993 · energiescore (EPC) C · geen dubbel glas</div><div class='panel'><b>Appartement te huur — Deinze</b><br>€ 830 per maand + € 75 algemene kosten<br>3 slaapkamers (2 grote, 1 kleine) · 147 m² · derde verdieping<br>lift · lichte woon- en eetkamer met grote ramen<br>ingerichte keuken met alle toestellen<br>2 badkamers (1 met bad en douche, 1 met douche) · 2 aparte wc's<br>groot, zonnig balkon (6 m²) · ruime berging<br>2 autostaanplaatsen in de kelder<br>rustige straat in het centrum: winkels, scholen, bus en trein op wandelafstand<br>gas, elektriciteit en water: niet inbegrepen<br>bouwjaar 2016 · energiescore (EPC) A · dubbel glas</div></div>",
      items: [
        { t: "mc", q: "Wat voor tekst is het?", opts: ["een webpagina", "een e-mail", "een uitnodiging", "een whatsappbericht"], a: 0, ex: "Immoweb = 부동산 웹사이트." },
        { t: "mc", q: "Wat is het onderwerp?", opts: ["een appartement te huur", "een appartement te koop", "een huis te huur", "een huis te koop"], a: 0, ex: "te huur = 임대(월세)." },
        { t: "fill", q: "Gent: Er is ___ bad.", a: ["geen"], hint: "een / geen", ex: "douche만 있어요 → geen bad." },
        { t: "fill", q: "Gent: Er is ___ aparte wc.", a: ["een"], hint: "een / geen", ex: "een aparte wc." },
        { t: "fill", q: "Gent: Er is ___ lift.", a: ["geen"], hint: "een / geen", ex: "geen lift." },
        { t: "fill", q: "Gent: Er is ___ terras.", a: ["een"], hint: "een / geen", ex: "een klein terras." },
        { t: "fill", q: "Gent: Er is ___ autostaanplaats of garage.", a: ["geen"], hint: "een / geen", ex: "geen." },
        { t: "fill", q: "Gent: Er is ___ ingerichte keuken.", a: ["een"], hint: "een / geen", ex: "een ingerichte open keuken." },
        { t: "fill", q: "Deinze: Er is ___ lift.", a: ["een"], hint: "een / geen", ex: "lift: ja." },
        { t: "fill", q: "Deinze: Er zijn ___ slaapkamers.", a: ["drie", "3"], hint: "숫자", ex: "3 slaapkamers." },
        { t: "fill", q: "Deinze: Er zijn ___ autostaanplaatsen.", a: ["twee", "2"], hint: "숫자", ex: "2 autostaanplaatsen in de kelder." },
        { t: "fill", q: "Hoeveel m² is het appartement in Gent? Het is ___ m².", a: ["52"], hint: "숫자", ex: "52 vierkante meter." },
        { t: "fill", q: "In welk jaar is het appartement in Deinze gebouwd? In ___.", a: ["2016"], hint: "bouwjaar", ex: "bouwjaar 2016." },
        { t: "fill", q: "Welke energiescore heeft het appartement in Gent? ___", a: ["C"], hint: "EPC", ex: "EPC C." },
        { t: "mc", q: "Zijn gas, elektriciteit en water inbegrepen in de huurprijs?", opts: ["Nee, ze zijn niet inbegrepen.", "Ja, alles is inbegrepen."], a: 0, ex: "두 광고 모두 niet inbegrepen." },
        { t: "mc", q: "Ligt het appartement in Deinze ver van winkels en openbaar vervoer?", opts: ["Nee, alles is op wandelafstand.", "Ja, het ligt ver van de winkels."], a: 0, ex: "op wandelafstand = 걸어갈 수 있는 거리." },
        { t: "mc", q: "Dit appartement is groter.", opts: ["het appartement in Gent", "het appartement in Deinze"], a: 1, ex: "147 m² > 52 m²." },
        { t: "mc", q: "Dit appartement is duurder.", opts: ["het appartement in Gent", "het appartement in Deinze"], a: 1, ex: "830 > 790." },
        { t: "mc", q: "Dit appartement heeft meer slaapkamers.", opts: ["het appartement in Gent", "het appartement in Deinze"], a: 1, ex: "3 > 1." },
        { t: "mc", q: "Dit appartement heeft minder wc's.", opts: ["het appartement in Gent", "het appartement in Deinze"], a: 0, ex: "Gent 1 < Deinze 2. minder = 더 적은." },
        { t: "mc", q: "Dit appartement is verder van het centrum.", opts: ["het appartement in Gent", "het appartement in Deinze"], a: 0, ex: "Gent: 3 km van het centrum. ver → verder." },
        { t: "mc", q: "Dit appartement heeft een betere energiescore.", opts: ["het appartement in Gent", "het appartement in Deinze"], a: 1, ex: "A가 C보다 좋아요. goed → beter." },
        { t: "mc", q: "Dit appartement heeft een kleiner balkon of terras.", opts: ["het appartement in Gent", "het appartement in Deinze"], a: 0, ex: "Gent: klein terras." },
        { t: "mc", q: "Dit appartement is moderner.", opts: ["het appartement in Gent", "het appartement in Deinze"], a: 1, ex: "2016 > 1993." }
      ]
    },
    {
      id: "d4-email", deel: 4,
      title: "읽기: 유미의 이메일 — 새 아파트를 찾았어요!",
      ko: "교재 7번 유형. 이메일을 읽고 글의 종류, 보낸 사람, 받는 사람, 이유, juist/fout을 답해요.",
      text: "<p><b>Van:</b> Yumi · <b>Aan:</b> Clara · <b>Onderwerp:</b> Nieuw appartement!</p><p>Dag Clara,</p><p>Super nieuws: we hebben een nieuw appartement gevonden, in het centrum van Deinze! Het is veel groter, moderner en mooier dan ons appartement in Gent. Er zijn drie slaapkamers, dus Taro en de baby krijgen elk een eigen kamer. Er zijn ook twee badkamers: één met een bad en een douche, en één met een douche. En er zijn twee aparte wc's en een ruime berging.</p><p>Het appartement is op de derde verdieping, maar gelukkig is er een lift. Aan de woonkamer is er een groot en zonnig balkon. Overal zijn er grote ramen, dus het is veel lichter dan in Gent. In de kelder zijn er twee autostaanplaatsen: daar kunnen ook onze fietsen staan.</p><p>En het is maar een beetje duurder dan ons appartement in Gent. Ongelooflijk, toch? Als ik de sleutel heb, stuur ik je foto's. Help je ons volgende maand met de verhuizing?</p><p>Dikke kus,<br>Yumi</p>",
      items: [
        { t: "mc", q: "Wat voor tekst is het?", opts: ["een e-mail", "een webpagina", "een krantenartikel", "een whatsappbericht"], a: 0, ex: "Van / Aan / Onderwerp → e-mail." },
        { t: "mc", q: "Wie heeft deze e-mail gestuurd?", opts: ["Yumi", "Clara", "Ken"], a: 0, ex: "Van: Yumi." },
        { t: "mc", q: "Naar wie heeft ze deze e-mail gestuurd?", opts: ["naar Clara", "naar Ken", "naar Taro"], a: 0, ex: "Aan: Clara." },
        { t: "mc", q: "Waarom heeft zij deze e-mail gestuurd?", opts: ["Omdat zij een nieuw appartement gevonden heeft.", "Omdat zij een appartement wil huren.", "Omdat zij volgende zaterdag gaat verhuizen.", "Omdat zij een groter appartement zoekt."], a: 0, ex: "omdat + … gevonden heeft (동사 끝)." },
        { t: "jf", q: "Yumi gaat in het centrum van Deinze wonen.", a: true, ex: "in het centrum van Deinze." },
        { t: "jf", q: "Er zijn drie slaapkamers.", a: true, ex: "drie slaapkamers." },
        { t: "jf", q: "Er zijn twee badkamers met een douche.", a: true, ex: "두 욕실 모두 샤워기가 있어요 (하나는 욕조도)." },
        { t: "jf", q: "Er zijn twee wc's.", a: true, ex: "twee aparte wc's." },
        { t: "jf", q: "Er is een lift.", a: true, ex: "gelukkig is er een lift." },
        { t: "jf", q: "Er is geen balkon.", a: false, ex: "een groot en zonnig balkon." },
        { t: "jf", q: "Het nieuwe appartement is duurder dan het vorige appartement.", a: true, ex: "maar een beetje duurder = 조금 더 비싸요." },
        { t: "jf", q: "Het nieuwe appartement is moderner dan het vorige.", a: true, ex: "groter, moderner en mooier." },
        { t: "jf", q: "Het appartement is op het gelijkvloers.", a: false, ex: "op de derde verdieping." },
        { t: "order", q: "우리는 새 아파트를 찾았어요.", a: ["We hebben een nieuw appartement gevonden.", "Wij hebben een nieuw appartement gevonden."], ex: "een + het appartement → nieuw." }
      ]
    },
    {
      id: "d4-verhuisd", deel: 4,
      title: "읽기: 켄과 유미가 이사했어요",
      ko: "수업 추가 읽기 유형. 글을 읽고 juist/fout을 고르고, 글에 나온 동사의 현재완료를 써요.",
      text: "<p>Ken en Yumi zijn verhuisd. Ze wonen nu in hun nieuwe appartement in Deinze. Het nieuwe appartement is veel groter dan het oude appartement in Gent, en daarom hebben ze nog extra spullen nodig.</p><p>Gelukkig zijn er op Facebook groepen waar je gratis spullen kan vinden. In de groep <i>Gratis en voor niks</i> hebben Ken en Yumi al verschillende spullen gereserveerd. Vandaag gaat Ken de spullen ophalen, samen met een vriend. Daarvoor heeft hij een kleine vrachtwagen gehuurd.</p>",
      items: [
        { t: "jf", q: "Ken en Yumi wonen in het nieuwe appartement.", a: true, ex: "Ze wonen nu in hun nieuwe appartement." },
        { t: "jf", q: "Het appartement in Gent is kleiner dan het nieuwe appartement.", a: true, ex: "het nieuwe is veel groter." },
        { t: "jf", q: "Ken en Yumi hebben nieuwe meubels gekocht.", a: false, ex: "gratis spullen gereserveerd, niet gekocht." },
        { t: "jf", q: "Ken gaat de spullen ophalen met zijn broer.", a: false, ex: "samen met een vriend." },
        { t: "jf", q: "Ken heeft een vrachtwagen gehuurd.", a: true, ex: "een kleine vrachtwagen gehuurd." },
        { t: "fill", q: "Ken en Yumi zijn ___. <span class='muted'>(verhuizen)</span>", a: ["verhuisd"], hint: "ver- → ge- 없음", ex: "verhuizen → verhuisd (zijn)." },
        { t: "fill", q: "Ze hebben gratis spullen ___. <span class='muted'>(vinden)</span>", a: ["gevonden"], hint: "불규칙", ex: "vinden → gevonden." },
        { t: "fill", q: "Ze hebben spullen ___. <span class='muted'>(reserveren)</span>", a: ["gereserveerd"], hint: "ge…d", ex: "reserveren → gereserveerd." },
        { t: "fill", q: "Ken heeft de spullen ___. <span class='muted'>(ophalen)</span>", a: ["opgehaald"], hint: "분리동사", ex: "op + ge + haald." },
        { t: "fill", q: "Hij heeft een vrachtwagen ___. <span class='muted'>(huren)</span>", a: ["gehuurd"], hint: "ge…d", ex: "huren → gehuurd." },
        { t: "mc", q: "Ken en Yumi ___ verhuisd.", opts: ["zijn", "hebben"], a: 0, ex: "verhuizen(장소 이동) → zijn." },
        { t: "fill", q: "Ze hebben extra spullen ___. <span class='muted'>(필요하다: … hebben)</span>", a: ["nodig"], hint: "n…", ex: "nodig hebben." }
      ]
    },
    {
      id: "d4-vervoer", deel: 4, solo: true,
      title: "교통수단: Hoe ga je …? 장점과 단점",
      ko: "교재 '4 Mijn favoriete transportmiddel' 유형. 교통수단 표현, 장점(voordeel)·단점(nadeel), 느낌 표현을 연습해요.",
      items: [
        { t: "mc", q: "Hoe ga je naar de supermarkt? (걸어서)", opts: ["Ik ga te voet.", "Ik ga met de voet.", "Ik ga op voet."], a: 0, ex: "걸어서 = te voet (교재 답에서 met de voet → te voet로 고치셨죠)." },
        { t: "mc", q: "Ik ga met de trein naar Brussel. = Ik ___ de trein naar Brussel.", opts: ["neem", "ga", "rijd"], a: 0, ex: "met de trein gaan = de trein nemen." },
        { t: "mc", q: "Hoe ___ je meestal op vakantie?", opts: ["ga", "neem", "ben"], a: 0, ex: "op vakantie gaan." },
        { t: "fill", q: "Ik ga ___ het vliegtuig naar Marokko.", a: ["met"], hint: "m…", ex: "met het vliegtuig." },
        { t: "fill", q: "Ik ben elke dag een uur ___ naar mijn werk. <span class='muted'>(이동 중)</span>", a: ["onderweg"], hint: "o…", ex: "onderweg zijn." },
        { t: "fill", q: "Met de auto sta ik vaak in de ___.", a: ["file"], hint: "교통 체증", ex: "in de file staan." },
        { t: "fill", q: "Ik ga naar de winkel, want ik heb melk en brood ___.", a: ["nodig"], hint: "n…", ex: "nodig hebben." },
        { t: "fill", q: "Op de bus sta ik altijd ___. <span class='muted'>(rechtstaan)</span>", a: ["recht"], hint: "분리 앞부분", ex: "ik sta recht." },
        { t: "fill", q: "Ik neem twee bussen. Ik stap in Brugge ___. <span class='muted'>(갈아타다)</span>", a: ["over"], hint: "overstappen", ex: "ik stap over." },
        { t: "fill", q: "Ik neem niet veel bagage ___. <span class='muted'>(meenemen)</span>", a: ["mee"], hint: "분리 앞부분", ex: "ik neem … mee." },
        { t: "fill", q: "Volgende week gaan we op ___ naar Barcelona. <span class='muted'>(짧은 도시 여행)</span>", a: ["citytrip"], hint: "c…", ex: "op citytrip gaan." },
        { t: "fill", q: "Haar man werkt tot 's avonds ___. <span class='muted'>(늦게)</span>", a: ["laat"], hint: "l…", ex: "'s avonds laat." },
        { t: "mc", q: "Op de bus kan je de krant lezen.", opts: ["voordeel", "nadeel"], a: 0, ex: "좋은 점 → voordeel." },
        { t: "mc", q: "Je moet lang op de bus wachten.", opts: ["voordeel", "nadeel"], a: 1, ex: "wachten op de bus → nadeel." },
        { t: "mc", q: "De bus is vaak vol en druk.", opts: ["voordeel", "nadeel"], a: 1, ex: "nadeel." },
        { t: "mc", q: "In de bus is het warm en droog.", opts: ["voordeel", "nadeel"], a: 0, ex: "교재 예문: Dat is een voordeel." },
        { t: "mc", q: "De bus komt dikwijls te laat.", opts: ["voordeel", "nadeel"], a: 1, ex: "교재 예문: Dat is een nadeel." },
        { t: "mc", q: "Met de fiets sta je nooit in de file.", opts: ["voordeel", "nadeel"], a: 0, ex: "voordeel van de fiets." },
        { t: "mc", q: "Fietsen in de regen vind ik ___! (끔찍해)", opts: ["vreselijk", "gezond", "gemakkelijk"], a: 0, ex: "vreselijk = 끔찍한." },
        { t: "mc", q: "In de file staan vind ik ___! (짜증 나)", opts: ["vervelend", "leuk", "gezond"], a: 0, ex: "vervelend." },
        { t: "mc", q: "Fietsen in de stad is ___. (위험한)", opts: ["gevaarlijk", "gemakkelijk", "gezellig"], a: 0, ex: "gevaarlijk ≠ gemakkelijk(편한)." },
        { t: "mc", q: "Vliegen is ___ voor het milieu.", opts: ["slecht", "gezond", "gratis"], a: 0, ex: "slecht voor het milieu." },
        { t: "order", q: "저는 항상 자전거로 학교에 가요.", a: ["Ik ga altijd met de fiets naar school."], ex: "met de fiets … gaan." },
        { t: "order", q: "너 버스 타고 출근해?", a: ["Neem jij de bus naar het werk?", "Neem je de bus naar het werk?"], ex: "질문 → 동사 먼저." }
      ]
    },
    {
      id: "d4-omdat", deel: 4, solo: true,
      title: "omdat + 키워드로 문장 만들기 (교재 17~19번)",
      ko: "교재 유형: 키워드(steekwoorden)로 omdat 문장을 만들어요. omdat 뒤에서는 동사가 맨 끝, 조동사(kan)가 있으면 동사원형이 맨 끝이에요.",
      items: [
        { t: "order", q: "차를 타요. 왜냐하면 짐을 많이 가져갈 수 있어서요. <span class='muted'>(meenemen / veel bagage)</span>", a: ["Ik neem de auto, omdat ik veel bagage kan meenemen."], ex: "omdat ik … kan meenemen (교재 답 'omdat ik veel bagage meenemen'은 kan이 빠졌어요)." },
        { t: "order", q: "버스를 타요. 버스에서 잘 수 있어서요. <span class='muted'>(op de bus / kunnen / slapen)</span>", a: ["Ik neem de bus, omdat ik op de bus kan slapen."], ex: "kunnen → ik kan, 동사원형 slapen은 맨 끝." },
        { t: "order", q: "기차를 타요. 오래 이동하지 않아도 돼서요. <span class='muted'>(niet lang onderweg)</span>", a: ["Ik neem de trein, omdat ik niet lang onderweg ben."], ex: "onderweg zijn → … onderweg ben." },
        { t: "order", q: "버스를 타요. 버스에서 책을 읽을 수 있어서요. <span class='muted'>(op de bus / kunnen / lezen)</span>", a: ["Ik neem de bus, omdat ik op de bus kan lezen."], ex: "kan … lezen." },
        { t: "order", q: "차를 타요. 필요한 게 많아서요. <span class='muted'>(veel nodig)</span>", a: ["Ik neem de auto, omdat ik veel nodig heb."], ex: "ik heb (hebt ✘)." },
        { t: "order", q: "아딜은 비행기를 타요. 모로코가 멀어서요. <span class='muted'>(Marokko / ver)</span>", a: ["Adil neemt het vliegtuig, omdat Marokko ver is."], ex: "omdat Marokko ver is." },
        { t: "order", q: "자전거를 타요. 자전거 타기가 건강에 좋아서요. <span class='muted'>(fietsen / gezond)</span>", a: ["Ik neem de fiets, omdat fietsen gezond is."], ex: "fietsen(주어) … is." },
        { t: "order", q: "버스를 타요. 정류장이 가까워서요. <span class='muted'>(bushalte / dichtbij)</span>", a: ["Ik neem de bus, omdat de bushalte dichtbij is."], ex: "omdat de bushalte dichtbij is." },
        { t: "order", q: "기차를 타요. 기차가 환경에 좋아서요. <span class='muted'>(trein / goed voor het milieu)</span>", a: ["Ik neem de trein, omdat de trein goed voor het milieu is."], ex: "… goed voor het milieu is." },
        { t: "order", q: "차를 타요. 차 운전하는 걸 좋아해서요. <span class='muted'>(met de auto / rijden / 😊)</span>", a: ["Ik neem de auto, omdat ik graag met de auto rijd."], ex: "graag + 동사는 ik형 rijd, 맨 끝." },
        { t: "order", q: "버스를 타요. 버스에서 책 읽는 걸 좋아해서요. <span class='muted'>(op de bus / lezen / 😊)</span>", a: ["Ik neem de bus, omdat ik graag op de bus lees."], ex: "lees (lezen ✘ — 교재에서 고치셨죠)." },
        { t: "order", q: "자전거를 타요. 교통 체증에 갇히는 게 싫어서요. <span class='muted'>(in de file / staan / ☹)</span>", a: ["Ik neem de fiets, omdat ik niet graag in de file sta."], ex: "niet graag … sta." },
        { t: "order", q: "기차를 타요. 운전하는 걸 싫어해서요. <span class='muted'>(met de auto / rijden / ☹)</span>", a: ["Ik neem de trein, omdat ik niet graag met de auto rijd."], ex: "niet graag … rijd." },
        { t: "fill", q: "…, omdat ik veel nodig ___. <span class='muted'>(hebben)</span>", a: ["heb"], hint: "ik형", ex: "ik heb." },
        { t: "fill", q: "…, omdat ik op de bus ___ slapen. <span class='muted'>(kunnen)</span>", a: ["kan"], hint: "ik형", ex: "ik kan." },
        { t: "fill", q: "Vera neemt de fiets, omdat ze niet graag in de file ___. <span class='muted'>(staan)</span>", a: ["staat"], hint: "ze형", ex: "ze staat." },
        { t: "mc", q: "Ik neem de bus, ___ ik heb geen auto.", opts: ["want", "omdat"], a: 0, ex: "뒤가 보통 어순(ik heb …) → want." },
        { t: "mc", q: "Ik neem de bus, ___ ik geen auto heb.", opts: ["omdat", "want"], a: 0, ex: "동사가 끝(… heb) → omdat." },
        { t: "mc", q: "Ik neem de bus niet, omdat …", opts: ["ik ver van een bushalte woon.", "ik woon ver van een bushalte.", "woon ik ver van een bushalte."], a: 0, ex: "omdat → 동사 woon이 끝." },
        { t: "mc", q: "Ik neem de bus, want …", opts: ["op de bus kan je slapen.", "op de bus je kan slapen.", "je op de bus kan slapen."], a: 0, ex: "want 뒤는 보통 문장: 장소(1) + kan(2) + je." }
      ]
    },
    {
      id: "d4-perfectum", deel: 4, solo: true,
      title: "Al eens …? 경험 말하기 · 현재완료 (Perfectumtraining)",
      ko: "교재 24~25번 유형(Hoeveel cursisten hebben al eens …? / draaikaartjes). 과거분사와 hebben/zijn을 연습해요.",
      items: [
        { t: "fill", q: "Heb jij al eens met een tandem ___? <span class='muted'>(fietsen)</span>", a: ["gefietst"], hint: "s → t", ex: "gefietst." },
        { t: "fill", q: "Heb jij al eens met een vrachtwagen ___? <span class='muted'>(rijden)</span>", a: ["gereden"], hint: "불규칙", ex: "gereden." },
        { t: "fill", q: "Ben jij al eens in een helikopter ___? <span class='muted'>(vliegen)</span>", a: ["gevlogen"], hint: "불규칙", ex: "gevlogen." },
        { t: "fill", q: "Heb jij al eens met de auto in de file ___? <span class='muted'>(staan)</span>", a: ["gestaan"], hint: "ge…", ex: "gestaan." },
        { t: "fill", q: "Heb jij al eens langer dan een uur op een trein ___? <span class='muted'>(wachten)</span>", a: ["gewacht"], hint: "t 하나", ex: "gewacht." },
        { t: "fill", q: "Heb jij al eens een boek in de tram ___? <span class='muted'>(lezen)</span>", a: ["gelezen"], hint: "불규칙", ex: "gelezen." },
        { t: "fill", q: "Heb jij al eens in een bus ___? <span class='muted'>(slapen)</span>", a: ["geslapen"], hint: "p 하나", ex: "geslapen." },
        { t: "fill", q: "Heb jij je auto al eens fout ___? <span class='muted'>(parkeren)</span>", a: ["geparkeerd"], hint: "ge…d", ex: "geparkeerd." },
        { t: "mc", q: "Ik ___ naar België gevlogen.", opts: ["ben", "heb"], a: 0, ex: "목적지(naar België) → zijn." },
        { t: "mc", q: "Wij ___ verhuisd.", opts: ["zijn", "hebben"], a: 0, ex: "verhuizen → zijn." },
        { t: "mc", q: "Zij ___ haar tanden gepoetst.", opts: ["heeft", "is"], a: 0, ex: "poetsen → hebben." },
        { t: "mc", q: "Adil ___ zijn familie in Marokko bezocht.", opts: ["heeft", "is"], a: 0, ex: "bezoeken → hebben." },
        { t: "fill", q: "bezoeken → (hebben) ___", a: ["bezocht"], hint: "be- → ge- 없음", ex: "bezocht." },
        { t: "fill", q: "ontbijten → (hebben) ___", a: ["ontbeten"], hint: "ont- → ge- 없음", ex: "ontbeten." },
        { t: "fill", q: "opstaan → (zijn) ___", a: ["opgestaan"], hint: "분리동사", ex: "op + ge + staan." },
        { t: "fill", q: "thuisblijven → (zijn) ___", a: ["thuisgebleven"], hint: "분리동사", ex: "thuis + ge + bleven." },
        { t: "fill", q: "kijken → (hebben) ___", a: ["gekeken"], hint: "ij → e", ex: "gekeken." },
        { t: "fill", q: "snijden → (hebben) ___", a: ["gesneden"], hint: "ij → e", ex: "gesneden." },
        { t: "fill", q: "Luca heeft een pizza ___. <span class='muted'>(eten)</span>", a: ["gegeten"], hint: "불규칙", ex: "gegeten." },
        { t: "fill", q: "Fieke is met vriendinnen op restaurant ___. <span class='muted'>(zijn)</span>", a: ["geweest"], hint: "불규칙", ex: "geweest." },
        { t: "order", q: "저는 기차를 한 번도 타 본 적이 없어요.", a: ["Ik heb nog nooit de trein genomen."], ex: "nog nooit + 과거분사." },
        { t: "order", q: "너 탠덤 자전거 타 본 적 있어?", a: ["Heb jij al eens met een tandem gefietst?", "Heb je al eens met een tandem gefietst?"], ex: "al eens." },
        { t: "order", q: "지난여름에 모로코에 갔었어요. <span class='muted'>(Vorige zomer로 시작)</span>", a: ["Vorige zomer ben ik naar Marokko geweest."], ex: "시간(1) + ben(2) + ik." }
      ]
    },
    {
      id: "d4-vergelijken", deel: 4, solo: true,
      title: "비교하기 · geen / niet (교재 문법)",
      ko: "교재 문법 Vergelijken, Comparatief en superlatief, Negatie 유형. even … als / -er dan / het -st와 geen·niet 위치를 연습해요.",
      items: [
        { t: "fill", q: "Mijn appartement is ___ dan jouw appartement. <span class='muted'>(duur)</span>", a: ["duurder"], hint: "-r → -der", ex: "duur → duurder." },
        { t: "fill", q: "Ons nieuwe appartement ligt ___ van het centrum dan het oude. <span class='muted'>(ver)</span>", a: ["verder"], hint: "-r → -der", ex: "ver → verder." },
        { t: "fill", q: "Onze woonkamer is nu ___ dan in het vorige appartement. <span class='muted'>(ruim)</span>", a: ["ruimer"], hint: "+er", ex: "ruimer." },
        { t: "fill", q: "We hebben ___ slaapkamers dan in het oude appartement. <span class='muted'>(veel)</span>", a: ["meer"], hint: "불규칙", ex: "veel → meer." },
        { t: "fill", q: "Het nieuwe appartement is ___ dan het oude. <span class='muted'>(goed)</span>", a: ["beter"], hint: "불규칙", ex: "goed → beter." },
        { t: "fill", q: "Ik neem ___ de trein dan de bus. <span class='muted'>(graag)</span>", a: ["liever"], hint: "불규칙", ex: "graag → liever." },
        { t: "fill", q: "De bus is goedkoper dan de auto, maar fietsen is het ___. <span class='muted'>(goedkoop)</span>", a: ["goedkoopst"], hint: "최상급", ex: "het goedkoopst." },
        { t: "fill", q: "Ik ga het ___ met de fiets naar het werk. <span class='muted'>(graag, 최상급)</span>", a: ["liefst"], hint: "최상급", ex: "het liefst." },
        { t: "fill", q: "Ons appartement is even duur ___ jouw appartement.", a: ["als"], hint: "even … ___", ex: "even … als." },
        { t: "fill", q: "Het appartement in Gent heeft ___ wc's dan het appartement in Deinze. <span class='muted'>(weinig)</span>", a: ["minder"], hint: "불규칙", ex: "weinig → minder." },
        { t: "fill", q: "Fietsen is ___ dan de auto nemen. <span class='muted'>(gezond)</span>", a: ["gezonder"], hint: "+er", ex: "gezonder." },
        { t: "fill", q: "In de stad is de fiets ___ dan de auto. <span class='muted'>(gemakkelijk)</span>", a: ["gemakkelijker"], hint: "+er", ex: "gemakkelijker." },
        { t: "mc", q: "Mijn huis is groter ___ jouw huis.", opts: ["dan", "als"], a: 0, ex: "비교급 + dan." },
        { t: "mc", q: "Er is ___ lift.", opts: ["geen", "niet"], a: 0, ex: "een lift → geen lift." },
        { t: "mc", q: "Er is ___ centrale verwarming.", opts: ["geen", "niet"], a: 0, ex: "관사 없는 명사 → geen." },
        { t: "mc", q: "Ik neem ___ elke dag de bus.", opts: ["niet", "geen"], a: 0, ex: "elke dag 앞 → niet." },
        { t: "mc", q: "Ik woon ___ graag in het centrum.", opts: ["niet", "geen"], a: 0, ex: "graag 앞 → niet." },
        { t: "mc", q: "Ik woon ___ op de derde verdieping.", opts: ["niet", "geen"], a: 0, ex: "전치사(op) 앞 → niet." },
        { t: "mc", q: "Ik neem de trein ___.", opts: ["niet", "geen"], a: 0, ex: "de trein(정해진 것) → niet, 문장 끝." },
        { t: "order", q: "버스는 차보다 싸지만, 자전거가 제일 싸요.", a: ["De bus is goedkoper dan de auto, maar fietsen is het goedkoopst."], ex: "goedkoper dan / het goedkoopst." }
      ]
    },
    {
      id: "d4-zinsbouw", deel: 4, solo: true,
      title: "어순: 보통 문장 · 도치 · want / omdat (Zinsconstructie)",
      ko: "교재 문법 Zinsconstructie 유형. 블록을 순서대로 놓아 문장을 만들어요.",
      items: [
        { t: "order", q: "저는 걸어서 빵집에 가요.", a: ["Ik ga te voet naar de bakker."], ex: "주어(1) + 동사(2)." },
        { t: "order", q: "우리는 2년마다 가족을 방문해요.", a: ["We bezoeken om de twee jaar onze familie.", "Wij bezoeken om de twee jaar onze familie."], ex: "om de twee jaar = 2년마다." },
        { t: "order", q: "휴가는 보통 어떻게 가요?", a: ["Hoe ga je meestal op vakantie?"], ex: "질문 → 도치." },
        { t: "order", q: "지난여름에 모로코에 갔었어요. <span class='muted'>(Vorige zomer로 시작)</span>", a: ["Vorige zomer ben ik naar Marokko geweest."], ex: "시간 → 도치." },
        { t: "order", q: "도시에서는 차가 실용적이지 않아요. <span class='muted'>(In de stad로 시작)</span>", a: ["In de stad is een auto niet praktisch."], ex: "장소 → 도치." },
        { t: "order", q: "마야는 목이 아프고 열이 나요.", a: ["Maya heeft keelpijn en ze heeft koorts."], ex: "en 뒤는 보통 어순." },
        { t: "order", q: "버스를 놓쳐서 걸어서 집에 가요. <span class='muted'>(want)</span>", a: ["Ik ga te voet naar huis, want ik heb de bus gemist."], ex: "want + 보통 어순." },
        { t: "order", q: "자전거로 장을 보고 싶지만 자전거가 없어요.", a: ["Ik wil boodschappen met de fiets doen, maar ik heb geen fiets."], ex: "maar + 보통 어순." },
        { t: "order", q: "마야는 학교에서 멀지 않게 살아서 걸어서 집에 가요. <span class='muted'>(omdat)</span>", a: ["Maya gaat te voet naar huis, omdat ze niet ver van de school woont."], ex: "omdat → woont가 끝." },
        { t: "order", q: "버스를 놓쳐서 학교에 늦었어요. <span class='muted'>(omdat)</span>", a: ["Ik ben te laat op school, omdat ik de bus gemist heb.", "Ik ben te laat op school, omdat ik de bus heb gemist."], ex: "동사 두 개 → 둘 다 끝 (gemist heb / heb gemist)." },
        { t: "order", q: "버스에서 잘 수 있어서 버스로 여행 가요. <span class='muted'>(omdat)</span>", a: ["Ik ga met de bus op reis, omdat ik op de bus kan slapen."], ex: "kan slapen이 끝." },
        { t: "order", q: "우리 아파트가 너무 작아서 이사해요. <span class='muted'>(want)</span>", a: ["Wij gaan verhuizen, want ons appartement is te klein.", "We gaan verhuizen, want ons appartement is te klein."], ex: "want + 보통 어순." },
        { t: "order", q: "지상층에는 설비가 갖춰진 주방이 있어요. <span class='muted'>(Op het gelijkvloers로 시작)</span>", a: ["Op het gelijkvloers is er een ingerichte keuken."], ex: "장소 + is + er." },
        { t: "order", q: "토니아는 아침 일찍 일을 시작해요.", a: ["Tonia begint 's morgens vroeg te werken."], ex: "'s morgens vroeg." }
      ]
    },

    /* ===================== DEEL 5 ===================== */
    {
      id: "d5-kamers", deel: 5, solo: true,
      title: "Dit is ons vakantiehuisje! 방과 집 안 물건",
      ko: "교재 1·2번 유형. 물건이 어느 방에 있는지, de/het, 복수형을 확인해요.",
      items: [
        { t: "mc", q: "Waar staat de ijskast?", opts: ["in de keuken", "in de slaapkamer", "in de badkamer", "op het terras"], a: 0, ex: "de ijskast = 냉장고 (벨기에)." },
        { t: "mc", q: "Waar is de lavabo?", opts: ["in de badkamer", "in de woonkamer", "in de hal", "op het terras"], a: 0, ex: "de lavabo = 세면대." },
        { t: "mc", q: "Waar staat het tweepersoonsbed?", opts: ["in de slaapkamer", "in de keuken", "in de eetkamer", "in de hal"], a: 0, ex: "slaapkamer." },
        { t: "mc", q: "Waar staan de sofa en de salontafel?", opts: ["in de woonkamer", "in de badkamer", "in de wc", "in de keuken"], a: 0, ex: "woonkamer." },
        { t: "mc", q: "Waar is de trap?", opts: ["in de hal", "in de badkamer", "in de ijskast", "in de wc"], a: 0, ex: "현관 홀에 계단이 있어요." },
        { t: "mc", q: "Waar staan de plastic stoelen buiten?", opts: ["op het terras", "in de slaapkamer", "in de badkamer", "in de hal"], a: 0, ex: "op het terras (het!)." },
        { t: "mc", q: "___ terras", opts: ["het", "de"], a: 0, ex: "het terras → de terrassen." },
        { t: "mc", q: "___ tapijt", opts: ["het", "de"], a: 0, ex: "het tapijt." },
        { t: "mc", q: "___ kussen", opts: ["het", "de"], a: 0, ex: "het kussen." },
        { t: "mc", q: "___ gordijn", opts: ["het", "de"], a: 0, ex: "het gordijn." },
        { t: "mc", q: "___ schilderij", opts: ["het", "de"], a: 0, ex: "het schilderij." },
        { t: "mc", q: "___ meubel", opts: ["het", "de"], a: 0, ex: "het meubel → de meubels." },
        { t: "mc", q: "___ spiegel", opts: ["de", "het"], a: 0, ex: "de spiegel." },
        { t: "mc", q: "___ ladekast", opts: ["de", "het"], a: 0, ex: "de ladekast." },
        { t: "mc", q: "___ nachtkastje", opts: ["het", "de"], a: 0, ex: "-je → het." },
        { t: "fill", q: "de vaas → de ___", a: ["vazen"], hint: "s → z", ex: "vazen." },
        { t: "fill", q: "de matras → de ___", a: ["matrassen"], hint: "s 두 번", ex: "matrassen." },
        { t: "fill", q: "het terras → de ___", a: ["terrassen"], hint: "s 두 번", ex: "terrassen." },
        { t: "fill", q: "de hal → de ___", a: ["hallen"], hint: "l 두 번", ex: "hallen." },
        { t: "fill", q: "de sofa → de ___", a: ["sofa's"], hint: "'s", ex: "sofa's." },
        { t: "fill", q: "het schilderij → de ___", a: ["schilderijen"], hint: "+en", ex: "schilderijen." },
        { t: "fill", q: "het bed → de ___", a: ["bedden"], hint: "d 두 번", ex: "bedden." }
      ]
    },
    {
      id: "d5-materiaal", deel: 5, solo: true,
      title: "Materialen en vormen: 재질과 모양",
      ko: "교재 3번 유형. 재질 형용사(-en, plastic)는 -e가 절대 안 붙고, 모양 형용사는 보통 규칙을 따라요.",
      items: [
        { t: "mc", q: "een ___ bed (나무로 된)", opts: ["houten", "houtene", "hout"], a: 0, ex: "houten (-e 없음)." },
        { t: "mc", q: "een ___ bed (철로 된)", opts: ["ijzeren", "ijzerene", "ijzer"], a: 0, ex: "ijzeren." },
        { t: "mc", q: "een ___ zetel (가죽으로 된)", opts: ["leren", "lerene", "leer"], a: 0, ex: "leren / lederen." },
        { t: "mc", q: "een ___ zetel (천으로 된)", opts: ["stoffen", "stoffene", "stof"], a: 0, ex: "stoffen." },
        { t: "mc", q: "een ___ salontafel (유리로 된)", opts: ["glazen", "glazene", "glas"], a: 0, ex: "glazen." },
        { t: "mc", q: "een ___ stoel (플라스틱)", opts: ["plastic", "plastice", "plastieke"], a: 0, ex: "plastic도 그대로." },
        { t: "mc", q: "een ___ terras (돌로 된)", opts: ["stenen", "stenene", "steen"], a: 0, ex: "stenen." },
        { t: "mc", q: "□ 정사각형 모양은?", opts: ["vierkant", "rechthoekig", "rond", "ovaal"], a: 0, ex: "vierkant." },
        { t: "mc", q: "▭ 직사각형 모양은?", opts: ["rechthoekig", "vierkant", "rond", "ovaal"], a: 0, ex: "rechthoekig." },
        { t: "mc", q: "○ 원 모양은?", opts: ["rond", "ovaal", "vierkant", "rechthoekig"], a: 0, ex: "rond." },
        { t: "mc", q: "⬭ 타원 모양은?", opts: ["ovaal", "rond", "vierkant", "rechthoekig"], a: 0, ex: "ovaal." },
        { t: "mc", q: "'모양'을 네덜란드어로?", opts: ["de vorm", "het materiaal", "de kleur"], a: 0, ex: "de vorm → de vormen." },
        { t: "fill", q: "een ___ tafel <span class='muted'>(rond)</span>", a: ["ronde"], hint: "de tafel", ex: "ronde." },
        { t: "fill", q: "een ___ tapijt <span class='muted'>(rond)</span>", a: ["rond"], hint: "een + het", ex: "rond (-e 없음)." },
        { t: "fill", q: "een ___ spiegel <span class='muted'>(ovaal)</span>", a: ["ovale"], hint: "aa → a", ex: "ovale." },
        { t: "fill", q: "De tafel is ___. <span class='muted'>(vierkant)</span>", a: ["vierkant"], hint: "zijn 뒤", ex: "그대로." },
        { t: "fill", q: "een ___ salontafel <span class='muted'>(vierkant)</span>", a: ["vierkante"], hint: "de salontafel", ex: "vierkante." },
        { t: "fill", q: "het ___ tapijt <span class='muted'>(rechthoekig)</span>", a: ["rechthoekige"], hint: "het + …", ex: "rechthoekige." },
        { t: "fill", q: "de ___ stoel <span class='muted'>(houten)</span>", a: ["houten"], hint: "재질", ex: "그대로." },
        { t: "order", q: "유리로 된 정사각형 테이블이 있어요.", a: ["Er staat een glazen vierkante salontafel."], ex: "glazen + vierkante." }
      ]
    },
    {
      id: "d5-woonkamer", deel: 5, solo: true,
      title: "Kies uit: 거실 묘사 빈칸 (교재 4번 유형)",
      ko: "<b>Kies uit:</b> groot – grote – glazen – houten – leren – stoffen – rechthoekig – rechthoekige – vierkant – vierkante – wit – witte – laag – lage – hoog – hoge. 형용사 모양(-e 있음/없음)을 골라 써요.",
      items: [
        { t: "fill", q: "Dit is de woonkamer. De woonkamer is ___ en licht. <span class='muted'>(큰)</span>", a: ["groot"], hint: "zijn 뒤", ex: "is 뒤 → groot (교재에서 grote → groot로 고치셨죠)." },
        { t: "fill", q: "Tegen de muur staat een ___ sofa. <span class='muted'>(천)</span>", a: ["stoffen"], hint: "재질", ex: "stoffen." },
        { t: "fill", q: "Naast de sofa staat een ___ zetel. <span class='muted'>(가죽)</span>", a: ["leren"], hint: "재질", ex: "leren." },
        { t: "fill", q: "Voor de sofa staat een ___ salontafel. <span class='muted'>(유리)</span>", a: ["glazen"], hint: "재질", ex: "glazen." },
        { t: "fill", q: "Onder de salontafel ligt een ___ tapijt. <span class='muted'>(직사각형)</span>", a: ["rechthoekig"], hint: "een + het tapijt", ex: "-e 없음." },
        { t: "fill", q: "Bij het raam staat een ___ tafel. <span class='muted'>(나무)</span>", a: ["houten"], hint: "재질", ex: "houten." },
        { t: "fill", q: "Het is een ___ tafel. <span class='muted'>(직사각형)</span>", a: ["rechthoekige"], hint: "de tafel", ex: "rechthoekige." },
        { t: "fill", q: "Rond de tafel staan vier ___ stoelen. <span class='muted'>(나무)</span>", a: ["houten"], hint: "재질", ex: "복수여도 그대로." },
        { t: "fill", q: "Boven de tafel hangt een ___ luchter. <span class='muted'>(하얀)</span>", a: ["witte"], hint: "de luchter", ex: "witte." },
        { t: "fill", q: "Er staan twee kasten: een ___ en een lage. <span class='muted'>(높은)</span>", a: ["hoge"], hint: "de kast", ex: "hoge." },
        { t: "fill", q: "Op de ___ kast staat een plant. <span class='muted'>(낮은)</span>", a: ["lage"], hint: "de kast", ex: "lage." },
        { t: "fill", q: "Aan de muur hangt een ___ spiegel. <span class='muted'>(정사각형)</span>", a: ["vierkante"], hint: "de spiegel", ex: "vierkante." },
        { t: "fill", q: "De spiegel is ___. <span class='muted'>(정사각형)</span>", a: ["vierkant"], hint: "zijn 뒤", ex: "그대로." },
        { t: "fill", q: "Het is een ___ appartement. <span class='muted'>(큰)</span>", a: ["groot"], hint: "een + het", ex: "-e 없음." }
      ]
    },
    {
      id: "d5-positie", deel: 5, solo: true,
      title: "Er staat / zit / hangt / ligt … 침실 묘사 (교재 5~7번 유형)",
      ko: "<b>Kies uit:</b> hangt – hangen – ligt – liggen – staat – staan – zit – zitten – boven – naast – onder – op – tegen – voor. 물건의 모양과 수에 맞는 동사, 위치에 맞는 전치사를 써요.",
      items: [
        { t: "fill", q: "Er ___ een groot bed in het midden van de kamer.", a: ["staat"], hint: "가구 하나", ex: "staat." },
        { t: "fill", q: "Er ___ drie kussens op het bed.", a: ["liggen"], hint: "복수, 놓여 있음", ex: "liggen." },
        { t: "fill", q: "Er ___ een kat op het bed.", a: ["zit"], hint: "동물", ex: "zit." },
        { t: "fill", q: "Er staan twee nachtkastjes ___ het bed. <span class='muted'>(옆)</span>", a: ["naast"], hint: "n…", ex: "naast." },
        { t: "fill", q: "Er ___ een lamp op elk nachtkastje.", a: ["staat"], hint: "하나", ex: "staat." },
        { t: "fill", q: "Er hangt een ronde spiegel ___ het bed. <span class='muted'>(위쪽)</span>", a: ["boven"], hint: "b…", ex: "boven." },
        { t: "fill", q: "Er ___ blauwe gordijnen voor het raam.", a: ["hangen"], hint: "복수, 걸려 있음", ex: "hangen (hagen ✘)." },
        { t: "fill", q: "De kleerkast staat ___ de muur. <span class='muted'>(기대어)</span>", a: ["tegen"], hint: "t…", ex: "tegen." },
        { t: "fill", q: "Er ligt een groen tapijt ___ het bed. <span class='muted'>(앞)</span>", a: ["voor"], hint: "v…", ex: "voor." },
        { t: "fill", q: "Er ___ een schilderij aan de muur.", a: ["hangt"], hint: "하나", ex: "hangt." },
        { t: "fill", q: "Mijn telefoon ___ op het nachtkastje.", a: ["ligt"], hint: "눕혀 있음", ex: "ligt." },
        { t: "fill", q: "Er staat een bureau ___ het raam. <span class='muted'>(아래)</span>", a: ["onder"], hint: "o…", ex: "onder." },
        { t: "fill", q: "Er ___ boeken in de boekenkast. <span class='muted'>(세워 꽂혀)</span>", a: ["staan"], hint: "복수, 세워짐", ex: "staan." },
        { t: "fill", q: "Er liggen kussens ___ het bed. <span class='muted'>(위에)</span>", a: ["op"], hint: "o…", ex: "op." },
        { t: "order", q: "창문 아래에 나무 더블 침대가 있어요.", a: ["Er staat een houten tweepersoonsbed onder het raam."], ex: "staat … onder het raam." },
        { t: "order", q: "침대 위쪽에 타원형 거울이 걸려 있어요.", a: ["Er hangt een ovale spiegel boven het bed."], ex: "hangt … boven." },
        { t: "order", q: "큰 나무 옷장이 벽에 붙어 있어요.", a: ["Er staat een grote houten kleerkast tegen de muur."], ex: "tegen de muur." }
      ]
    },
    {
      id: "d5-taro", deel: 5,
      title: "읽기: 타로의 방 (교재 9·10번 유형)",
      ko: "방 묘사를 읽고 juist/fout을 고르고, 같은 방을 Er … 문장으로 묘사해요.",
      text: "<p>Dit is de kamer van Taro. Er staat een ijzeren bed tegen de muur. Naast het bed staat een houten ladekast. Op het bed ligt een teddybeer. Aan de muur hangt een klok: het is 18 °C in de kamer. Voor het raam hangen effen witte gordijnen. Er staan niet veel meubels en er ligt geen tapijt.</p>",
      items: [
        { t: "jf", q: "In de kamer van Taro staan veel meubels.", a: false, ex: "Er staan niet veel meubels." },
        { t: "jf", q: "In de kamer van Taro ligt een dik tapijt.", a: false, ex: "er ligt geen tapijt." },
        { t: "jf", q: "In de kamer van Taro ligt veel speelgoed.", a: false, ex: "alleen een teddybeer." },
        { t: "jf", q: "In de kamer van Taro staat een stoffen zetel.", a: false, ex: "zetel이 없어요." },
        { t: "jf", q: "In de kamer van Taro is het 18 °C.", a: true, ex: "het is 18 °C." },
        { t: "jf", q: "Het bed is van ijzer.", a: true, ex: "een ijzeren bed." },
        { t: "jf", q: "De ladekast is van glas.", a: false, ex: "een houten ladekast." },
        { t: "order", q: "벽에 붙여 철제 침대가 있어요.", a: ["Er staat een ijzeren bed tegen de muur."], ex: "ijzeren 그대로." },
        { t: "order", q: "침대 옆에 나무 서랍장이 있어요.", a: ["Er staat een houten ladekast naast het bed."], ex: "houten." },
        { t: "order", q: "침대 위에 곰인형이 있어요.", a: ["Er ligt een teddybeer op het bed.", "Er zit een teddybeer op het bed."], ex: "ligt / zit." },
        { t: "order", q: "벽에 시계가 걸려 있어요.", a: ["Er hangt een klok aan de muur."], ex: "klok (klock ✘)." },
        { t: "order", q: "창문 앞에 무늬 없는 하얀 커튼이 걸려 있어요.", a: ["Er hangen effen witte gordijnen voor het raam."], ex: "effen witte." }
      ]
    },
    {
      id: "d5-folder", deel: 5,
      title: "안내문 읽기: 집먼지진드기 알레르기 (교재 11번 유형)",
      ko: "안내문(folder)을 읽고 moeten(해야 함)과 mogen(해도 됨)을 구별해요. 명령문 모양도 확인해요.",
      text: "<p><b>Allergie voor huisstofmijt? Zo help je je kind in de slaapkamer:</b></p><ul><li>Leg geen tapijten.</li><li>Was de lakens regelmatig op 60 °C.</li><li>Was de knuffels één keer per maand op 60 °C.</li><li>Leg niet veel speelgoed in de kamer.</li><li>Zet elke dag het raam tien minuten open.</li><li>Zet de verwarming niet hoger dan 18 °C.</li></ul><p><b>Neus spoelen:</b> spoel voor het slapengaan de neus van je kind met een zoutoplossing. Gebruik een neusspray voor kleine kinderen: 1 of 2 keer in elk neusgat. Je mag de spray ook overdag gebruiken, maar maximaal 4 keer per dag.</p><p>Heeft je kind ernstige klachten? Maak een afspraak bij de dokter.</p>",
      items: [
        { t: "mc", q: "Wat voor tekst is het?", opts: ["een folder", "een artikel", "een e-mail", "een uitnodiging"], a: 0, ex: "de folder = 안내 전단지." },
        { t: "mc", q: "Waarover gaat de tekst?", opts: ["adviezen tegen huisstofmijt-allergie", "een nieuw appartement", "een uitnodiging voor een feest"], a: 0, ex: "adviezen tegen …" },
        { t: "jf", q: "Ze moeten de verwarming hoger zetten.", a: false, ex: "niet hoger dan 18 °C." },
        { t: "jf", q: "Ze moeten de verwarming lager zetten.", a: true, ex: "18도보다 높으면 안 되니까 낮춰야 해요." },
        { t: "jf", q: "Ze moeten de verwarming uitzetten.", a: false, ex: "끄라는 말은 없어요." },
        { t: "jf", q: "Ze moeten de spray 4 keer per dag gebruiken.", a: false, ex: "maximaal 4 keer = 최대 4번까지 해도 됨 (꼭 4번은 아님)." },
        { t: "jf", q: "Ze mogen de spray 4 keer per dag gebruiken.", a: true, ex: "mogen = 해도 돼요." },
        { t: "jf", q: "Ze mogen de spray alleen 's avonds gebruiken.", a: false, ex: "ook overdag." },
        { t: "jf", q: "Als het kind echt ziek is, moeten ze naar de dokter gaan.", a: true, ex: "bij ernstige klachten → dokter." },
        { t: "jf", q: "Een dik tapijt in de slaapkamer is goed.", a: false, ex: "Leg geen tapijten." },
        { t: "fill", q: "___ geen tapijten. <span class='muted'>(leggen)</span>", a: ["Leg"], hint: "명령문 = 어간", ex: "Leg." },
        { t: "fill", q: "___ de lakens regelmatig op 60 °C. <span class='muted'>(wassen)</span>", a: ["Was"], hint: "어간", ex: "Was." },
        { t: "fill", q: "___ elke dag het raam tien minuten open. <span class='muted'>(openzetten)</span>", a: ["Zet"], hint: "어간", ex: "Zet … open." },
        { t: "fill", q: "___ de neus met een zoutoplossing. <span class='muted'>(spoelen)</span>", a: ["Spoel"], hint: "어간", ex: "Spoel." }
      ]
    },
    {
      id: "d5-babykamer", deel: 5,
      title: "읽기: 내가 좋아하는 방 — 유미의 아기 방 (교재 12번 유형)",
      ko: "SNS 글을 읽고 juist/fout을 골라요. 위치 전치사(tegen, naast, voor, op, boven)를 잘 보세요.",
      text: "<p><b>Mijn favoriete kamer</b> — Yumi</p><p>Mijn favoriete kamer is de babykamer. Ze is niet groot, maar wel heel gezellig! Het babybedje staat tegen de muur, naast het raam. Naast het bedje staat een hoge, witte ladekast en op de ladekast staat een grijze lamp. Voor het bedje staat een effen, grijze zetel: die is gemakkelijk om de baby eten te geven. Boven het bedje hangen een paar leuke schilderijtjes. Alles is wit en grijs. Als ik in de babykamer zit, kom ik helemaal tot rust.</p>",
      items: [
        { t: "jf", q: "Het babybed staat onder het raam.", a: false, ex: "tegen de muur, naast het raam." },
        { t: "jf", q: "De grijze zetel staat tegen de muur.", a: false, ex: "voor het bedje." },
        { t: "jf", q: "De ladekast staat naast het bed.", a: true, ex: "naast het bedje." },
        { t: "jf", q: "Er hangt een grijze lamp boven de ladekast.", a: false, ex: "op de ladekast staat een grijze lamp." },
        { t: "jf", q: "De babykamer is groot.", a: false, ex: "niet groot, maar gezellig." },
        { t: "jf", q: "Er hangen schilderijtjes boven het bed.", a: true, ex: "boven het bedje." },
        { t: "mc", q: "'gezellig'은 무슨 뜻?", opts: ["아늑한", "위험한", "비싼"], a: 0, ex: "gezellig = 아늑한, 분위기 좋은." },
        { t: "fill", q: "Als ik in de babykamer zit, ___ ik helemaal tot rust. <span class='muted'>(komen)</span>", a: ["kom"], hint: "도치, ik형", ex: "kom ik." },
        { t: "fill", q: "De zetel is gemakkelijk om de baby eten te ___. <span class='muted'>(geven)</span>", a: ["geven"], hint: "te + 동사원형", ex: "om … te geven." },
        { t: "order", q: "제가 가장 좋아하는 방은 아기 방이에요.", a: ["Mijn favoriete kamer is de babykamer."], ex: "mijn favoriete." },
        { t: "order", q: "침대 위쪽에 예쁜 작은 그림이 몇 점 걸려 있어요.", a: ["Er hangen een paar leuke schilderijtjes boven het bed."], ex: "een paar + 복수 → hangen." }
      ]
    },
    {
      id: "d5-kringwinkel", deel: 5, solo: true,
      title: "중고 가게(kringwinkel) · 빌리다 · 버리다",
      ko: "교재 단어 유형(lenen, uitlenen, weggeven, weggooien / vuil, gescheurd, kapot, onvolledig).",
      items: [
        { t: "jf", q: "Je kan vuile kleren naar de kringwinkel brengen.", a: false, ex: "Je kan geen vuile kleren … brengen." },
        { t: "jf", q: "Je kan een onvolledige puzzel naar de kringwinkel brengen.", a: false, ex: "조각이 빠진 퍼즐은 안 돼요." },
        { t: "jf", q: "Je kan gescheurde kleren naar de kringwinkel brengen.", a: false, ex: "찢어진 옷은 안 돼요." },
        { t: "jf", q: "In de kringwinkel kan je spullen weggeven.", a: true, ex: "weggeven = 기부하다." },
        { t: "fill", q: "Ik heb geen ladder. Kan ik jouw ladder ___? <span class='muted'>(빌리다)</span>", a: ["lenen"], hint: "l…", ex: "lenen = 빌리다." },
        { t: "fill", q: "Ja, ik kan je mijn ladder ___. <span class='muted'>(빌려주다)</span>", a: ["uitlenen"], hint: "uit…", ex: "uitlenen = 빌려주다." },
        { t: "fill", q: "Een kapotte jas moet je ___. <span class='muted'>(버리다)</span>", a: ["weggooien"], hint: "weg…", ex: "weggooien." },
        { t: "fill", q: "In de kringwinkel kan je spullen ___. <span class='muted'>(기부하다)</span>", a: ["weggeven"], hint: "weg…", ex: "weggeven." },
        { t: "fill", q: "Je kan geen ___ fiets naar de kringwinkel brengen. <span class='muted'>(kapot)</span>", a: ["kapotte"], hint: "t 두 번", ex: "kapotte." },
        { t: "fill", q: "Je kan geen ___ kleren brengen. <span class='muted'>(vuil)</span>", a: ["vuile"], hint: "복수 → -e", ex: "vuile." },
        { t: "fill", q: "Je kan geen ___ puzzel brengen. <span class='muted'>(onvolledig)</span>", a: ["onvolledige"], hint: "de puzzel", ex: "onvolledige." },
        { t: "fill", q: "Je kan geen ___ kleren brengen. <span class='muted'>(gescheurd)</span>", a: ["gescheurde"], hint: "복수 → -e", ex: "gescheurde." },
        { t: "fill", q: "Ik heb een ___ appartement gevonden. Het oude was niet zo modern. <span class='muted'>(nieuw)</span>", a: ["nieuw"], hint: "een + het", ex: "-e 없음." },
        { t: "fill", q: "Er staat een ___ lamp naast de zetel. <span class='muted'>(staand)</span>", a: ["staande"], hint: "de lamp", ex: "staande." }
      ]
    },
    {
      id: "d5-perfectum", deel: 5, solo: true,
      title: "Wie is in welke kamer geweest? 방에서 한 일 (Perfectumtraining)",
      ko: "교재 Perfectumtraining 유형. 방마다 한 일을 현재완료로 말해요.",
      items: [
        { t: "fill", q: "In de badkamer: Ik heb een douche ___. <span class='muted'>(nemen)</span>", a: ["genomen"], hint: "불규칙", ex: "genomen." },
        { t: "fill", q: "In de badkamer: Ik heb mijn tanden ___. <span class='muted'>(poetsen)</span>", a: ["gepoetst"], hint: "s → t", ex: "gepoetst." },
        { t: "fill", q: "In de slaapkamer: Ik heb tot 9 uur ___. <span class='muted'>(slapen)</span>", a: ["geslapen"], hint: "p 하나", ex: "geslapen (geslappen ✘)." },
        { t: "fill", q: "In de slaapkamer: Ik heb op mijn telefoon ___. <span class='muted'>(kijken)</span>", a: ["gekeken"], hint: "ij → e", ex: "gekeken." },
        { t: "fill", q: "In de woonkamer: Ik heb op de sofa ___. <span class='muted'>(zitten)</span>", a: ["gezeten"], hint: "gez…", ex: "gezeten (gezetten ✘)." },
        { t: "fill", q: "Ik heb de lamp naast de zetel ___. <span class='muted'>(zetten)</span>", a: ["gezet"], hint: "t 하나", ex: "gezet." },
        { t: "fill", q: "Ik heb het tapijt in de woonkamer ___. <span class='muted'>(leggen)</span>", a: ["gelegd"], hint: "-d", ex: "gelegd." },
        { t: "fill", q: "Dunia heeft het schilderij aan de muur ___. <span class='muted'>(hangen)</span>", a: ["gehangen"], hint: "불규칙", ex: "gehangen." },
        { t: "fill", q: "Ik heb de verwarming ___. <span class='muted'>(aanzetten)</span>", a: ["aangezet"], hint: "분리동사", ex: "aangezet." },
        { t: "fill", q: "Ik heb in de keuken ___. <span class='muted'>(koken)</span>", a: ["gekookt"], hint: "k → t", ex: "gekookt." },
        { t: "mc", q: "Alex ___ gisteren van de trap gevallen.", opts: ["is", "heeft"], a: 0, ex: "vallen → zijn." },
        { t: "mc", q: "Ik ___ om 7 uur opgestaan.", opts: ["ben", "heb"], a: 0, ex: "opstaan → zijn." },
        { t: "mc", q: "Ik ___ van Antwerpen naar Leuven gereden.", opts: ["ben", "heb"], a: 0, ex: "목적지 → zijn." },
        { t: "mc", q: "Ik ___ met de auto gereden.", opts: ["heb", "ben"], a: 0, ex: "방식만 → hebben." },
        { t: "mc", q: "De reis ___ drie weken geduurd.", opts: ["heeft", "is"], a: 0, ex: "duren → hebben." },
        { t: "order", q: "누가 어느 방에 있었어요?", a: ["Wie is in welke kamer geweest?"], ex: "zijn → geweest." },
        { t: "order", q: "그들은 거기서 뭘 했어요?", a: ["Wat hebben ze daar gedaan?"], ex: "doen → gedaan." }
      ]
    },
    {
      id: "d5-imperatief", deel: 5, solo: true,
      title: "zetten · leggen · hangen · 명령문 · moeten / mogen",
      ko: "교재 문법 Imperatief, Modaal verbum moeten 유형. '놓다'와 '있다'를 구별하고, moeten 문장을 명령문으로 바꿔요.",
      items: [
        { t: "fill", q: "Je moet de lamp in de woonkamer zetten. → ___ de lamp in de woonkamer!", a: ["Zet"], hint: "어간", ex: "Zet." },
        { t: "fill", q: "Je moet het tapijt in de slaapkamer leggen. → ___ het tapijt in de slaapkamer!", a: ["Leg"], hint: "어간", ex: "Leg." },
        { t: "fill", q: "Je moet het gordijn in de badkamer hangen. → ___ het gordijn in de badkamer!", a: ["Hang"], hint: "어간", ex: "Hang." },
        { t: "fill", q: "Je moet de spray gebruiken. → ___ de spray!", a: ["Gebruik"], hint: "어간", ex: "Gebruik." },
        { t: "fill", q: "Je moet de verwarming aanzetten. → Zet de verwarming ___!", a: ["aan"], hint: "분리 앞부분", ex: "Zet … aan!" },
        { t: "fill", q: "Zet de plant naast de zetel! → Je moet de plant naast de zetel ___.", a: ["zetten"], hint: "동사원형", ex: "moet … zetten." },
        { t: "mc", q: "Wat ___ ik met de plant doen?", opts: ["moet", "moeten", "moett"], a: 0, ex: "ik moet." },
        { t: "mc", q: "___ ik hier zitten? (허락)", opts: ["Mag", "Moet", "Mogen"], a: 0, ex: "허락 → mogen, ik mag." },
        { t: "mc", q: "Ik ___ de vaas op de tafel.", opts: ["zet", "sta", "lig"], a: 0, ex: "놓는 동작 → zetten." },
        { t: "mc", q: "De vaas ___ op de tafel.", opts: ["staat", "zet", "legt"], a: 0, ex: "있는 상태 → staan." },
        { t: "mc", q: "Ik ___ het boek op het bed.", opts: ["leg", "lig", "zit"], a: 0, ex: "눕혀 놓는 동작 → leggen." },
        { t: "mc", q: "Het boek ___ op het bed.", opts: ["ligt", "legt", "zet"], a: 0, ex: "상태 → liggen." },
        { t: "mc", q: "Ik ___ de klok aan de muur. (걸다)", opts: ["hang", "zet", "leg"], a: 0, ex: "걸다 = hangen." },
        { t: "mc", q: "'s Avonds ___ ik de verwarming lager.", opts: ["zet", "zetten", "zit"], a: 0, ex: "도치: 's Avonds(1) + zet(2) + ik." },
        { t: "order", q: "조명을 어디에 둬야 해요?", a: ["Waar moet ik de lamp zetten?"], ex: "moet … zetten." },
        { t: "order", q: "화분을 소파 옆에 두세요!", a: ["Zet de plant naast de zetel!"], ex: "명령문." }
      ]
    }
  ]
};
