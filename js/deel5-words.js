/* =========================================================
   주제별 단어 추가: 방 꾸미기 · 위치 · 재질 (교재 Deel 5 "Waar moet ik de lamp zetten?")
   출처: 교재 p.126–144 + 수업 노트 (2026-12-07)
   형식은 deel4-words.js와 같음:  cat | pos | 네덜란드어 | 추가 정보 | 한국어 | 예문 | 예문 뜻 | 메모
   이미 있는 단어(같은 네덜란드어)는 건너뛰고, 새 주제는 window.DEEL4.cats 뒤에 붙인다.
   ========================================================= */
(function () {
  var D = window.DEEL4;
  if (!D) return;

  var CATS = [
    ["kamers", "방 · 집 안 물건", "bed"],
    ["positie", "위치 동사 · 위치 전치사", "kat"],
    ["materiaal", "재질 · 모양 · 무늬 · 색", "tafel"],
    ["kringwinkel", "물건 상태 · 중고 가게", "boek"],
    ["gezondheid", "알레르기 안내문 · 건강", "brief"],
    ["dagelijks", "하루 일과 · 짧은 표현", "klok"],
    ["verhuizen", "이사 · 지시 · 전화 예약", "huis"]
  ];

  var RAW = [
    // ---------------- 방 · 집 안 물건 ----------------
    "kamers|n|de kamer|kamers|방|Wie is in welke kamer geweest?|누가 어느 방에 있었어요?|",
    "kamers|n|de babykamer|babykamers|아기 방|Mijn favoriete kamer is de babykamer.|제가 제일 좋아하는 방은 아기 방이에요.|",
    "kamers|n|de hal|hallen|현관 홀, 복도|De trap is in de hal.|계단은 현관 홀에 있어요.|",
    "kamers|n|de wc|wc's|화장실|Er is een wc naast de badkamer.|욕실 옆에 화장실이 있어요.|",
    "kamers|n|het vakantiehuisje|vakantiehuisjes|작은 별장, 휴가용 집|Dit is ons vakantiehuisje!|여기가 우리 휴가용 집이에요!|-je로 끝나면 het",
    "kamers|n|de muur|muren|벽|Er hangt een klok aan de muur.|벽에 시계가 걸려 있어요.|",
    "kamers|n|het raam|ramen|창문|Het babybedje staat naast het raam.|아기 침대는 창문 옆에 있어요.|",
    "kamers|n|de trap|trappen|계단|Alex is van de trap gevallen.|알렉스가 계단에서 떨어졌어요.|",
    "kamers|n|de bank|banken|벤치, 긴 의자|Er staat een houten bank op het terras.|테라스에 나무 벤치가 있어요.|은행도 de bank예요.",
    "kamers|n|het babybed|babybedden|아기 침대|Het babybed staat tegen de muur.|아기 침대는 벽에 붙어 있어요.|",
    "kamers|n|het babybedje|babybedjes|(작은) 아기 침대|Het babybedje staat naast het raam.|아기 침대는 창문 옆에 있어요.|bed + -je → het",
    "kamers|n|het tweepersoonsbed|tweepersoonsbedden|2인용 침대, 더블 침대|Er staat een houten tweepersoonsbed onder het raam.|창문 아래에 나무 더블 침대가 있어요.|een + persoon = 1인용, twee + persoon = 2인용",
    "kamers|n|de boekenkast|boekenkasten|책장|De boekenkast staat in de woonkamer.|책장은 거실에 있어요.|boek + kast",
    "kamers|n|de matras|matrassen|매트리스|We hebben een nieuwe matras gekocht.|새 매트리스를 샀어요.|",
    "kamers|n|de vaas|vazen|꽃병|Er staat een vaas op de tafel.|탁자 위에 꽃병이 있어요.|s → z: vazen",
    "kamers|n|de handdoek|handdoeken|수건|De handdoeken liggen in de kast.|수건은 장 안에 있어요.|",
    "kamers|n|de lavabo|lavabo's|세면대|Boven de lavabo hangt een spiegel.|세면대 위에 거울이 걸려 있어요.|벨기에 말. 네덜란드에서는 de wastafel",
    "kamers|n|de ijskast|ijskasten|냉장고|De ijskast staat in de keuken.|냉장고는 부엌에 있어요.|벨기에 말. 네덜란드에서는 de koelkast",
    "kamers|n|de kinderstoel|kinderstoelen|아이용 의자, 유아 의자|Er staan vier stoelen en één kinderstoel.|의자 네 개와 아기 의자 하나가 있어요.|",
    "kamers|n|het bureau|bureaus|책상 / 사무실|Mijn laptop ligt op het bureau.|노트북은 책상 위에 있어요.|문맥에 따라 '사무실'도 돼요.",
    "kamers|n|de klok|klokken|시계 (벽시계·탁상시계)|De klok hangt aan de muur.|시계가 벽에 걸려 있어요.|손목시계는 het horloge",
    "kamers|n|het horloge|horloges|손목시계|Mijn horloge ligt op het nachtkastje.|제 손목시계는 협탁 위에 있어요.|",
    "kamers|n|de teddybeer|teddyberen|곰인형|Er zit een teddybeer op het bed.|침대 위에 곰인형이 앉아 있어요.|",
    "kamers|n|de knuffel|knuffels|봉제인형 / 포옹|Was knuffels elke maand op 60 graden.|봉제인형은 매달 60도에서 빠세요.|",
    "kamers|n|het kussen|kussens|쿠션, 베개|Er ligt een blauw kussen op de sofa.|소파 위에 파란 쿠션이 하나 있어요.|het kussen = 쿠션. (kussen = 뽀뽀하다는 동사)",
    "kamers|n|het laken|lakens|침대 시트|Was de lakens regelmatig op 60 graden.|시트는 정기적으로 60도에서 빠세요.|",
    "kamers|n|de mand|manden|바구니|Er zitten mandarijnen in de mand.|바구니 안에 귤이 들어 있어요.|",
    "kamers|n|het mandje|mandjes|작은 바구니|Het speelgoed zit in een mandje.|장난감은 작은 바구니에 들어 있어요.|-je → het",
    "kamers|n|de mandarijn|mandarijnen|귤|Er liggen een paar mandarijnen op de tafel.|탁자 위에 귤이 몇 개 있어요.|",
    "kamers|n|het schilderijtje|schilderijtjes|작은 그림|Er hangen een paar leuke schilderijtjes boven het bed.|침대 위에 예쁜 작은 그림이 몇 점 걸려 있어요.|het schilderij + -tje",
    "kamers|n|de foto|foto's|사진|Er hangen foto's boven de kast.|장 위에 사진들이 걸려 있어요.|",
    "kamers|n|de muis|muizen|쥐 / (컴퓨터) 마우스|De kat zit tussen de twee muizen.|고양이가 쥐 두 마리 사이에 앉아 있어요.|s → z: muizen",
    "kamers|n|het aquarium|aquariums;aquaria|어항|De vis zit in het aquarium.|물고기가 어항 안에 있어요.|",
    "kamers|n|de vis|vissen|물고기, 생선|De vis zit in het aquarium.|물고기가 어항 안에 있어요.|",
    "kamers|n|de doos|dozen|상자|De kat zit tussen de dozen.|고양이가 상자들 사이에 있어요.|s → z: dozen",

    // ---------------- 위치 동사 · 위치 전치사 ----------------
    "positie|v|staan|ik sta; hij staat; heeft gestaan|서 있다, (세워져) 있다|Er staat een lamp naast de zetel.|소파 옆에 조명이 있어요.|다리가 있거나 세워 둔 것: 가구, 조명, 병, 세운 책",
    "positie|v|liggen|ik lig; hij ligt; heeft gelegen|누워 있다, (놓여) 있다|Er ligt een tapijt voor de zetel.|소파 앞에 카펫이 깔려 있어요.|눕혀 놓은 것, 납작한 것: 카펫, 쿠션, 눕힌 책, 휴대폰",
    "positie|v|hangen|ik hang; hij hangt; heeft gehangen|걸려 있다 / 걸다|Er hangt een schilderij aan de muur.|벽에 그림이 걸려 있어요.|'걸려 있다'와 '걸다' 둘 다 hangen이에요.",
    "positie|v|zitten|ik zit; hij zit; heeft gezeten|앉아 있다 / (안에) 들어 있다|Er zitten mandarijnen in de mand.|바구니 안에 귤이 들어 있어요.|사람·동물이 앉아 있을 때, 그리고 '무언가 안에 들어 있을 때'",
    "positie|v|zetten|ik zet; hij zet; heeft gezet|(세워) 놓다, 두다|Waar moet ik de lamp zetten?|조명을 어디에 둬야 해요?|zetten 하면 → staan 상태가 돼요.",
    "positie|v|leggen|ik leg; hij legt; heeft gelegd|(눕혀) 놓다, 깔다|Leg het tapijt in de slaapkamer!|카펫을 침실에 까세요!|leggen 하면 → liggen 상태가 돼요.",
    "positie|prep|op|op de tafel|(닿아서) ~ 위에|Er ligt een boek op de tafel.|탁자 위에 책이 있어요.|표면에 닿아 있을 때",
    "positie|prep|onder|onder de tafel|~ 아래에|Er ligt een hond onder de zetel.|소파 아래에 개가 누워 있어요.|",
    "positie|prep|in|in de kast|~ 안에|De handdoeken liggen in de kast.|수건은 장 안에 있어요.|",
    "positie|prep|voor|voor het bed|~ 앞에|Er ligt een tapijt voor het bed.|침대 앞에 카펫이 있어요.|",
    "positie|prep|achter|achter de deur|~ 뒤에|De stofzuiger staat achter de deur.|청소기는 문 뒤에 있어요.|",
    "positie|prep|tussen|tussen de zetel en de kast|~ 사이에|Er staan planten tussen de zetel en de kast.|소파와 장 사이에 화분들이 있어요.|tussen A en B",
    "positie|prep|tegen|tegen de muur|~에 기대어, 붙여서|Er staat een kast tegen de muur.|벽에 붙여서 장이 있어요.|가구가 벽에 닿아 서 있을 때",
    "positie|prep|aan|aan de muur|~에 (걸려), 붙어|Er hangt een schilderij aan de muur.|벽에 그림이 걸려 있어요.|벽에 걸린 것: aan de muur",
    "positie|prep|tegenover|tegenover de zetel|~ 맞은편에|De tv staat tegenover de zetel.|TV는 소파 맞은편에 있어요.|",
    "positie|prep|links van|links van de kast|~의 왼쪽에|De lamp staat links van de kast.|조명은 장 왼쪽에 있어요.|",
    "positie|prep|rechts van|rechts van het bed|~의 오른쪽에|Het nachtkastje staat rechts van het bed.|협탁은 침대 오른쪽에 있어요.|",
    "positie|prep|in het midden|in het midden van de kamer|가운데에|In het midden staat een houten tafel.|가운데에 나무 탁자가 있어요.|",
    "positie|prep|boven|boven de kast|(떨어져서) ~ 위쪽에|Boven de kast hangt een spiegel.|장 위쪽에 거울이 걸려 있어요.|닿지 않고 위쪽: op와 다름",

    // ---------------- 재질 · 모양 · 무늬 · 색 ----------------
    "materiaal|n|het materiaal|materialen|재질, 재료|Welk materiaal is het? Hout of glas?|무슨 재질이에요? 나무예요, 유리예요?|",
    "materiaal|n|de vorm|vormen|모양|Welke vorm heeft de tafel?|탁자는 무슨 모양이에요?|",
    "materiaal|adj|houten||나무로 된|Ik heb een houten bed gekocht.|나무 침대를 샀어요.|재질 형용사(-en)는 절대 -e가 안 붙어요: de houten stoel",
    "materiaal|adj|glazen||유리로 된|Voor de sofa staat een glazen salontafel.|소파 앞에 유리 테이블이 있어요.|-e 없음: de glazen salontafel",
    "materiaal|adj|ijzeren||철로 된|Er staat een ijzeren bed in de kamer.|방에 철제 침대가 있어요.|-e 없음: het ijzeren bed",
    "materiaal|adj|leren / lederen||가죽으로 된|Er staat ook een leren zetel.|가죽 소파도 있어요.|-e 없음: de leren zetel",
    "materiaal|adj|stoffen||천으로 된|Er staat een stoffen sofa.|천 소파가 있어요.|-e 없음: de stoffen zetel",
    "materiaal|adj|stenen||돌로 된|Er is een stenen terras.|돌로 된 테라스가 있어요.|-e 없음",
    "materiaal|adj|plastic||플라스틱으로 된|Er staan plastic stoelen op het terras.|테라스에 플라스틱 의자들이 있어요.|plastic도 -e 없음: de plastic stoel",
    "materiaal|adj|rond||둥근|De tafel is rond.|탁자가 둥글어요.|een ronde tafel / een rond tapijt",
    "materiaal|adj|ovaal||타원형의|Er hangt een ovale spiegel boven het bed.|침대 위쪽에 타원형 거울이 걸려 있어요.|ovaal → ovale (aa → a)",
    "materiaal|adj|rechthoekig||직사각형의|Naast het bed ligt een wit, rechthoekig tapijt.|침대 옆에 하얀 직사각형 카펫이 있어요.|",
    "materiaal|adj|vierkant||정사각형의|Er hangt een kleine, vierkante spiegel boven de kast.|장 위쪽에 작은 정사각형 거울이 걸려 있어요.|",
    "materiaal|adj|effen||무늬 없는, 단색의|Er hangen effen donkerblauwe gordijnen.|무늬 없는 짙은 파란색 커튼이 걸려 있어요.|-en으로 끝나서 -e 없음: het effen tapijt",
    "materiaal|adj|gebloemd||꽃무늬의|In de sofa ligt een gebloemd kussen.|소파에 꽃무늬 쿠션이 있어요.|gebloemde gordijnen (복수 → -e)",
    "materiaal|adj|gestreept||줄무늬의|Het tapijt is gestreept.|카펫이 줄무늬예요.|",
    "materiaal|adj|geruit||체크무늬의|Hij draagt een geruit hemd.|그는 체크무늬 셔츠를 입고 있어요.|",
    "materiaal|adj|wit|witter; witst|하얀|Er staat een hoge, witte ladekast naast het bed.|침대 옆에 키 큰 하얀 서랍장이 있어요.|wit → witte (t 두 번)",
    "materiaal|adj|zwart||검은|De stoelen zijn zwart.|의자들이 검은색이에요.|",
    "materiaal|adj|grijs||회색의|Voor het bed staat een effen, grijze zetel.|침대 앞에 무늬 없는 회색 안락의자가 있어요.|grijs → grijze (s → z)",
    "materiaal|adj|blauw||파란|Er ligt een blauw kussen op de sofa.|소파 위에 파란 쿠션이 하나 있어요.|een + het kussen → blauw (-e 없음)",
    "materiaal|adj|donkerblauw||짙은 파란색의|Er hangen donkerblauwe gordijnen.|짙은 파란색 커튼이 걸려 있어요.|",
    "materiaal|adj|groen||초록색의|Er ligt een rechthoekig, effen groen tapijt voor het bed.|침대 앞에 무늬 없는 초록색 직사각형 카펫이 있어요.|",
    "materiaal|adj|rood||빨간|Er staan rode zetels.|빨간 소파들이 있어요.|rood → rode (oo → o)",
    "materiaal|adj|roze||분홍색의|Ik wil een roze zetel.|분홍색 소파를 원해요.|-e로 끝나서 더 안 붙어요: de roze zetel",
    "materiaal|adj|oranje||주황색의|Er ligt een oranje tapijt.|주황색 카펫이 있어요.|-e로 끝나서 더 안 붙어요: het oranje tapijt",
    "materiaal|adj|hoog|hoger; hoogst|높은, 키가 큰|Er staan twee kasten: een hoge en een lage.|장이 두 개 있어요: 높은 것 하나, 낮은 것 하나.|hoog → hoge",
    "materiaal|adj|laag|lager; laagst|낮은|Er staat een lage kast in de woonkamer.|거실에 낮은 장이 있어요.|laag → lage",
    "materiaal|adj|dik|dikker; dikst|두꺼운|Er ligt een dik tapijt in de woonkamer.|거실에 두꺼운 카펫이 있어요.|dik → dikke (k 두 번)",
    "materiaal|adj|staand||서 있는, 세우는|Er staat een staande lamp naast de zetel.|소파 옆에 스탠드 조명이 있어요.|",

    // ---------------- 물건 상태 · 중고 가게 ----------------
    "kringwinkel|n|de kringwinkel|kringwinkels|중고 가게, 재활용 가게|In de kringwinkel kan je spullen weggeven.|중고 가게에 물건을 기부할 수 있어요.|벨기에 곳곳에 있는 중고 물품 가게",
    "kringwinkel|n|de kleren|=|옷|Je kan geen vuile kleren naar de kringwinkel brengen.|더러운 옷은 중고 가게에 가져갈 수 없어요.|항상 복수",
    "kringwinkel|n|de puzzel|puzzels|퍼즐|Je kan geen onvolledige puzzel naar de kringwinkel brengen.|조각이 빠진 퍼즐은 가져갈 수 없어요.|",
    "kringwinkel|n|de ladder|ladders|사다리|Je kan een ladder lenen.|사다리를 빌릴 수 있어요.|",
    "kringwinkel|adj|vuil||더러운|Je kan geen vuile kleren naar de kringwinkel brengen.|더러운 옷은 가져갈 수 없어요.|",
    "kringwinkel|adj|gescheurd||찢어진|Je kan geen gescheurde kleren naar de kringwinkel brengen.|찢어진 옷은 가져갈 수 없어요.|",
    "kringwinkel|adj|kapot||고장 난, 망가진|Een kapotte jas moet je weggooien.|망가진 외투는 버려야 해요.|kapot → kapotte (t 두 번)",
    "kringwinkel|adj|onvolledig||빠진 게 있는, 불완전한|Je kan geen onvolledige puzzel naar de kringwinkel brengen.|조각이 빠진 퍼즐은 가져갈 수 없어요.|",
    "kringwinkel|adj|gezellig||아늑한, 분위기 좋은|Het is een kleine, maar heel gezellige kamer!|작지만 아주 아늑한 방이에요!|벨기에·네덜란드 사람들이 정말 좋아하는 말",
    "kringwinkel|adj|bijzonder||특별한|Is er iets bijzonders gebeurd? Nee, niets bijzonders.|특별한 일 있었어요? 아니요, 별일 없어요.|iets/niets 뒤에서는 bijzonders (-s)",
    "kringwinkel|v|lenen|ik leen; hij leent; heeft geleend|빌리다|Je kan een ladder lenen.|사다리를 빌릴 수 있어요.|",
    "kringwinkel|sv|uitlenen|ik leen uit; hij leent uit; heeft uitgeleend|빌려주다|Je kan je ladder uitlenen.|사다리를 빌려줄 수 있어요.|lenen = 빌리다, uitlenen = 빌려주다",
    "kringwinkel|sv|weggeven|ik geef weg; hij geeft weg; heeft weggegeven|남에게 주다, 기부하다|In de kringwinkel kan je spullen weggeven.|중고 가게에 물건을 기부할 수 있어요.|",
    "kringwinkel|sv|weggooien|ik gooi weg; hij gooit weg; heeft weggegooid|버리다|Een kapotte jas moet je weggooien.|망가진 외투는 버려야 해요.|",

    // ---------------- 알레르기 안내문 · 건강 ----------------
    "gezondheid|n|de allergie|allergieën|알레르기|Taro heeft een allergie voor huisstofmijt.|타로는 집먼지진드기 알레르기가 있어요.|een allergie voor / tegen …",
    "gezondheid|n|de huisstofmijt|huisstofmijten|집먼지진드기|Heeft je kind een allergie tegen huisstofmijt?|아이가 집먼지진드기 알레르기가 있나요?|huis + stof(먼지) + mijt(진드기)",
    "gezondheid|n|de folder|folders|안내 전단지, 팸플릿|De dokter heeft een folder meegegeven.|의사가 안내문을 줬어요.|",
    "gezondheid|n|de map|mappen|(컴퓨터) 폴더, 서류철|Ik zet het bestand in een map.|파일을 폴더에 넣어요.|안내 전단지는 de folder",
    "gezondheid|n|de uitnodiging|uitnodigingen|초대, 초대장|Ik heb een uitnodiging gekregen.|초대장을 받았어요.|",
    "gezondheid|n|het advies|adviezen|조언, 권고|De folder geeft adviezen tegen huisstofmijt.|안내문은 집먼지진드기 대처법을 알려 줘요.|s → z: adviezen",
    "gezondheid|n|de klacht|klachten|증상, 불만|Maak bij ernstige klachten een afspraak bij de dokter.|증상이 심하면 병원 예약을 하세요.|",
    "gezondheid|n|de neus|neuzen|코|Zijn neus is verstopt.|그의 코가 막혔어요.|",
    "gezondheid|n|het neusgat|neusgaten|콧구멍|Spray 1 of 2 keer in elk neusgat.|콧구멍마다 한두 번 뿌리세요.|",
    "gezondheid|n|de neusspray|neussprays|코 스프레이|Gebruik een neusspray speciaal voor kleine kinderen.|어린이 전용 코 스프레이를 쓰세요.|",
    "gezondheid|n|de neusspoeling|neusspoelingen|코 세척|Een neusspoeling helpt tegen allergie.|코 세척은 알레르기에 도움이 돼요.|",
    "gezondheid|n|de zoutoplossing|zoutoplossingen|소금물, 식염수|Spoel de neus met een zoutoplossing.|식염수로 코를 헹구세요.|zout(소금) + oplossing(용액)",
    "gezondheid|n|de radiator|radiators;radiatoren|라디에이터|De radiator is warm.|라디에이터가 따뜻해요.|",
    "gezondheid|n|de dokter|dokters|의사|Als Taro echt ziek is, moeten ze naar de dokter gaan.|타로가 정말 아프면 병원에 가야 해요.|",
    "gezondheid|adj|ernstig||심각한, 심한|Maak bij ernstige klachten een afspraak.|증상이 심하면 예약하세요.|",
    "gezondheid|adj|verstopt||(코가) 막힌|Zijn neus is verstopt.|코가 막혔어요.|",
    "gezondheid|adj|ziek||아픈|Als Taro echt ziek is, blijft hij thuis.|타로가 정말 아프면 집에 있어요.|",
    "gezondheid|adv|overdag||낮에|Overdag mag je de spray ook gebruiken.|낮에도 스프레이를 써도 돼요.|",
    "gezondheid|adv|'s avonds||저녁에|'s Avonds zet ik de verwarming lager.|저녁에는 난방 온도를 낮춰요.|문장 맨 앞이면 'S가 아니라 's Avonds",
    "gezondheid|adv|'s nachts||밤에|'s Nachts slaapt hij slecht.|밤에 그는 잠을 잘 못 자요.|",
    "gezondheid|adv|regelmatig||정기적으로, 자주|Was de lakens regelmatig op 60 graden.|시트를 정기적으로 60도에서 빠세요.|",
    "gezondheid|adv|dikwijls||자주|Hij moet dikwijls niezen.|그는 재채기를 자주 해요.|벨기에에서 많이 써요 (= vaak)",
    "gezondheid|adv|maximaal||최대|Gebruik de spray maximaal 4 keer per dag.|스프레이는 하루 최대 4번 쓰세요.|",
    "gezondheid|expr|voor het slapengaan||잠자리에 들기 전에|Spoel je neus voor het slapengaan.|자기 전에 코를 헹구세요.|",
    "gezondheid|expr|alleen 's avonds||저녁에만|Mogen ze de spray alleen 's avonds gebruiken? Nee.|스프레이를 저녁에만 써야 해요? 아니요.|",
    "gezondheid|expr|op 60 graden||60도로|Was de knuffels op 60 graden.|봉제인형을 60도로 빠세요.|",
    "gezondheid|v|spoelen|ik spoel; hij spoelt; heeft gespoeld|헹구다|Spoel voor het slapengaan de neus van je kind.|자기 전에 아이 코를 헹구세요.|명령문: Spoel!",
    "gezondheid|v|niezen|ik nies; hij niest; heeft geniesd|재채기하다|Hij moet dikwijls niezen.|그는 재채기를 자주 해요.|",
    "gezondheid|v|wassen|ik was; hij wast; heeft gewassen|씻다, 빨다|Was de lakens regelmatig op 60 °C.|시트를 정기적으로 60도에서 빠세요.|명령문: Was!",
    "gezondheid|v|gebruiken|ik gebruik; hij gebruikt; heeft gebruikt|사용하다|Gebruik de spray maximaal 4 keer per dag.|스프레이는 하루 최대 4번 쓰세요.|",
    "gezondheid|v|mogen|ik mag; hij mag; heeft gemogen|~해도 되다|Overdag mag je de spray ook gebruiken.|낮에도 스프레이를 써도 돼요.|mogen + 동사원형(문장 끝)",
    "gezondheid|v|moeten|ik moet; hij moet; heeft gemoeten|~해야 하다|Wat moet ik met de plant doen?|화분은 어떻게 해야 해요?|moeten + 동사원형(문장 끝)",
    "gezondheid|sv|aanzetten|ik zet aan; hij zet aan; heeft aangezet|켜다|Ik zet de verwarming aan.|난방을 켜요.|De verwarming staat aan = 켜져 있어요",
    "gezondheid|sv|uitzetten|ik zet uit; hij zet uit; heeft uitgezet|끄다|Ze moeten de verwarming niet uitzetten.|난방을 끌 필요는 없어요.|",
    "gezondheid|expr|de verwarming hoger zetten||난방 온도를 올리다|Zet de verwarming niet hoger dan 18 °C.|난방을 18도보다 높이지 마세요.|lager zetten = 낮추다",
    "gezondheid|sv|uitnodigen|ik nodig uit; hij nodigt uit; heeft uitgenodigd|초대하다|Ik nodig je uit voor mijn verjaardag.|내 생일에 너를 초대할게.|",
    "gezondheid|sv|meegeven|ik geef mee; hij geeft mee; heeft meegegeven|(가져가라고) 주다|De dokter heeft een folder meegegeven.|의사가 안내문을 챙겨 줬어요.|",

    // ---------------- 하루 일과 · 짧은 표현 ----------------
    "dagelijks|expr|een douche nemen||샤워하다|Ik heb een douche genomen.|샤워했어요.|= douchen",
    "dagelijks|v|douchen|ik douche; hij doucht; heeft gedoucht|샤워하다|Ik heb gedoucht.|샤워했어요.|",
    "dagelijks|expr|je tanden poetsen||이를 닦다|Ik heb mijn tanden gepoetst.|이를 닦았어요.|de tand → de tanden",
    "dagelijks|expr|op je telefoon kijken||휴대폰을 보다|Ik heb op mijn telefoon gekeken.|휴대폰을 봤어요.|",
    "dagelijks|expr|helemaal tot rust komen||마음이 완전히 편안해지다|Wanneer ik in de babykamer zit, kom ik helemaal tot rust.|아기 방에 앉아 있으면 마음이 완전히 편안해져요.|",
    "dagelijks|expr|de baby eten geven||아기에게 밥을 먹이다|De zetel is gemakkelijk om de baby eten te geven.|그 의자는 아기 밥 먹이기에 편해요.|om … te + 동사: ~하기 위해",
    "dagelijks|expr|een paar||몇 개의 / 한 쌍|Er hangen een paar leuke schilderijtjes.|예쁜 작은 그림이 몇 점 걸려 있어요.|",
    "dagelijks|expr|meerdere||여러|Er liggen meerdere mandarijnen in de mand.|바구니에 귤이 여러 개 있어요.|",
    "dagelijks|expr|niets bijzonders||특별한 거 없음, 별일 없음|Wat heb je gedaan? — Niets bijzonders.|뭐 했어요? — 별일 없었어요.|",
    "dagelijks|adv|daarmee||그것으로, 그걸 가지고|Daarmee hebben ze bijna 3.200 km gereden.|그걸로 거의 3,200km를 달렸어요.|daarmee 다음에 동사가 와요.",
    "dagelijks|adv|gisterochtend||어제 아침|Gisterochtend heb ik tot 11 uur geslapen.|어제 아침에는 11시까지 잤어요.|",
    "dagelijks|zin|Ik zal mijn scherm even delen.||화면을 잠깐 공유할게요.|Ik zal mijn scherm even delen.|화면 잠깐 공유할게요.|온라인 수업에서 자주 들어요.",
    "dagelijks|v|delen|ik deel; hij deelt; heeft gedeeld|나누다, 공유하다|Ik zal mijn scherm even delen.|화면을 잠깐 공유할게요.|",
    "dagelijks|v|duren|het duurt; het duurde; heeft geduurd|(시간이) 걸리다|De reis heeft drie weken geduurd.|여행은 3주 걸렸어요.|",
    "dagelijks|sv|terugreizen|ik reis terug; hij reist terug; is teruggereisd|돌아오다, 돌아가다 (여행)|Ze zijn met de auto teruggereisd.|그들은 차로 돌아왔어요.|terug + gereisd",
    "dagelijks|v|leven|ik leef; hij leeft; heeft geleefd|살다, 살아 있다|Milo leefde nog.|밀로는 아직 살아 있었어요.|단순과거: leefde",
    "dagelijks|v|beschrijven|ik beschrijf; hij beschrijft; heeft beschreven|묘사하다|Beschrijf je favoriete kamer.|가장 좋아하는 방을 묘사하세요.|be-로 시작 → ge- 없음",

    // ---------------- 수업 지시문 ----------------
    "klas|zin|Kijk naar de tekening.||그림을 보세요.|Kijk naar de tekening en lees de beschrijving.|그림을 보고 설명을 읽으세요.|de tekening = 그림",
    "klas|zin|Zeg wat je ziet.||보이는 것을 말하세요.|Kijk naar de tekening. Zeg wat je ziet.|그림을 보고 보이는 것을 말하세요.|",
    "klas|zin|Zet het juiste cijfer bij elke zin.||문장마다 맞는 번호를 쓰세요.|Er staat / hangt / ligt … Zet het juiste cijfer bij elke zin.|문장마다 맞는 번호를 쓰세요.|het cijfer = 숫자, 번호",
    "klas|zin|Schrijf de woorden op de juiste plaats.||단어를 맞는 자리에 쓰세요.|Schrijf de woorden op de juiste plaats in de groene vakjes.|초록 칸의 맞는 자리에 단어를 쓰세요.|het vakje = 칸",
    "klas|zin|Kijk naar het filmpje.||영상을 보세요.|Kijk nog een keer naar het filmpje.|영상을 한 번 더 보세요.|het filmpje = 짧은 영상",
    "klas|zin|Beschrijf wat je gekocht hebt.||산 것을 묘사하세요.|Kijk naar de tekening. Beschrijf wat je gekocht hebt.|그림을 보고 산 것을 묘사하세요.|",
    "klas|zin|Beschrijf je favoriete kamer.||가장 좋아하는 방을 묘사하세요.|Beschrijf je favoriete kamer in vijf zinnen.|가장 좋아하는 방을 다섯 문장으로 묘사하세요.|",
    "klas|zin|Antwoord op de vragen.||질문에 답하세요.|Lees nu de folder en antwoord op de vragen.|이제 안내문을 읽고 질문에 답하세요.|",

    // ---------------- 2026-12-14 수업 · 교재 p.129–143 추가 ----------------
    "kamers|n|de open haard|open haarden|벽난로|Er hangt een tv boven de open haard.|벽난로 위에 TV가 걸려 있어요.|띄어 써요 (openhaard ✘)",
    "kamers|n|de zitzak|zitzakken|빈백 의자|Er ligt een stoffen zitzak op het tapijt.|카펫 위에 천 빈백이 놓여 있어요.|zitten + de zak",
    "kamers|n|de fauteuil|fauteuils|안락의자, 1인용 소파|Er staat een bruine stoffen fauteuil naast het raam.|창문 옆에 갈색 천 안락의자가 있어요.|벨기에에서는 de zetel도 많이 써요",
    "kamers|n|de kapstok|kapstokken|코트 걸이|Hang de jas maar aan de kapstok.|코트는 옷걸이에 걸어 두세요.|",
    "kamers|n|de deken|dekens|담요, 이불|Er ligt een warme deken op de sofa.|소파 위에 따뜻한 담요가 있어요.|",
    "kamers|n|het tv-meubel|tv-meubels|TV장|De tv staat op het tv-meubel.|TV는 TV장 위에 있어요.|",
    "kamers|n|de eettafel|eettafels|식탁|Ik heb de stoelen rond de eettafel gezet.|의자들을 식탁 둘레에 놓았어요.|eten + de tafel",
    "kamers|n|het dressoir|dressoirs|낮은 수납장 (거실·식당)|Ik heb de vaas op het dressoir gezet.|꽃병을 수납장 위에 뒀어요.|",
    "kamers|n|de hanglamp|hanglampen|펜던트 조명 (매다는 조명)|Er hangt een ronde hanglamp boven de tafel.|탁자 위쪽에 둥근 펜던트 조명이 달려 있어요.|매다는 조명 → hangen",
    "kamers|n|de kledingkast|kledingkasten|옷장|De kledingkast staat dicht bij de deur.|옷장은 문 가까이에 있어요.|= de kleerkast",
    "kamers|n|de keukenkast|keukenkasten|주방 수납장|De borden staan in de keukenkast.|접시는 주방 수납장 안에 있어요.|",
    "kamers|n|het werkblad|werkbladen|조리대|Leg het brood maar op het werkblad.|빵은 조리대 위에 놓으세요.|",
    "kamers|n|de koelkast|koelkasten|냉장고|De koelkast staat naast het werkblad.|냉장고는 조리대 옆에 있어요.|벨기에: de ijskast",
    "kamers|n|de oven|ovens|오븐|De oven staat onder het werkblad.|오븐은 조리대 아래에 있어요.|",
    "kamers|n|de barkruk|barkrukken|바 의자 (높은 의자)|Er staan twee barkrukken in de keuken.|주방에 높은 의자 두 개가 있어요.|",
    "kamers|n|de wastafel|wastafels|세면대|Ik heb de spiegel boven de wastafel gehangen.|세면대 위쪽에 거울을 달았어요.|벨기에: de lavabo",
    "kamers|n|de badkamerkast|badkamerkasten|욕실장|De handdoeken liggen in de badkamerkast.|수건은 욕실장 안에 있어요.|",
    "kamers|n|de schoenenkast|schoenenkasten|신발장|De schoenenkast staat in de hal.|신발장은 현관에 있어요.|",
    "kamers|n|het bankje|bankjes|작은 벤치|Er staat een bankje in de hal.|현관에 작은 벤치가 있어요.|de bank + -je → het",
    "kamers|n|de deurmat|deurmatten|현관 매트|Ik heb de deurmat voor de voordeur gelegd.|현관문 앞에 매트를 깔았어요.|",
    "kamers|n|de voordeur|voordeuren|현관문|Ik heb de deurmat voor de voordeur gelegd.|현관문 앞에 매트를 깔았어요.|",
    "kamers|n|de deur|deuren|문|De koffer staat achter de deur.|캐리어가 문 뒤에 있어요.|",
    "kamers|n|de werkkamer|werkkamers|서재, 작업실|Het bureau staat in de werkkamer.|책상은 서재에 있어요.|",
    "kamers|n|de bureaustoel|bureaustoelen|사무용 의자|Er staat een zwarte bureaustoel voor het bureau.|책상 앞에 검은 사무용 의자가 있어요.|",
    "kamers|n|de bureaulamp|bureaulampen|책상 조명|Er staat een bureaulamp op het bureau.|책상 위에 책상 조명이 있어요.|",
    "kamers|n|de plank|planken|선반, 판자|De boeken staan op de plank.|책은 선반 위에 있어요.|",
    "kamers|n|het rek|rekken|선반장, 거치대|De dozen staan in het rek in de berging.|상자들은 수납실 선반장에 있어요.|",
    "kamers|n|de wasmachine|wasmachines|세탁기|De wasmachine staat in de berging.|세탁기는 수납실에 있어요.|",
    "kamers|n|de wasmand|wasmanden|빨래 바구니|De wasmand staat naast de wasmachine.|빨래 바구니는 세탁기 옆에 있어요.|",
    "kamers|n|de lade|laden|서랍|Ik heb de kleren in de bovenste lade gelegd.|옷을 맨 위 서랍에 넣었어요.|de ladekast = 서랍장",
    "kamers|n|het haakje|haakjes|작은 고리|Ik heb de handdoek aan een haakje gehangen.|수건을 작은 고리에 걸었어요.|-je → het",
    "kamers|n|de wandkast|wandkasten|벽걸이 수납장|Er hangt een witte wandkast aan de muur.|벽에 하얀 벽걸이장이 달려 있어요.|",
    "kamers|n|de kinderkamer|kinderkamers|아이 방|In de kinderkamer staat een klein kinderbed.|아이 방에 작은 아이 침대가 있어요.|",
    "kamers|n|het kinderbed|kinderbedden|아이 침대|In de kinderkamer staat een wit kinderbed.|아이 방에 하얀 아이 침대가 있어요.|",
    "kamers|n|de steen|stenen|돌|De muur is van steen.|벽은 돌로 되어 있어요.|stenen = 돌로 된: een stenen muur",
    "materiaal|adj|bruin||갈색의|Er staat een bruine stoffen fauteuil naast het raam.|창문 옆에 갈색 천 안락의자가 있어요.|bruin → bruine",
    "materiaal|adj|zacht||부드러운, 푹신한|Er liggen twee zachte kussens op het bed.|침대 위에 푹신한 베개 두 개가 있어요.|",
    "materiaal|adj|versleten||낡은, 닳은|Ze halen een versleten sofa en een oud tapijt op.|낡은 소파와 오래된 카펫을 수거해 가요.|-en으로 끝나서 -e 없음",
    "materiaal|expr|van hout / van glas||나무로 된 / 유리로 된|Waar is de tafel van gemaakt? De tafel is van hout.|탁자는 무엇으로 만들었어요? 나무로 만들었어요.|van + 재료 = 재료 형용사 (houten, glazen)",
    "positie|prep|rond de tafel||탁자 둘레에|Er staan vier stoelen rond de tafel.|탁자 둘레에 의자 네 개가 있어요.|rond = 둘레에 (모양 '둥근'과 같은 말)",
    "positie|prep|bij de muur||벽 근처에|De zitzak ligt bij de muur.|빈백은 벽 근처에 있어요.|tegen de muur = 벽에 붙어서",
    "positie|expr|in de buurt (van)||근처에|Is er een supermarkt in de buurt?|근처에 슈퍼마켓이 있어요?|in de buurt van het station = 역 근처에",
    "positie|zin|Waar staat het monster?||괴물은 어디에 있어요?|Waar staat het monster? Het staat achter de deur.|괴물은 어디 있어요? 문 뒤에 있어요.|수업 위치 게임",
    "positie|v|bewaren|ik bewaar; hij bewaart; heeft bewaard|보관하다|Ik bewaar mijn kleren in de ladekast.|옷은 서랍장에 보관해요.|Waarvoor gebruik je de ladekast?",

    // ---------------- 이사 · 지시 · 전화 예약 ----------------
    "verhuizen|n|de verhuizer|verhuizers|이사 업체 직원|Ana geeft instructies aan de verhuizers.|아나는 이사 업체 직원들에게 지시해요.|",
    "verhuizen|n|de verhuizing|verhuizingen|이사|Help je ons met de verhuizing?|우리 이사 도와줄래?|",
    "verhuizen|n|de instructie|instructies|지시, 안내|Geef een vriendelijke instructie.|친절하게 지시하세요.|",
    "verhuizen|n|het grofvuil|-|대형 폐기물|Op dinsdag halen ze het grofvuil op.|화요일에 대형 폐기물을 수거해 가요.|",
    "verhuizen|n|de ophaling|ophalingen|수거|De ophaling van grofvuil is op dinsdag.|대형 폐기물 수거는 화요일이에요.|ophalen = 가지러 가다, 수거하다",
    "verhuizen|n|de postcode|postcodes|우편번호|Wat is uw postcode? Mijn postcode is 2980.|우편번호가 뭐예요? 2980이에요.|",
    "verhuizen|n|het rijksregisternummer|rijksregisternummers|국가 등록번호 (벨기에 주민번호)|Wat is uw rijksregisternummer?|국가 등록번호가 뭐예요?|eID 카드에 있어요",
    "verhuizen|n|het adres|adressen|주소|Is uw adres Kerkstraat 12? Ja, dat klopt.|주소가 Kerkstraat 12번지예요? 네, 맞아요.|",
    "verhuizen|expr|laten ophalen||수거해 가게 하다|Wat wilt u laten ophalen? Een kapotte zetel.|무엇을 수거해 가길 원하세요? 고장 난 소파요.|",
    "verhuizen|expr|een afspraak maken||약속(예약)을 잡다|Ik wil graag een afspraak maken voor de ophaling van grofvuil.|대형 폐기물 수거 예약을 하고 싶어요.|",
    "verhuizen|zin|Zet de koffer maar in de hal.||캐리어는 현관에 두시면 돼요.|Zet de koffer maar in de hal.|캐리어는 현관에 두세요.|maar = 명령을 부드럽게",
    "verhuizen|zin|Wat moet ik met de lamp doen?||조명은 어떻게 할까요?|Wat moet ik met de lamp doen? Hang de lamp maar in de slaapkamer.|조명은 어떻게 할까요? 침실에 다세요.|doen은 맨 끝",
    "verhuizen|zin|Wat kan ik voor u doen?||무엇을 도와드릴까요?|Met Lisa. Wat kan ik voor u doen?|리사입니다. 무엇을 도와드릴까요?|전화 받을 때",
    "verhuizen|zin|Kan dat voor u?||그때 괜찮으세요?|De volgende ophaling is dinsdag. Kan dat voor u?|다음 수거는 화요일이에요. 괜찮으세요?|",
    "verhuizen|zin|Dat kan.||괜찮아요. / 돼요.|Kan dat voor u? — Dat kan.|괜찮으세요? — 괜찮아요.|",
    "verhuizen|zin|Ja, dat klopt.||네, 맞아요.|Is uw adres Kerkstraat 12? — Ja, dat klopt.|주소가 Kerkstraat 12번지죠? — 네, 맞아요.|",
    "verhuizen|zin|In orde.||알겠습니다. / 됐습니다.|In orde. Ik heb een afspraak gemaakt voor dinsdag.|됐습니다. 화요일로 예약했어요.|",
    "verhuizen|zin|Graag gedaan!||천만에요!|Bedankt! — Graag gedaan en nog een fijne dag!|감사합니다! — 천만에요, 좋은 하루 되세요!|",
    "verhuizen|zin|Voor u ook!||당신도요!|Nog een fijne dag! — Voor u ook!|좋은 하루 되세요! — 당신도요!|친구에게는 Jij ook!",

    // ---------------- 인사 · 사과 · 수업 지시문 ----------------
    "dagelijks|zin|Vrolijk kerstfeest!||메리 크리스마스!|Vrolijk kerstfeest! — Dank je, jij ook!|메리 크리스마스! — 고마워, 너도!|= Fijne kerst!",
    "dagelijks|zin|Het spijt me.||미안해요. (진지하게)|Het spijt me, ik ben te laat.|미안해요, 늦었어요.|",
    "dagelijks|zin|Sorry dat ik te laat ben.||늦어서 미안해요.|Sorry dat ik te laat ben. De bus was te laat.|늦어서 미안해요. 버스가 늦었어요.|",
    "dagelijks|zin|Excuseer, ik heb een vraag.||실례합니다, 질문이 있어요.|Excuseer, ik heb een vraag.|실례합니다, 질문이 있어요.|플랑드르에서 자연스러워요",
    "dagelijks|zin|Sorry, mag ik er even langs?||죄송해요, 잠깐 지나가도 될까요?|Sorry, mag ik er even langs?|죄송해요, 잠깐 지나갈게요.|",
    "dagelijks|zin|Wanneer zien we elkaar weer?||우리 언제 다시 봐?|Wanneer zien we elkaar weer? — Hopelijk heel snel!|언제 다시 봐? — 곧 보면 좋겠다!|",
    "dagelijks|zin|Vertel iets over je huis.||네 집에 대해 이야기해 봐.|Vertel iets over je huis. — Ik woon in een appartement.|집에 대해 이야기해 봐. — 아파트에 살아.|",
    "dagelijks|zin|Kun je me vertellen waar de kast staat?||수납장이 어디 있는지 알려 줄래?|Kun je me vertellen waar de kast staat?|수납장이 어디 있는지 알려 줄래?|waar … staat: 동사 끝",
    "klas|zin|Bekijk het filmpje.||영상을 보세요.|Bekijk het filmpje en markeer de juiste zinnen.|영상을 보고 맞는 문장에 표시하세요.|",
    "klas|n|het tekendictee|tekendictees|그림 받아쓰기 (듣고 그리기)|We doen een tekendictee.|그림 받아쓰기를 해요.|tekenen + het dictee",
    "klas|v|tekenen|ik teken; hij tekent; heeft getekend|그리다|Teken een lamp naast de sofa.|소파 옆에 조명을 그리세요.|명령문: Teken!",
    "klas|zin|Welke instructies hoor je?||어떤 지시가 들리나요?|Kijk naar het filmpje. Welke instructies hoor je?|영상을 보세요. 어떤 지시가 들리나요?|",
    "klas|zin|Gebruik voldoende adjectieven.||형용사를 충분히 쓰세요.|Gebruik voldoende adjectieven. Schrijf een adjectief bij elk substantief.|형용사를 충분히 쓰세요. 명사마다 형용사를 하나씩 붙이세요.|voldoende (vondoende ✘)",
    "klas|zin|Geef een vriendelijke instructie.||친절하게 지시하세요.|Geef een vriendelijke instructie: Zet de vaas maar op de kast.|친절하게 지시하세요: 꽃병은 장 위에 두세요.|",
    "klas|zin|Vraag en geef instructies.||지시를 묻고 지시하세요.|Vraag en geef instructies. Cursist A begint.|지시를 묻고 답하세요. A가 먼저 해요.|"
  ];

  var have = {};
  D.words.forEach(function (w) { have[w.nl] = 1; });
  // 번호를 5000번대로 고정 (Deel 4 단어가 늘어나도 '외움' 표시가 섞이지 않게)
  var start = 5000;
  var added = [];
  RAW.forEach(function (line) {
    var f = line.split("|");
    if (have[f[2]]) return;
    have[f[2]] = 1;
    var w = { id: start + added.length, deel: 5, cat: f[0], pos: f[1], nl: f[2], extra: f[3] || "", ko: f[4], ex: f[5] || "", exKo: f[6] || "", note: f[7] || "", art: "", noun: "" };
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

  // 예전 번호(376번부터)로 저장된 '외움' 표시를 새 번호로 한 번만 옮기기
  try {
    var KEY = "wafel:d4-known";
    if (!localStorage.getItem("wafel:d5-idmove")) {
      var known = JSON.parse(localStorage.getItem(KEY) || "{}");
      for (var k = 0; k < added.length; k++) {
        if (known[376 + k]) { known[start + k] = 1; delete known[376 + k]; }
      }
      localStorage.setItem(KEY, JSON.stringify(known));
      localStorage.setItem("wafel:d5-idmove", "1");
    }
  } catch (e) { /* 저장소를 못 쓰면 건너뜀 */ }

  // de/het 연습기에도 새 명사 추가
  if (window.NOUNS) {
    var hn = {};
    window.NOUNS.forEach(function (n) { hn[n.noun] = 1; });
    var PIC = { bed: "bed", klok: "klok", deur: "deur", tafel: "tafel", kat: "kat", hond: "hond", boek: "boek", telefoon: "telefoon" };
    added.forEach(function (w) {
      if (w.pos !== "n" || !w.art || w.pluralOnly || hn[w.noun]) return;
      hn[w.noun] = 1;
      window.NOUNS.push({
        id: window.NOUNS.length, art: w.art, noun: w.noun, ko: w.ko,
        plural: w.plural || [], hint: "방 · 가구 단어", pic: PIC[w.noun] || "", d4: true
      });
    });
  }
})();
