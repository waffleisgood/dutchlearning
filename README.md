# Wafel Nederlands

와플과 함께 배우는 네덜란드어 (A1–A2). 90년대 웹 스타일 학습 사이트.

- 문법 레슨 25개 (13~20과: omdat, en/maar/want/of, er is/zijn, geen/niet, 비교, 형용사 -e, 현재완료 경험, 어순 총정리 · 21~25과: staan/liggen/hangen/zitten, 위치 전치사, 재질·색·모양 형용사, zetten/leggen + 명령문 · moeten/mogen, 완료형 복습)
- 연습문제: 객관식 · 빈칸 · 문장 블록 만들기(어순 연습) + 채점
- 단어 트레이너: 동사 170개 뜻 · 현재완료 · 미래 연습
- de/het 연습기, 시제 변환기, Perfectum 퀴즈, 오답노트
- 모든 네덜란드어 예문 발음 듣기 (벨기에 네덜란드어 음성)

빌드 과정 없이 `index.html`만 열면 동작하는 정적 사이트예요.
발음 파일은 macOS에서 `python3 tools/make_audio.py`로 다시 만들 수 있어요.

글꼴: 둥근모꼴 (DungGeunMo).

## 로그인 · 피드백 (Firebase)
- `js/cloud.js`: 구글/이메일 로그인, 학습 기록 동기화, 피드백 보내기·읽기
- `js/firebase-config.js`: Firebase 설정값 (비어 있으면 이 기기에만 저장)
- `firestore.rules`: 보안 규칙 (학습 기록은 본인만, 피드백 읽기는 관리자만)
- 켜는 방법: `docs/firebase-setup.md`
- 관리자 피드백함: `#admin`

## 실생활 표현
- `js/data-phrases.js`: 학교(학부모-선생님) · 마트 장보기 표현과 식료품 이름. 페이지는 `#leven`

## 주제별 단어 · 레슨 13~20 (교재 Deel 4: 집 구하기 · 교통)
- `js/deel4-words.js`: 교재 Deel 4 + 수업 노트 단어 376개 (명사·동사·형용사·표현·문장). 명사는 de/het 연습기에도 자동 추가
- `js/deel4-grammar.js`: 문법 레슨 13~20과 (레슨마다 객관식 15 · 빈칸 15 · 문장 만들기 12~15)
- Woorden 페이지 탭: `#woorden`(동사 리스트) · `#woorden/thema`(주제별 단어) · `#woorden/kaarten`(단어카드, 외움 표시) · `#woorden/quiz`(뜻·쓰기·de/het·복수형·예문 빈칸). 예전 주소 `#deel4/*`는 자동으로 이동
- 레슨 13~20은 Lessen 목록에 이어서 표시

## 주제별 단어 · 레슨 21~25 (교재 Deel 5: Waar moet ik de lamp zetten?)
- `js/deel5-words.js`: 방·가구·위치·재질·중고 가게·알레르기 안내문·하루 일과 단어 145개를 주제별 단어(window.DEEL4)에 추가 (같은 단어는 건너뜀). 새 명사는 de/het 연습기에도 추가
- `js/deel5-grammar.js`: 문법 레슨 21~25과 (레슨마다 객관식 15 · 빈칸 15 · 문장 만들기 12)
- 레슨 객관식은 화면에서 보기 순서를 섞어서 보여줌

## 시험 대비 (`#examen`)
- `js/exam-data.js`: Deel별 시험 범위(레슨 번호)와 교재 연습문제 유형 세트 20개(Deel 4·5 각 10개, 339문제). 교재 지문은 그대로 옮기지 않고 같은 내용으로 새로 씀
- 탭: 모의고사(40문제 섞기) · 교재 유형 연습(지문 + juist/fout · Kies uit 빈칸 · 비교 …) · 문법 문제 · 단어·동사 변화 · 시험 범위·기록(D-day, 점수 기록)
- 단어에는 `deel` 표시가 있어서 범위별로 출제. Deel 5 단어 번호는 5000번대로 고정
- `js/exam-skills.js`: 시험 형식(말하기·쓰기 Part 4~7 + 현재완료)별 과제 · 답변 구조 · 핵심 표현 · 시험관 질문과 모범 답안 · 쓰기 자동 점검(필수 요소 + 자주 하는 실수)
- Deel 7은 `EXAM.deels`의 soon을 지우고 레슨(`deel: 7`)과 세트를 추가하면 됨. 말하기·쓰기 Part 7은 지금 기본판

## 주제별 단어 · 레슨 26~27 (교재 Deel 6: Heb je mijn bericht al gelezen?)
- `js/deel6-words.js`: 메시지·이메일, 아플 때·결석·지각 단어 (번호 6000번대, deel: 6)
- `js/deel6-grammar.js`: 26 메시지와 이메일 쓰기(격식·비격식, 인사, 체크리스트) · 27 omdat · want · daarom · dat
