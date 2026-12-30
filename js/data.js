/* ==========================================================================
   SITE DATA — edit this file to update the website AND the CV (cv.html).
   - Dates "YYYY-MM-DD". For a range add `end`. Undated → date:"".
   - `img`: poster file name (without .webp) in assets/img/posters/. Optional.
   - `pages`: extra program pages shown after the poster (files in posters/full/). `time`: "18:00". Optional.
   - `role`: your part. Empty → "역할 업데이트 예정 / Role TBA".
   - `cat`: orchestra | opera | jazz | contemporary | ensemble
   - `cv:1` → listed in the CV (cv.html). `en`: English title used in the EN CV.
   - `check:1` marks details that still need confirming.
   ========================================================================== */
window.WY = window.WY || {};

WY.performances = [
  // ── 2027 ─────────────────────────────────────────────
  { date:"2025-04-20", time:"19:00", title:"2025 부활절 칸타타 〈일곱 사랑노래〉", en:"Easter Cantata 2025 — “The Seven Last Words of Jesus Christ”", sub:"광림남교회 연합찬양단 · 지휘 양태갑", subEn:"Kwanglim South Church Choirs · Cond. Taegap Yang", venue:"광림남교회 대예배실", venueEn:"Kwanglim South Church", cat:"ensemble", role:"Timpani", img:"easter-cantata-2025", cv:1 },
  { date:"2027-07-04", title:"윤완 타악기 독주회 — 엘림아트센터 선데이 콘서트", en:"Wan Yoon Percussion Recital — Elim Art Center Sunday Concert", sub:"Solo Recital", venue:"엘림아트센터", venueEn:"Elim Art Center, Seoul", cat:"contemporary", role:"Solo Recital", cv:1 },
  // ── 2026 ─────────────────────────────────────────────
  { date:"2026-12-27", time:"18:00", title:"작곡가 이철 작곡발표회 〈In-Between〉", en:"Composer Chul Lee — Composition Recital “In-Between”", sub:"Chamber music · Electronics · Spatialized sound", venue:"플랫폼엘 플랫폼 라이브", venueEn:"Platform Live, Platform-L, Seoul", cat:"contemporary", role:"Percussion", img:"lee-in-between-2026", pages:["lee-in-between-2026-p2","lee-in-between-2026-p3","lee-in-between-2026-p4","lee-in-between-2026-p5","lee-in-between-2026-p6","lee-in-between-2026-p7","lee-in-between-2026-p8"], cv:1 },
  { date:"2026-12-26", title:"철원소년소녀합창단 제27회 정기연주회", en:"Cheorwon Boys & Girls Choir — 27th Regular Concert", sub:"Special guest — Yoon Wan Trio", venue:"철원 청소년회관 홀", venueEn:"Cheorwon Youth Center Hall", cat:"ensemble", role:"Guest — Yoon Wan Trio", img:"IMG_3817", cv:1 },
  { date:"2026-11-29", title:"Orchestra Ferne 창단연주회 (제1회 정기연주회)", en:"Orchestra Ferne — Inaugural Concert", sub:"From Baroque to Classicism — C.P.E. Bach · Mozart · Beethoven", venue:"부천시민회관 대공연장", venueEn:"Bucheon Citizens’ Hall", cat:"orchestra", role:"", img:"IMG_3837", cv:1 },
  { date:"2026-11-22", title:"SNU JIVE 30th Anniversary Concert", en:"SNU JIVE 30th Anniversary Concert", sub:"Seoul National University Jazz Club", venue:"All That Jazz", venueEn:"All That Jazz, Seoul", cat:"jazz", role:"Conductor · JIVE Big Band", img:"IMG_3668", cv:1 },
  { date:"2026-11-07", title:"가을에는 재즈 — 자이브 정기공연", en:"SNU JIVE Regular Concert “Jazz in Autumn”", sub:"JIVE Big Band 3기 · Dir. 윤완", venue:"종로 팡타개라지", venueEn:"Panta Garage, Jongno", cat:"jazz", role:"Director · JIVE Big Band", img:"IMG_3840", alt:["IMG_3841"], cv:1 },
  { date:"2026-10-25", title:"코랄 TGY 15주년 기념 음악회 — 하이든 〈천지창조〉", en:"Chorale TGY 15th Anniversary — Haydn “The Creation”", sub:"J. Haydn — Die Schöpfung · Chorale TGY & TGY Symphony Orchestra · Cond. 양태갑", venue:"부천아트센터 콘서트홀", venueEn:"Bucheon Arts Center Concert Hall", cat:"ensemble", role:"Timpani", img:"tgy-15th-2026", cv:1 },
  { date:"2026-09-12", title:"월드필하모닉오케스트라 〈양양 바다 오케스트라 이야기〉", en:"World Philharmonic Orchestra — “Yangyang Sea Orchestra Story”", sub:"Outdoor concert", venue:"쏘타스위트 양양 그랑베이 광장", venueEn:"Sotta Suite Yangyang", cat:"orchestra", role:"", cv:1 },
  { date:"2026-07-06", title:"STUDIO2021 작곡 연주회 — Zigzag for Speaking Percussionist", en:"STUDIO2021 Composition Concert — “Zigzag for Speaking Percussionist”", sub:"홍상현 (SangHyun Hong) 작곡 · 타악기 솔로", venue:"서울대학교 콘서트홀", venueEn:"SNU Concert Hall", cat:"contemporary", role:"Percussion solo", cv:1 },
  { date:"2026-06-07", time:"19:00", title:"Leonard Bernstein “MASS” — 렉처 리사이틀", en:"L. Bernstein “MASS” — Lecture Recital (conductor Kim Seongjin, DMA research)", sub:"김성진 지휘자 박사과정 연구발표회 · Terroir Youth Choir & Singsingchoir", venue:"종교교회 리사이틀홀", venueEn:"Jongkyo Church Recital Hall, Seoul", cat:"ensemble", role:"Percussion", img:"IMG_3839", pages:["mass-2026-p2"], cv:1 },
  { date:"2026-05-14", title:"서울대학교 작곡과 졸업연주회", en:"SNU Composition Department Graduation Concert", sub:"타악기 객원 · Guest percussion", venue:"서울대학교 콘서트홀", venueEn:"SNU Concert Hall", cat:"contemporary", role:"Guest percussion", cv:1 },
  { date:"2026-02-28", title:"인천 국제합창대회 — 떼루와합창단 연주", en:"Korea International Choir Competition — with Terroir Choir", sub:"Korea International Choir Competition 2026", venue:"인천대학교 대강당", venueEn:"Incheon National University", cat:"ensemble", role:"with Terroir Choir", img:"IMG_3889", cv:1 },
  { date:"2026-01-17", title:"음악의빛 현악전문학원 정기연주회", en:"Light of Music String Academy — Regular Concert", sub:"", venue:"경기광주청소년수련관", venueEn:"Gwangju Youth Center, Gyeonggi", cat:"orchestra", role:"", cv:1 },
  { date:"2026-01-04", title:"자이브 겨울 정기공연", en:"SNU JIVE Winter Concert", sub:"JIVE Big Band 2기 · 지휘 윤완", venue:"종로 팡타개라지", venueEn:"Panta Garage, Jongno", cat:"jazz", role:"Conductor · Vibraphone", img:"IMG_3873", alt:["IMG_3874"], cv:1 },
  // ── 2025 ─────────────────────────────────────────────
  { date:"2025-12-03", title:"제25회 코리아 합창 페스티벌 — 빛과 희망의 하모니", en:"25th Korea Chorus Festival — Harmony of Light and Hope", sub:"한국합창총연합회 창립 55주년 기념", venue:"부천아트센터 콘서트홀", venueEn:"Bucheon Arts Center Concert Hall", cat:"ensemble", role:"", img:"korea-chorus-2025", cv:1 },
  { date:"2025-11-15", title:"Yoon Wan Quartet — Live Stage", en:"Yoon Wan Quartet — Live", sub:"윤완 Vib. · 서한결 Pf. · 이예녹 Bs. · 유한결 Dr.", venue:"역삼 블루밍", venueEn:"Blueming, Yeoksam", cat:"jazz", role:"Leader · Vibraphone", img:"yoonwan-quartet", cv:1 },
  { date:"2025-09-01", title:"sideCHAIN & FRIENDS 홍콩 공연", en:"sideCHAIN & FRIENDS — Hong Kong", sub:"Hong Kong", venue:"Fountain de Chopin, Hong Kong", venueEn:"Fountain de Chopin, Hong Kong", cat:"ensemble", role:"", img:"IMG_3892", cv:1 },
  { date:"2025-08-16", title:"하남지역오케스트라 연합 초청공연", en:"Hanam Regional Orchestras — Joint Invitational Concert", sub:"", venue:"하남문화예술회관 대극장", venueEn:"Hanam Arts Center", cat:"orchestra", role:"", cv:1 },
  { date:"2025-08-16", title:"하남 버스킹 공연", en:"Hanam Busking Concert", sub:"Outdoor", venue:"하남 미사호수공원 야외 원형무대", venueEn:"Misa Lake Park, Hanam", cat:"ensemble", role:"", cv:1 },
  { date:"2025-08-08", title:"도봉청소년오케스트라 — 한 여름밤의 Music Festival “열일곱 번째”", en:"Dobong Youth Orchestra — Midsummer Night Music Festival No. 17", sub:"Mozart · Vitali · 최성환 〈아리랑 환상곡〉", venue:"도봉구민회관 하모니홀", venueEn:"Harmony Hall, Dobong-gu Community Center", cat:"orchestra", role:"", img:"dobong-yo-2025-08", cv:1 },
  { date:"2025-07-08", title:"SNU JIVE 홈커밍 공연 — Live by Jive", en:"SNU JIVE Homecoming Concert", sub:"Seoul Nat’l Univ. Jazz Club, est. 1996", venue:"사당 entry55", venueEn:"entry55, Sadang", cat:"jazz", role:"", img:"IMG_3875", cv:1 },
  { date:"2025-06-13", time:"19:30", title:"SNU Ensemble Academy 현대음악 기획연주 “Exploration of White”", en:"SNU Ensemble Academy — “Exploration of White” (contemporary music)", sub:"J. Adams · S. Sciarrino", venue:"서울대학교 예술관 콘서트홀", venueEn:"SNU Arts Hall", cat:"contemporary", role:"Percussion", img:"IMG_3893", pages:["exploration-white-p2","exploration-white-p3"], cv:1 },
  { date:"2025-05-03", title:"자이브 봄 기획공연", sub:"SNU JIVE", venue:"낙성대 롤링락70s", cat:"jazz", role:"", img:"IMG_3876" },
  { date:"2025-04-27", title:"서울 심포닉 윈드 오케스트라 제5회 정기연주회", en:"Seoul Symphonic Wind Orchestra — 5th Regular Concert", sub:"Winds Across Cultures", venue:"예술의전당 콘서트홀", venueEn:"Seoul Arts Center Concert Hall", cat:"orchestra", role:"", img:"IMG_3926", cv:1 },
  { date:"2025-03-15", title:"SNU Percussion Ensemble", sub:"M. Burritt · A. Weinberg · S. Snowden · I. Xenakis", venue:"서울대학교 49동 예술관 콘서트홀", cat:"contemporary", role:"", img:"IMG_3870", school:1 },
  { date:"2025-03-08", title:"안덕환 Quartet — Live Stage", en:"Deokhwan An Quartet — Live", sub:"윤완 Vib. · 조민주 Pf. · 안덕환 Bs. · 김범준 Dr.", venue:"역삼 블루밍", venueEn:"Blueming, Yeoksam", cat:"jazz", role:"Vibraphone", img:"IMG_3890", cv:1 },
  { date:"2025-02-23", title:"Jazz Fall in Love", en:"Jazz Fall in Love", sub:"with 안석진 재즈 콰르텟", venue:"SFACTORY Lounge", venueEn:"SFACTORY, Seoul", cat:"jazz", role:"", img:"IMG_8141", cv:1 },
  { date:"2025-02-22", title:"Under the Stars — 도영전자산업", sub:"P. 장호연 · B. 김도영 · V. 구동희 · G. 허수웅 · D. 윤완", venue:"Seoul", cat:"jazz", role:"Drums", img:"IMG_3923" },
  { date:"2025-01-11", title:"OON4 Quartet", en:"OON4 Quartet — Live", sub:"Doyoung Kim · Suwoong Heo · Wooyong Lee · Wan Yoon", venue:"서울소사이어티클럽", venueEn:"Seoul Society Club, Mapo", cat:"jazz", role:"Drums", img:"IMG_3891", cv:1 },
  // ── 2024 ─────────────────────────────────────────────
  { date:"2024-12-28", end:"2024-12-29", title:"공연예술창작소 예술은 감자다 — 〈양촌리 러브 스캔들〉", en:"Opera “Yangchon-ri Love Scandal” (after L’elisir d’amore)", sub:"〈전원일기〉판 사랑의 묘약 — G. Donizetti", venue:"아르코예술극장 대극장", venueEn:"Arko Arts Theater", cat:"opera", role:"", img:"IMG_3894", cv:1 },
  { date:"2024-12-28", title:"SNU JIVE 겨울 정기공연", en:"SNU JIVE Winter Concert", sub:"서울대 중앙재즈동아리 자이브", venue:"종로 팡타개라지", venueEn:"Panta Garage, Jongno", cat:"jazz", role:"", img:"IMG_3877", cv:1 },
  { date:"2024-12-22", title:"도봉청소년오케스트라 2024 송년음악회 — Concerto", en:"Dobong Youth Orchestra — 2024 Year-End Concert “Concerto”", sub:"with 누원초 푸른꿈 합창단", venue:"꿈의숲 아트센터 콘서트홀", venueEn:"Dream Forest Arts Center Concert Hall", cat:"orchestra", role:"", img:"dobong-yo-2024-12", cv:1 },
  { date:"2024-12-20", title:"STUDIO2021 기획 연주회 — 작품 발표회", sub:"현대 음악 연주 및 제작 실습 연계 프로그램", venue:"서울대학교 미술관 오디토리움", cat:"contemporary", role:"", img:"IMG_3869" },
  { date:"2024-12-12", title:"제13회 평화의 합창제", en:"13th Peace Choral Festival", sub:"한국교회합창단총연합회", venue:"꽃재교회", venueEn:"Kkotjae Church", cat:"ensemble", role:"", img:"IMG_3895", cv:1 },
  { date:"2024-12-07", title:"OON4 Quartet", en:"OON4 Quartet — Live", sub:"Suwoong Heo · Doyoung Kim · Wooyong Lee · Wan Yoon", venue:"에릭스펍", venueEn:"Eric’s Pub", cat:"jazz", role:"Drums", img:"oon-quartet", cv:1 },
  { date:"2024-11-30", title:"SNU Symphony Orchestra — 협주곡의 밤", sub:"지휘 장윤성", venue:"서울대학교 예술관 콘서트홀", cat:"orchestra", role:"", img:"IMG_3868", school:1 },
  { date:"2024-11-15", title:"SNU Wind Ensemble Concert", sub:"Dukas · Gabrieli · Mozart · Mendelssohn · Strauss", venue:"서울대학교 음악대학 49동 콘서트홀", cat:"orchestra", role:"", img:"IMG_3867", school:1 },
  { date:"2024-11-11", time:"19:30", title:"SEM 작곡발표회 〈PRISM〉 — 작곡가 김종민", en:"SEM Composition Recital “PRISM” — Composer Jongmin Kim", sub:"Jongmin Kim — Uncovered, Unclothed, Unveiled", venue:"반포심산아트홀", venueEn:"Banpo Simsan Art Hall, Seoul", cat:"contemporary", role:"Percussion", img:"prism-2024", pages:["prism-2024-p2"], cv:1 },
  { date:"2024-11-06", end:"2024-11-08", title:"IRCAM Forum Workshops — Hors les murs @Seoul", sub:"Seoul National University × Arts Korea Lab", venue:"서울대학교 관악캠퍼스 & 아트코리아랩", cat:"contemporary", role:"", img:"IMG_3864", check:1 },
  { date:"2024-11-04", title:"SNU JIVE 가을 기획공연", en:"SNU JIVE Autumn Concert", sub:"서울대 중앙재즈동아리 자이브", venue:"나음아트홀", venueEn:"Naeum Art Hall", cat:"jazz", role:"Conductor", img:"IMG_3878", cv:1 },
  { date:"2024-11-03", title:"서울 심포닉 윈드 오케스트라 제4회 정기연주회", en:"Seoul Symphonic Wind Orchestra — 4th Regular Concert", sub:"Amazing Grace", venue:"예술의전당 콘서트홀", venueEn:"Seoul Arts Center Concert Hall", cat:"orchestra", role:"", img:"IMG_3927", cv:1 },
  { date:"2024-10-31", title:"SNU Philharmonic Orchestra", sub:"R. Strauss · C. M. v. Weber · M. Ravel", venue:"서울대학교 음악대학 49동 콘서트홀", cat:"orchestra", role:"", img:"IMG_3866", school:1 },
  { date:"2024-10-29", title:"군포 프렌즈 합창단 제16회 정기연주회 〈Te Deum〉", en:"Gunpo Friends Choir — 16th Regular Concert “Te Deum”", sub:"A. Dvořák · W. A. Mozart", venue:"군포문화예술회관 수리홀", venueEn:"Gunpo Arts Center", cat:"ensemble", role:"", img:"IMG_3900", cv:1 },
  { date:"2024-10-25", end:"2024-11-02", title:"푸치니 서거 100주년 기념 Puccini Opera Festival", sub:"Manon Lescaut · La Bohème · Tosca · Madama Butterfly · Il Trittico", venue:"서울대학교 음악대학 49동 예술관 콘서트홀", cat:"opera", role:"", img:"IMG_3865", school:1 },
  { date:"2024-10-10", title:"SNU Symphony Orchestra 정기연주회", sub:"지휘 장윤성", venue:"롯데콘서트홀", cat:"orchestra", role:"", img:"IMG_3863", school:1 },
  { date:"2024-10-10", title:"코랄 TGY 13주년 기념 음악회 — A Night of Romantic Music", sub:"F. Mendelssohn · 김효근", venue:"영산아트홀", cat:"ensemble", role:"", img:"IMG_3905" },
  { date:"2024-09-12", title:"스마일오케스트라 힐링포르테 11기 정기연주회", en:"Smile Orchestra “Healing Forte” — 11th Regular Concert", sub:"", venue:"과천문화회관 대극장", venueEn:"Gwacheon Civic Center", cat:"orchestra", role:"", cv:1 },
  { date:"2024-09-08", title:"경희대학교 한의과대학 오케스트라 〈선음〉 20주년 기념 연주회", en:"Kyung Hee Univ. College of Korean Medicine Orchestra “Suneum” — 20th Anniversary", sub:"Sibelius · Rachmaninoff · Dvořák", venue:"구리아트홀 코스모스대극장", venueEn:"Guri Art Hall", cat:"orchestra", role:"", img:"IMG_3901", cv:1 },
  { date:"2024-08-23", time:"19:00", title:"장르는 PANZY", en:"“Genre: PANZY”", sub:"", venue:"공상온도, 마포", venueEn:"Gongsang Ondo, Mapo, Seoul", cat:"jazz", role:"Drums", img:"panzy-2024", cv:1 },
  { date:"2024-08-16", end:"2024-08-17", title:"2024 경기뮤직 ON 〈My Collection〉", en:"Gyeonggi Music ON 2024 “My Collection”", sub:"여름, 밤, 해변 — with JIVE", venue:"안산 방아머리해변", venueEn:"Bangameori Beach, Ansan", cat:"jazz", role:"", img:"IMG_3902", cv:1 },
  { date:"2024-08-02", title:"도봉청소년오케스트라 — 한 여름 밤의 Music Festival “열여섯 번째”", en:"Dobong Youth Orchestra — Midsummer Night Music Festival No. 16", sub:"Suppé · Mozart · Kreisler · Krommer · Viotti", venue:"도봉구민회관 하모니홀", venueEn:"Harmony Hall, Dobong-gu Community Center", cat:"orchestra", role:"", img:"dobong-yo-2024-08", cv:1 },
  { date:"2024-07-02", title:"SNU JIVE 홈커밍 공연", en:"SNU JIVE Homecoming Concert", sub:"서울대학교 중앙재즈동아리 자이브", venue:"사당 entry55", venueEn:"entry55, Sadang", cat:"jazz", role:"", img:"IMG_3879", cv:1 },
  { date:"2024-06-29", title:"아트밸리 아산 제1회 오페라 축제 — 〈사랑의 묘약〉", en:"Art Valley Asan 1st Opera Festival — “L’elisir d’amore” (New Seoul Philharmonic)", sub:"뉴서울필하모닉 오케스트라 · G. Donizetti", venue:"아산 경찰인재개발원 차일혁홀", venueEn:"Asan", cat:"opera", role:"", img:"IMG_3928", cv:1 },
  { date:"2024-06-22", title:"아트밸리 아산 제1회 오페라 축제 — 〈잔니 스키키〉", en:"Art Valley Asan 1st Opera Festival — “Gianni Schicchi” (New Seoul Philharmonic)", sub:"뉴서울필하모닉 오케스트라 · G. Puccini", venue:"아산 경찰인재개발원 차일혁홀", venueEn:"Asan", cat:"opera", role:"", img:"IMG_3931", cv:1 },
  { date:"2024-06-06", time:"19:00", title:"미음미음 × 기숙사삼거리 제1회 연합공연", en:"Mieum Mieum × Gisuksa Samgeori — 1st Joint Concert", sub:"밴드 공연 — 미음미음", subEn:"Band concert — with Mieum Mieum", venue:"합정 라디오가가", venueEn:"Radio Gaga, Hapjeong", cat:"jazz", role:"Drums", img:"mieum-2024", pages:["mieum-2024-p2"], cv:1 },
  { date:"2024-06-02", time:"18:30", title:"2024 유교 인문학 콘서트", en:"2024 Confucian Humanities Concert", sub:"델아트필하모닉오케스트라 · 하남소년소녀국악단", venue:"광주향교(하남) 경관광장", venueEn:"Gwangju Hyanggyo, Hanam", cat:"orchestra", role:"", img:"yugyo-concert-2024", pages:["yugyo-concert-2024-p2"], cv:1 },
  { date:"2024-06-01", title:"SNU Philharmonic Orchestra — 협주곡의 밤", sub:"SNU MUSIC", venue:"서울대학교 음악대학 예술관(49동) 콘서트홀", cat:"orchestra", role:"", img:"IMG_3862", school:1 },
  { date:"2024-05-31", title:"국경없는 오케스트라 — 탈북민 청소년과 합주", en:"Orchestra Without Borders — with North Korean defector youth", sub:"북한이탈주민 하나원 마음쉼터 개소식", venue:"하나원", venueEn:"Hanawon", cat:"orchestra", role:"", cv:1 },
  { date:"2024-05-29", title:"SNU 심포니 오케스트라 정기연주회", sub:"J. Brahms · G. Mahler", venue:"서울대학교 문화관 대강당", cat:"orchestra", role:"", img:"IMG_3861", school:1 },
  { date:"2024-05-25", time:"15:00", title:"스누포 정기연주회 — 차이코프스키 〈비창〉", en:"SNUPO Regular Concert — Tchaikovsky Symphony No. 6", sub:"차이코프스키 우울한 세레나데 · 교향곡 제6번 〈비창〉", venue:"과천시민회관 대극장", venueEn:"Gwacheon Civic Center", cat:"orchestra", role:"", img:"snupo-2024-05", cv:1 },
  { date:"2024-05-25", title:"서울대학교 의과대학 〈HACKING MEDICINE〉 행사 공연", en:"SNU College of Medicine “Hacking Medicine” — Performance", sub:"", venue:"서울대학교", venueEn:"Seoul National University", cat:"ensemble", role:"", cv:1 },
  { date:"2024-05-24", title:"SNU Wind Ensemble Concert", sub:"M. Ravel · A. Márquez · A. Reed", venue:"서울대학교 음악대학 49동 콘서트홀", cat:"orchestra", role:"", img:"IMG_3860", school:1 },
  { date:"2024-05-09", title:"SNU JIVE 5월 기획공연", en:"SNU JIVE May Concert", sub:"서울대 재즈 동아리 자이브", venue:"서울대학교 문화관 중강당", venueEn:"SNU Cultural Center", cat:"jazz", role:"", img:"IMG_3881", alt:["IMG_3880"], cv:1 },
  { date:"2024-05-04", title:"협주곡의 밤 — SNU Symphony Orchestra", sub:"Salieri · Mozart · Bruch", venue:"서울대학교 음악대학 콘서트홀", cat:"orchestra", role:"", img:"IMG_3859", school:1 },
  { date:"2024-05-02", title:"SNU Philharmonic Orchestra", sub:"Dvořák · Spohr · Elgar", venue:"서울대학교 문화관 대강당", cat:"orchestra", role:"", img:"IMG_3858", school:1 },
  { date:"2024-04-26", title:"SNU Symphonic Band 2024 봄 정기연주회", sub:"Kim · Jolivet · Varèse · Takemitsu · Schönberg · Andriessen · Adams", venue:"서울대학교 음악대학 49동 콘서트홀", cat:"orchestra", role:"", img:"IMG_3857", school:1 },
  { date:"2024-04-17", title:"서울대학교 방송 SUB 〈내가 미치도록 사랑한 취미〉 출연", en:"Featured on SNU Broadcasting (SUB)", sub:"Media", venue:"SUB 서울대학교 방송국", venueEn:"SUB, Seoul National University", cat:"ensemble", role:"Featured", cv:1 },
  { date:"2024-04-14", title:"성북구 교회연합회 부활절 찬양제", en:"Seongbuk Church Association Easter Concert", sub:"", venue:"맑은샘 광천교회", venueEn:"Gwangcheon Church", cat:"ensemble", role:"", cv:1 },
  { date:"2024-03-29", end:"2024-04-02", title:"영등포 여의도 봄꽃축제 — 오프닝 무대", en:"Yeongdeungpo Yeouido Spring Flower Festival — Opening Stage", sub:"with 볼런티어 오케스트라", venue:"여의서로 국회 뒤편", venueEn:"Yeouiseo-ro, Yeouido", cat:"orchestra", role:"", img:"yeouido-spring-2024", cv:1 },
  { date:"2024-01-05", title:"SNU JIVE × YONSEI SOWHAT 연합공연", en:"SNU JIVE × Yonsei SOWHAT Joint Concert", sub:"", venue:"홍대 플렉스라운지", venueEn:"Flex Lounge, Hongdae", cat:"jazz", role:"", img:"jive-sowhat-2024", cv:1 },
  // ── 2023 ─────────────────────────────────────────────
  { date:"2023-12-29", title:"도봉청소년오케스트라 2023 송년음악회", en:"Dobong Youth Orchestra — 2023 Year-End Concert", sub:"Mozart · Rodgers · Sarasate · Bach", venue:"도봉구민회관 하모니홀", venueEn:"Harmony Hall, Dobong-gu Community Center", cat:"orchestra", role:"", img:"dobong-yo-2023-12", cv:1 },
  { date:"2023-12-27", title:"SNU JIVE 겨울 정기공연", en:"SNU JIVE Winter Concert", sub:"Wednesday Jazz Night", venue:"종로 팡타개라지", venueEn:"Panta Garage, Jongno", cat:"jazz", role:"", img:"IMG_3882", cv:1 },
  { date:"2023-11-30", title:"SNU Philharmonic Orchestra 정기연주회", sub:"Dvořák · Debussy · R. Strauss · Rimsky-Korsakov · Tchaikovsky", venue:"서울대학교 문화관 대강당", cat:"orchestra", role:"", img:"IMG_3856", school:1 },
  { date:"2023-11-29", title:"SNU Symphony Orchestra", sub:"A. Vivaldi · J. Haydn · W. A. Mozart", venue:"서울대학교 문화관 대강당", cat:"orchestra", role:"", img:"IMG_3855", school:1 },
  { date:"2023-11-28", title:"SNU Wind Ensemble", sub:"Copland · Gershwin · Shaw · Bernstein", venue:"서울대학교 73동 문화관 대강당", cat:"orchestra", role:"", img:"IMG_3854", school:1 },
  { date:"2023-11-20", title:"SNU Symphony Orchestra", sub:"Verdi · Mozart · Offenbach · Liszt · Wagner · Gounod · Saint-Saëns", venue:"서울대학교 문화관 대강당", cat:"orchestra", role:"", img:"IMG_3853", school:1 },
  { date:"2023-11-11", title:"서울대학교 인문대 AFP 송년회 공연", en:"SNU College of Humanities AFP — Year-end Concert", sub:"", venue:"서울대학교", venueEn:"Seoul National University", cat:"jazz", role:"", cv:1 },
  { date:"2023-11-03", title:"SNU JIVE 가을 기획공연", en:"SNU JIVE Autumn Concert", sub:"", venue:"낙성대 롤링락 70s", venueEn:"Rolling Rock 70s, Nakseongdae", cat:"jazz", role:"", cv:1 },
  { date:"2023-11-02", end:"2023-11-04", title:"제33회 서울대학교 음악대학 정기 오페라 — 모차르트 〈후궁으로부터의 도주〉", sub:"W. A. Mozart — Die Entführung aus dem Serail", venue:"서울대학교 문화관 대강당", cat:"opera", role:"", img:"IMG_3852", school:1 },
  { date:"2023-09-10", title:"HYPERSONIC FEST 2023 — Hong Kong", en:"HYPERSONIC FEST 2023, Hong Kong", sub:"Hong Kong", venue:"九龍灣展貿中心 Rotunda 2, Hong Kong", venueEn:"KITEC Rotunda 2, Hong Kong", cat:"ensemble", role:"", img:"IMG_3912", alt:["IMG_3911"], cv:1 },
  { date:"2023-09-01", title:"SNUPO 제61회 정기연주회", sub:"Weber · Tchaikovsky · Dvořák", venue:"서울대학교 문화관 대강당", cat:"orchestra", role:"", img:"IMG_3903" },
  { date:"2023-08-19", title:"SUMMER WIND with 김솔다니엘", en:"SUMMER WIND with Daniel Sol Kim", sub:"R. Strauss · A. Dvořák · F. Gulda — 엔하모니필하모닉오케스트라", venue:"구로아트밸리 예술극장", venueEn:"Guro Art Valley Theater", cat:"orchestra", role:"", img:"summer-wind-2023", cv:1 },
  { date:"2023-07-24", title:"Jayson Chan 기획공연 〈자아상〉", sub:"陳曉智", venue:"홍대 벨로주", cat:"ensemble", role:"", img:"IMG_2602" },
  { date:"2023-06-14", title:"SNU Symphony Orchestra — Beethoven Symphony", sub:"No. 2, Op. 36 · No. 5, Op. 67", venue:"서울대학교 문화관 대강당", cat:"orchestra", role:"", img:"IMG_3851", school:1 },
  { date:"2023-06-09", time:"19:00", title:"ENHARMONY 실내악 시리즈 III — Claude Bolling", en:"ENHARMONY Chamber Music Series III — Claude Bolling", sub:"Sonata for Two Pianists No. 1 · Suite for Flute No. 1", venue:"서울대학교 49동 콘서트홀", venueEn:"SNU Concert Hall (Bldg. 49)", cat:"jazz", role:"Percussion", img:"bolling-2023", pages:["bolling-2023-p2"], cv:1 },
  { date:"2023-05-31", title:"SNU Symphony Orchestra", sub:"J. Strauss Jr. · J. Sibelius · P. I. Tchaikovsky", venue:"서울대학교 문화관 대강당", cat:"orchestra", role:"", img:"IMG_3848", school:1 },
  { date:"2023-05-30", title:"SNU Wind Ensemble — Strauss & Mozart", sub:"2023 Spring SNU Wind Ensemble Concert", venue:"서울대학교 73동 문화관 대강당", cat:"orchestra", role:"", img:"IMG_3850", school:1 },
  { date:"2023-05-26", title:"SNU Symphonic Band Concert", sub:"Weill · Rautavaara · Hindemith", venue:"서울대학교 73동 문화관 대강당", cat:"orchestra", role:"", img:"IMG_3849", school:1 },
  { date:"2023-05-13", title:"TGY 오케스트라 — 코믹 오페라 〈사랑의 묘약〉", en:"TGY Orchestra — Comic Opera “L’elisir d’amore”", sub:"G. Donizetti", venue:"양산문화예술회관 대공연장", venueEn:"Yangsan Arts Center", cat:"opera", role:"", img:"IMG_3910", cv:1 },
  { date:"2023-05-04", title:"SNU JIVE 5월 기획공연 — Let’s JIVE!", en:"SNU JIVE May Concert “Let’s JIVE!”", sub:"If you have a spare time, why don’t you jazz", venue:"서울대학교 문화관 중강당", venueEn:"SNU Cultural Center", cat:"jazz", role:"", img:"IMG_3883", cv:1 },
  { date:"2023-04-08", title:"스누포 브람스 프로젝트 연주회", en:"SNUPO Brahms Project", sub:"", venue:"과천시민회관 대극장", venueEn:"Gwacheon Civic Center", cat:"orchestra", role:"", cv:1 },
  { date:"2023-04-07", title:"SNU Percussion Ensemble 정기연주회", en:"SNU Percussion Ensemble (SNUP) — Annual Concert", sub:"Akiho · Glass (arr. 윤완) 외", venue:"서울대학교 음악대학 49동 콘서트홀", venueEn:"SNU College of Music", cat:"contemporary", role:"Percussion · Arranger (Glass “Opening”)", img:"IMG_3847", alt:["IMG_3937"], cv:1 },
  { date:"2023-03-02", title:"SNUPO 제60회 정기연주회", sub:"J. Strauss II · A. Borodin · H. Berlioz", venue:"서울대학교 문화관 대강당", cat:"orchestra", role:"", img:"IMG_3904", check:1 },
  { date:"2023-01-13", title:"SNU JIVE 겨울 정기공연", en:"SNU JIVE Winter Concert", sub:"서울대 재즈동아리", venue:"역삼 앰플라운지", venueEn:"Ample Lounge, Yeoksam", cat:"jazz", role:"", img:"IMG_3884", cv:1 },
  // ── 2022 ─────────────────────────────────────────────
  { date:"2022-12-24", title:"Cinema Christmas Symphony — with Pageturner Orchestra", en:"Cinema Christmas Symphony — Pageturner Orchestra", sub:"크리스마스 영화음악 콘서트", venue:"마포아트센터 아트홀맥", venueEn:"Mapo Art Center", cat:"orchestra", role:"Guest percussion", img:"IMG_3914", cv:1 },
  { date:"2022-11-19", title:"SNUGO 제8회 정기연주회 — Rachmaninoff", en:"SNUGO 8th Regular Concert — Rachmaninoff", sub:"Rhapsody on a Theme of Paganini · Symphony No. 2", venue:"서울대학교 문화관 대강당", venueEn:"SNU Cultural Center", cat:"orchestra", role:"", img:"IMG_3918", cv:1 },
  { date:"2022-11-15", title:"2022 삶과 나눔 콘서트", en:"“Life & Sharing” Charity Concert 2022", sub:"HK와 함께하는 행복나무플러스 · 보호종료아동 장학기금 마련 자선연주회", venue:"롯데콘서트홀", venueEn:"Lotte Concert Hall", cat:"orchestra", role:"", img:"IMG_3915", cv:1 },
  { date:"2022-11-06", title:"한국교사오케스트라 제8회 정기연주회", en:"Korea Teachers Orchestra — 8th Regular Concert", sub:"", venue:"성남아트센터 콘서트홀", venueEn:"Seongnam Arts Center", cat:"orchestra", role:"", cv:1 },
  { date:"2022-11-02", title:"코랄 TGY & TGY 심포니 오케스트라 10주년 기념 연주회", sub:"M.-A. Charpentier — Te Deum", venue:"영산아트홀", cat:"ensemble", role:"", img:"IMG_3906" },
  { date:"2022-10-14", title:"부천필하모닉오케스트라 〈세계의 음악여행 — 미국과 영국〉", en:"Bucheon Philharmonic — “Musical Journey: USA & UK”", sub:"해설음악회 V · 지휘 윤한결 · 해설 유정우 — Mendelssohn · Elgar · Ives · Gershwin", venue:"부천시민회관 대공연장", venueEn:"Bucheon Citizens’ Hall", cat:"orchestra", role:"Guest percussion", img:"bucheon-phil-2022-10", cv:1 },
  { date:"2022-09-13", title:"서울대학교 음악대학 가을콘서트", sub:"스승과 제자가 함께 전하는 화합의 메세지", venue:"예술의전당 콘서트홀", cat:"orchestra", role:"", img:"IMG_3846", school:1 },
  { date:"2022-08-25", title:"서울윈드오케스트라 게임음악 콘서트", en:"Seoul Wind Orchestra — Game Music Concert", sub:"", venue:"청양문화예술회관 대공연장", venueEn:"Cheongyang Arts Center", cat:"orchestra", role:"", img:"IMG_3917", cv:1 },
  { date:"2022-08-14", title:"제18회 제천국제음악영화제 — 프라임필하모닉오케스트라", en:"18th Jecheon International Music & Film Festival — with Prime Philharmonic Orchestra", sub:"Outdoor festival concert", venue:"제천비행장", venueEn:"Jecheon Airfield", cat:"orchestra", role:"Guest percussion", img:"jimff-2022", cv:1 },
  { date:"2022-08-13", title:"SNU JIVE 홈커밍 공연", en:"SNU JIVE Homecoming Concert", sub:"", venue:"논현동 그루브", venueEn:"Groove, Nonhyeon", cat:"jazz", role:"", img:"IMG_3885", cv:1 },
  { date:"2022-07-15", title:"부천필하모닉 BIFAN 개최기념 영화음악 콘서트 〈더 영화같은〉", en:"Bucheon Philharmonic — BIFAN Film Music Concert", sub:"부천필하모닉오케스트라", venue:"부천시민회관 대공연장", venueEn:"Bucheon Citizens’ Hall", cat:"orchestra", role:"Guest percussion", img:"IMG_3913", cv:1 },
  { date:"2022-05-06", end:"2022-05-08", title:"2022 대한민국 오페라 페스티벌 — 오페레타 〈메리 위도우〉", en:"Korea Opera Festival 2022 — Operetta “The Merry Widow”", sub:"F. Lehár", venue:"예술의전당 오페라극장", venueEn:"Seoul Arts Center Opera House", cat:"opera", role:"", img:"IMG_0400", cv:1 },
  { date:"2022-05-05", title:"Concert for Ukraine", sub:"#Stay with Ukraine #Peace for Ukraine", venue:"서울대학교 음악대학 49동 콘서트홀", cat:"ensemble", role:"", img:"IMG_3845" },
  { date:"2022-04-08", title:"SNU Percussion Ensemble 정기연주회", en:"SNU Percussion Ensemble (SNUP) — Annual Concert", sub:"Burritt · Kotche · Snowden · Živković", venue:"서울대학교 73동 문화관 대강당", venueEn:"SNU Cultural Center", cat:"contemporary", role:"Percussion", img:"IMG_3872", cv:1 },
  { date:"2022-01-10", title:"Korean Trombone Choir와 함께하는 신년음악회", en:"New Year Concert with Korean Trombone Choir", sub:"", venue:"광림아트센터 장천홀", venueEn:"Kwanglim Arts Center", cat:"ensemble", role:"", img:"IMG_0399", cv:1 },
  // ── 2021 & earlier ───────────────────────────────────
  { date:"2021-12-28", title:"SNU JIVE 제25회 겨울 정기공연", en:"SNU JIVE 25th Winter Concert", sub:"서울대학교 중앙 재즈동아리", venue:"서울대학교 문화관 중강당", venueEn:"SNU Cultural Center", cat:"jazz", role:"", img:"IMG_3886", cv:1 },
  { date:"2021-11-29", title:"대관령음악제 〈4色 콘서트〉 in 삼척 — 하모니스트 박종성의 오케스트라 프로젝트", en:"“Four Colors Concert” in Samcheok — Harmonist Park Jongseong’s Orchestra Project", sub:"화합", venue:"삼척문화예술회관 대공연장", venueEn:"Samcheok Arts Center", cat:"orchestra", role:"", img:"IMG_3922", cv:1 },
  { date:"2021-10-27", end:"2021-10-30", title:"제32회 서울대학교 음악대학 정기 오페라 — 오펜바흐 〈호프만의 이야기〉", sub:"J. Offenbach — Les Contes d’Hoffmann", venue:"서울대학교 문화관 대강당", cat:"opera", role:"", img:"IMG_3844", school:1 },
  { date:"2021-01-30", title:"JIVE! — Sweet Jazz with Sweet Jive", sub:"Live-streaming on YouTube", venue:"Online", cat:"jazz", role:"", img:"IMG_3887" },
];

WY.categories = [
  { id:"all",          ko:"전체",               en:"All" },
  { id:"orchestra",    ko:"오케스트라·윈드",     en:"Orchestra & Wind" },
  { id:"jazz",         ko:"재즈·빅밴드",         en:"Jazz & Big Band" },
  { id:"contemporary", ko:"타악·현대음악·독주",   en:"Percussion · New Music · Solo" },
  { id:"opera",        ko:"오페라",             en:"Opera" },
  { id:"ensemble",     ko:"합창·협업·페스티벌",   en:"Choir · Collab · Festival" },
];

/* Upcoming — every future-dated performance appears automatically. Extra undated items: */
WY.upcomingExtra = [];

/* ---------- Compositions & arrangements (audio players) ---------- */
WY.compositions = [
  { id:"kaida", kind:"comp", year:"2025", title:"Kaida", sub:"Composition — Wan Yoon",
    inst:{ko:"타블라 · 일렉트릭 기타 · 바이올린 · 플루트 4중주", en:"Quartet for tabla, electric guitar, violin and flute"},
    note:{ko:"작곡포럼 실황 녹음 (11.25)", en:"Live recording — Composition Forum (Nov 25)"},
    audio:"assets/audio/kaida.mp3", peaks:"kaida", dur:298 },
  { id:"opening", kind:"arr", year:"2023", title:"Opening", sub:"Philip Glass — arr. Wan Yoon",
    inst:{ko:"타악기 4중주 편곡", en:"Arranged for percussion quartet"},
    note:{ko:"SNU Percussion Ensemble 초연 · 라이브 실황", en:"Premiered by SNU Percussion Ensemble · live recording"},
    audio:"assets/audio/opening-glass.mp3", peaks:"opening", dur:484, youtube:"jrXKsCUwBdE" },
];

/* ---------- Performed repertoire: own media ---------- */
WY.recordings = [
  { id:"zigzag", type:"video", title:"Zigzag for Speaking Percussionist", by:{ko:"홍상현 (SangHyun Hong)", en:"SangHyun Hong"},
    note:{ko:"타악기 솔로 · STUDIO2021 작곡 연주회 · 서울대학교 콘서트홀 · 2026.07.06", en:"Percussion solo · STUDIO2021 Composition Concert · SNU Concert Hall · 6 Jul 2026"},
    src:"assets/video/zigzag.mp4", poster:"assets/video/zigzag-poster.webp", dur:497 },
  { id:"times", type:"youtube", title:"Times Like These", by:{ko:"Makoto Ozone", en:"Makoto Ozone"},
    note:{ko:"비브라폰·피아노 듀오 · Gary Burton & Makoto Ozone 버전", en:"Vibraphone and piano duo · after the Gary Burton & Makoto Ozone version"},
    youtube:"NUyD17Wtznw", poster:"assets/video/times-like-these-poster.webp", dur:396 },
  { id:"etude", type:"audio", title:"Etude in e minor", by:{ko:"Pius Cheung", en:"Pius Cheung"},
    note:{ko:"마림바 솔로", en:"Marimba solo"}, src:"assets/audio/etude-e-minor.mp3", peaks:"etude", dur:229 },
];

/* ---------- YouTube — SNU Percussion (SNUP) channel, credits include Wan Yoon ---------- */
WY.youtube = [
  { id:"jrXKsCUwBdE", year:"2023", title:"Opening", by:"Philip Glass (arr. Wan Yoon)", note:"SNUP 2023 · Percussion quartet" },
  { id:"9BUDJC-FKLI", year:"2023", title:"to wALk Or ruN in wEst harlem", by:"Andy Akiho", note:"SNUP 2023 · Ensemble" },
  { id:"8d8s9OL2cnc", year:"2022", title:"O Grande Amor", by:"A. C. Jobim — Gary Burton version", note:"Solo" },
  { id:"z5mbYGavJQM", year:"2022", title:"Hymn to Freedom", by:"Oscar Peterson (arr. Ed Saindon)", note:"Solo · SNUP 2022" },
  { id:"SMM8izHac_c", year:"2022", title:"MAG7", by:"Michael Burritt", note:"SNUP 2022 · Septet" },
  { id:"Kgg1Jt9-M80", year:"2022", title:"Uneven Souls", by:"Nebojša Jovan Živković", note:"SNUP 2022 · Quintet" },
  { id:"hqFd9A1mK8o", year:"2022", title:"Wild Sound", by:"Glenn Kotche", note:"SNUP 2022 · Quartet" },
  { id:"23gwx2E0UdM", year:"2022", title:"Van Gogh from Space", by:"Steven Snowden", note:"SNUP 2022 · Trio" },
  { id:"8uTRjhe1-SM", year:"2020", title:"Verano Porteño", by:"A. Piazzolla (arr. Pius Cheung)", note:"Solo marimba" },
];
WY.youtubeChannel = "https://www.youtube.com/@snup1185/videos";

/* Research & technology projects */
WY.works = [
  { id:"touchdesigner", year:"2026—", title:"TouchDesigner Studies", tag:"Real-time Visuals · Interaction",
    ko:"TouchDesigner로 소리와 움직임, 센서 입력을 실시간 영상과 인터랙션으로 연결하는 연구. 여의도 미디어아트랩 TouchDesigner 입문 및 센서 과정(인터랙션·심화)과 Max↔TouchDesigner 연동 워크숍을 거치며 기초부터 쌓아 가고 있다. 스터디 결과물 아카이브 업데이트 예정.",
    en:"Studies in TouchDesigner — linking sound, movement and sensor input to real-time image and interaction. Built up step by step through the Yeouido Media Art Lab courses (intro, sensors, interaction, advanced) and a Max ↔ TouchDesigner workshop. Study archive coming soon.",
    stack:["TouchDesigner","TOP · CHOP · SOP","Sensors","Max ↔ TD"], status:"Ongoing", visual:"td" },
  { id:"max", year:"—", title:"Max/MSP Studies", tag:"Signal Processing · Interaction",
    ko:"음악적 아이디어를 신호처리와 인터랙션으로 구현하는 Max/MSP 패치 연구. 작품 및 패치 아카이브 업데이트 예정.",
    en:"Ongoing Max/MSP patches that implement musical ideas as signal processing and interaction. Patch archive coming soon.",
    stack:["Max/MSP","MSP","Jitter"], status:"Update soon", visual:"max" },
  { id:"resonance", year:"2026", title:"Resonance — this website", tag:"WebGL · Web Audio",
    ko:"이 웹사이트 자체가 하나의 작업이다. 첫 화면은 클라드니(Chladni) 판의 진동 모드를 입자로 시뮬레이션하고, Sound Lab의 비브라폰은 실제 음판의 배음비(1:4:10)를 이용한 모달 합성으로 소리를 만든다.",
    en:"The site itself is a piece: the landing plate simulates Chladni vibration modes with sand-like particles, and the Sound Lab vibraphone is built from modal synthesis using real bar partial ratios (1 : 4 : 10).",
    stack:["Canvas","WebGL","Web Audio API"], status:"Live", visual:"chladni" },
];

WY.interests = [
  { en:"Audio Signal Processing (DSP)", ko:"오디오 신호처리 (DSP)" },
  { en:"Acoustics", ko:"음향학" },
  { en:"Music AI — analysis & generation of audio · MIDI · score", ko:"음악 AI — 오디오·MIDI·악보 분석과 생성" },
  { en:"Spatial & Immersive Audio", ko:"공간 음향 · 이머시브 오디오" },
  { en:"Interactive Music Systems", ko:"인터랙티브 음악 시스템" },
  { en:"Audio Software & Hardware", ko:"오디오 소프트웨어 · 하드웨어 개발" },
  { en:"Game Audio & Sound Design", ko:"게임 오디오 · 사운드 디자인" },
];

WY.awards = [
  { year:"", ko:"Southern California Marimba (SCM) International Artist Competition, Scholastic Solo 부문 1위", en:"1st Prize, Scholastic Solo — Southern California Marimba International Artist Competition (USA)" },
  { year:"", ko:"우현 콩쿠르 1위", en:"1st Prize, Woohyun Concours" },
  { year:"", ko:"계원예술고등학교 콩쿠르 1위", en:"1st Prize, Kaywon Arts High School Concours" },
  { year:"", ko:"삼육대학교 콩쿠르 2위", en:"2nd Prize, Sahmyook University Concours" },
  { year:"", ko:"서울대학교 관악콩쿠르 3위 (1·2위 없음)", en:"3rd Prize (no 1st or 2nd awarded), SNU Wind & Percussion Concours" },
  { year:"", ko:"서울대학교 성적 우수 장학생", en:"Academic Excellence Scholarship, Seoul National University" },
  { year:"", ko:"경기도의회 표창 — 지역 예술활동 및 지역 문화발전 공로", en:"Commendation, Gyeonggi Provincial Council — for contributions to regional arts and culture" },
];

/* CV-only blocks */
WY.cv = {
  highlights:[
    { ko:"부천필하모닉오케스트라 객원 연주", en:"Guest percussionist, Bucheon Philharmonic Orchestra" },
    { ko:"프라임필하모닉오케스트라 객원 연주", en:"Guest percussionist, Prime Philharmonic Orchestra" },
    { ko:"홍콩 HYPERSONIC FEST 연주 (2023), sideCHAIN & FRIENDS 홍콩 공연 (2025)", en:"Performed at HYPERSONIC FEST, Hong Kong (2023) and sideCHAIN & FRIENDS, Hong Kong (2025)" },
    { ko:"서울대학교 중앙재즈동아리 JIVE Big Band 편곡 및 지휘", en:"Arranger & conductor, SNU JIVE Big Band" },
    { ko:"Yoon Wan Quartet 리더 (비브라폰), 다수 재즈 긱 활동 (비브라폰·드럼)", en:"Leader of the Yoon Wan Quartet (vibraphone); extensive jazz gigs on vibraphone and drums" },
    { ko:"현대음악·작곡발표 연주 — 작곡가 이철 〈In-Between〉(2026), STUDIO2021 〈Zigzag for Speaking Percussionist〉 독주(2026), SNU Ensemble Academy(2025), SEM 〈PRISM〉(2024)", en:"Contemporary music — Chul Lee “In-Between” (2026), solo in “Zigzag for Speaking Percussionist”, STUDIO2021 (2026), SNU Ensemble Academy (2025), SEM “PRISM” (2024)" },
    { ko:"J’s Wing 앨범 발매 참여", en:"Album release — J’s Wing" },
    { ko:"오케스트라 및 오페라, 윈드앙상블, 현대음악, 작곡발표 등 다수 연주", en:"Numerous orchestra, opera, wind ensemble, contemporary music and composition-premiere performances" },
  ],
  activities:[
    { year:"2020—", ko:"서울대학교 중앙재즈동아리 JIVE 활동 (2020.03–현재) — 2022년 2학기 부회장, 2023년 1학기 회장, 빅밴드 편곡·지휘", en:"SNU Jazz Club JIVE (Mar 2020–present) — Vice President (Fall 2022), President (Spring 2023); big band arranger & conductor" },
    { year:"2021", ko:"서울대학교 × 시흥시 음악멘토링 사업 멘토 (3월–12월)", en:"Mentor, SNU × Siheung City Music Mentoring Program (Mar–Dec)" },
    { year:"2024", ko:"서울대학교 방송 SUB 〈내가 미치도록 사랑한 취미〉 출연", en:"Featured on SNU Broadcasting (SUB)" },
    { year:"2024", ko:"서울대학교 중앙동아리 SCSC 활동 (2학기)", en:"Member, SCSC — SNU central club (Fall 2024)" },
  ],
  training:[
    { year:"2026", ko:"서울대학교 AI 교육 과정 프로그램 (4기) 수료 — 서울대학교 인문대학 인문정보연구소 (05.16)", en:"SNU AI Education Program (4th cohort), Institute for Humanities Information, College of Humanities, SNU — completed 16 May" },
    { year:"2026", ko:"여의도 미디어아트랩 TouchDesigner 입문 및 센서 과정 (인터랙션·심화) 워크숍", en:"TouchDesigner intro & sensor courses (interaction, advanced), Yeouido Media Art Lab" },
    { year:"2026", ko:"〈Workshop #028 Max to TD, TD to Max — 인터랙션 연구 및 실험〉 워크숍 (02.08)", en:"Workshop #028 “Max to TD, TD to Max — interaction research & experiments” (8 Feb)" },
    { year:"2025", ko:"2025 콘텐츠 스텝업 — 몰입형 사운드 아카데미: 공간음향 전문가 과정 수료 (한국콘텐츠진흥원 주관 · AUDIOGUY, 07.07–08.25)", en:"Content Step-Up 2025 — Immersive Sound Academy: Spatial Audio Specialist Course, Korea Creative Content Agency × AUDIOGUY (7 Jul–25 Aug)" },
    { year:"2025", ko:"레코드팩토리 사운드디자이너 코스 수료 (180시간, 05.30)", en:"Sound Designer Course (180 hrs), Record Factory — completed 30 May" },
    { year:"2025", ko:"2025 KOBA 세미나 수료 (한국음향예술인협회 주관, 05.22) — AI 시대 사운드 디자인의 창의성, 라이브 콘텐츠 믹스 테크닉, 밴드 사운드 메이킹, 대중음악 믹싱의 명료도·공간감·레벨", en:"KOBA 2025 seminars, Korea Association of Sound Artists (22 May) — creativity in sound design in the AI era, live-content mixing, band sound-making, clarity, space and level in pop mixing" },
    { year:"2025", ko:"서울대학교 융합과학기술대학원 음악오디오연구실(MARG) 인턴 — 2024학년도 동계 융합연구프로그램 수료 (2025.01.02–02.28)", en:"Intern, Music & Audio Research Group (MARG), Graduate School of Convergence Science and Technology, SNU — Winter Convergence Research Program (2 Jan–28 Feb 2025)" },
    { year:"2024", ko:"창업런치콘서트 세미나 참석", en:"Startup Lunch Concert seminar" },
  ],

  credentials:[
    { ko:"Avid Pro Tools Specialist 공인 자격", en:"Avid Pro Tools Specialist (certified)" },
    { ko:"예술인 활동증명 (한국예술인복지재단)", en:"Certified professional artist, Korean Artists Welfare Foundation" },
  ],
  coursework:{ ko:"음악 프로덕션 & 엔지니어링, 멀티미디어 음악, 음향학, 전자음악, Max/MSP 관련 과목 이수 · Dolby Atmos 믹싱 이론 학습",
               en:"Music Production & Engineering, Multimedia Music, Acoustics, Electronic Music, Max/MSP · self-study in Dolby Atmos mixing" },
  skills:"Pro Tools · Ableton Live · Max/MSP · TouchDesigner · Dorico · Dolby Atmos",
};

WY.gallery = [
  "7090775","IMG_1509","IMG_6674","IMG_3426","IMG_3379","IMG_8643","IMG_3650","IMG_2662",
  "IMG_7815","IMG_0909","IMG_3384","IMG_1515","IMG_2902","IMG_3760","IMG_6685","bigband-talkv",
  "IMG_3617","IMG_1491","IMG_5676","IMG_0181","scm-2019","IMG_3403","IMG_8648","IMG_3733",
  "7090568","IMG_0064","IMG_0904","IMG_0906","IMG_0908","IMG_0910","IMG_1451","IMG_1484","IMG_1492","IMG_1512","IMG_1516","IMG_1929","IMG_1934","IMG_2075","IMG_2910","IMG_3255","IMG_3261","IMG_3268","IMG_3271","IMG_3380","IMG_3381","IMG_3382","IMG_3385","IMG_3387","IMG_3620","IMG_3624","IMG_3648","IMG_3651","IMG_3757","IMG_3758","IMG_3759","IMG_4478","IMG_5012","IMG_5252","IMG_5312","IMG_5313","IMG_5671","IMG_5677","IMG_7135","IMG_7136","IMG_7137","IMG_7138","IMG_7819","IMG_8639","IMG_8640","IMG_8641","IMG_8644","IMG_8645","blueming-yoonwan-quartet"
];

WY.contact = {
  email: "best0.yoon@gmail.com",
  emails: ["best0.yoon@gmail.com", "best0@snu.ac.kr"],
  instagram: [ { handle:"@best0yoon", url:"https://www.instagram.com/best0yoon/" },
               { handle:"@0_vibes0", url:"https://www.instagram.com/0_vibes0/" } ],
  cv: "cv.html",
};

/* ---------- line-break polish (shared by site + CV) ----------
   Glues brackets, middle dots, slashes and hyphens to the word they belong to
   (U+2060 word joiner), so "회장(2023)을" or "180-hour" never split across lines. */
/* ---------- English wording for the EN version (Korean text → English) ----------
   Used when a performance has no `en` / `venueEn` / `subEn` of its own. */
WY.enText = {
  "자이브 봄 기획공연":"SNU JIVE Spring Concert",
  "Under the Stars — 도영전자산업":"Under the Stars — Doyoung Electronics",
  "STUDIO2021 기획 연주회 — 작품 발표회":"STUDIO2021 Concert — New Works",
  "SNU Symphony Orchestra — 협주곡의 밤":"SNU Symphony Orchestra — Concerto Night",
  "협주곡의 밤 — SNU Symphony Orchestra":"Concerto Night — SNU Symphony Orchestra",
  "SNU Philharmonic Orchestra — 협주곡의 밤":"SNU Philharmonic Orchestra — Concerto Night",
  "푸치니 서거 100주년 기념 Puccini Opera Festival":"Puccini Opera Festival — Centenary of Puccini’s Death",
  "SNU Symphony Orchestra 정기연주회":"SNU Symphony Orchestra — Regular Concert",
  "SNU 심포니 오케스트라 정기연주회":"SNU Symphony Orchestra — Regular Concert",
  "SNU Philharmonic Orchestra 정기연주회":"SNU Philharmonic Orchestra — Regular Concert",
  "코랄 TGY 13주년 기념 음악회 — A Night of Romantic Music":"Chorale TGY 13th Anniversary — A Night of Romantic Music",
  "코랄 TGY & TGY 심포니 오케스트라 10주년 기념 연주회":"Chorale TGY & TGY Symphony Orchestra — 10th Anniversary Concert",
  "SNU Symphonic Band 2024 봄 정기연주회":"SNU Symphonic Band — Spring Concert 2024",
  "제33회 서울대학교 음악대학 정기 오페라 — 모차르트 〈후궁으로부터의 도주〉":"33rd SNU College of Music Opera — Mozart “Die Entführung aus dem Serail”",
  "제32회 서울대학교 음악대학 정기 오페라 — 오펜바흐 〈호프만의 이야기〉":"32nd SNU College of Music Opera — Offenbach “Les contes d’Hoffmann”",
  "SNUPO 제61회 정기연주회":"SNUPO 61st Regular Concert",
  "SNUPO 제60회 정기연주회":"SNUPO 60th Regular Concert",
  "Jayson Chan 기획공연 〈자아상〉":"Jayson Chan — “Self-Portrait”",
  "서울대학교 음악대학 가을콘서트":"SNU College of Music — Autumn Concert",
  "낙성대 롤링락70s":"Rolling Rock 70s, Nakseongdae",
  "서울대학교 49동 예술관 콘서트홀":"SNU Concert Hall (Bldg. 49)", "서울대학교 예술관 콘서트홀":"SNU Concert Hall (Bldg. 49)",
  "서울대학교 음악대학 49동 콘서트홀":"SNU Concert Hall (Bldg. 49)", "서울대학교 음악대학 49동 예술관 콘서트홀":"SNU Concert Hall (Bldg. 49)",
  "서울대학교 음악대학 예술관(49동) 콘서트홀":"SNU Concert Hall (Bldg. 49)", "서울대학교 음악대학 콘서트홀":"SNU Concert Hall (Bldg. 49)",
  "서울대학교 미술관 오디토리움":"SNU Museum of Art Auditorium",
  "서울대학교 관악캠퍼스 & 아트코리아랩":"SNU Gwanak Campus & Art Korea Lab",
  "롯데콘서트홀":"Lotte Concert Hall, Seoul", "영산아트홀":"Youngsan Art Hall, Seoul", "예술의전당 콘서트홀":"Seoul Arts Center Concert Hall",
  "서울대학교 문화관 대강당":"SNU Cultural Center, Main Hall", "서울대학교 73동 문화관 대강당":"SNU Cultural Center, Main Hall", "홍대 벨로주":"Veloso, Hongdae",
  "JIVE Big Band 3기 · Dir. 윤완":"JIVE Big Band · Dir. Wan Yoon", "JIVE Big Band 2기 · 지휘 윤완":"JIVE Big Band · Cond. Wan Yoon",
  "J. Haydn — Die Schöpfung · Chorale TGY & TGY Symphony Orchestra · Cond. 양태갑":"J. Haydn — Die Schöpfung · Chorale TGY & TGY Symphony Orchestra",
  "홍상현 (SangHyun Hong) 작곡 · 타악기 솔로":"Composed by SangHyun Hong · Percussion solo",
  "김성진 지휘자 박사과정 연구발표회 · Terroir Youth Choir & Singsingchoir":"Doctoral conducting recital · Terroir Youth Choir & Singsingchoir",
  "타악기 객원 · Guest percussion":"Guest percussion", "한국합창총연합회 창립 55주년 기념":"55th anniversary of the Korea Choral Federation",
  "윤완 Vib. · 서한결 Pf. · 이예녹 Bs. · 유한결 Dr.":"Vibraphone · Piano · Bass · Drums", "윤완 Vib. · 조민주 Pf. · 안덕환 Bs. · 김범준 Dr.":"Vibraphone · Piano · Bass · Drums",
  "P. 장호연 · B. 김도영 · V. 구동희 · G. 허수웅 · D. 윤완":"Piano · Bass · Vocal · Guitar · Drums (Wan Yoon)",
  "Mozart · Vitali · 최성환 〈아리랑 환상곡〉":"Mozart · Vitali · “Arirang Fantasy”", "with 안석진 재즈 콰르텟":"with a jazz quartet",
  "〈전원일기〉판 사랑의 묘약 — G. Donizetti":"G. Donizetti — “L’elisir d’amore” in a Korean rural setting",
  "서울대 중앙재즈동아리 자이브":"SNU Jazz Club JIVE", "서울대학교 중앙재즈동아리 자이브":"SNU Jazz Club JIVE", "서울대 재즈 동아리 자이브":"SNU Jazz Club JIVE", "서울대 재즈동아리":"SNU Jazz Club JIVE", "서울대학교 중앙 재즈동아리":"SNU Jazz Club JIVE",
  "with 누원초 푸른꿈 합창단":"with an elementary school choir", "현대 음악 연주 및 제작 실습 연계 프로그램":"Contemporary music performance & production programme",
  "한국교회합창단총연합회":"Korean church choirs’ federation", "지휘 장윤성":"Orchestral concert", 
  "F. Mendelssohn · 김효근":"F. Mendelssohn · Korean art song", "여름, 밤, 해변 — with JIVE":"Summer, night, beach — with JIVE",
  "뉴서울필하모닉 오케스트라 · G. Donizetti":"New Seoul Philharmonic · G. Donizetti", "뉴서울필하모닉 오케스트라 · G. Puccini":"New Seoul Philharmonic · G. Puccini",
  "델아트필하모닉오케스트라 · 하남소년소녀국악단":"Del Art Philharmonic Orchestra · Hanam Youth Gugak Ensemble", "북한이탈주민 하나원 마음쉼터 개소식":"Opening of the Hanawon rest centre",
  "차이코프스키 우울한 세레나데 · 교향곡 제6번 〈비창〉":"Tchaikovsky — Sérénade mélancolique · Symphony No. 6 “Pathétique”", "with 볼런티어 오케스트라":"with Volunteer Orchestra",
  "R. Strauss · A. Dvořák · F. Gulda — 엔하모니필하모닉오케스트라":"R. Strauss · A. Dvořák · F. Gulda — Enharmony Philharmonic Orchestra",
  "Akiho · Glass (arr. 윤완) 외":"Akiho · Glass (arr. Wan Yoon) and others", "크리스마스 영화음악 콘서트":"Christmas film-music concert",
  "HK와 함께하는 행복나무플러스 · 보호종료아동 장학기금 마련 자선연주회":"Charity concert for young adults leaving care",
  "해설음악회 V · 지휘 윤한결 · 해설 유정우 — Mendelssohn · Elgar · Ives · Gershwin":"Lecture concert V — Mendelssohn · Elgar · Ives · Gershwin",
  "스승과 제자가 함께 전하는 화합의 메세지":"Teachers and students on one stage", "부천필하모닉오케스트라":"Bucheon Philharmonic Orchestra", "화합":"Harmony"
};
WY.performances.forEach(p=>{ const t=WY.enText; p.en=p.en||t[p.title]; p.venueEn=p.venueEn||t[p.venue]; p.subEn=p.subEn||t[p.sub]; });

/* Concert days run on Korean time, wherever the visitor is. → "2026-12-28" */
WY.today = () => { const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date()).map(x=>[x.type,x.value])); return `${p.year}-${p.month}-${p.day}`; };

WY.fixBreaks = function(root){
  const WJ="⁠", skip=/^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/;
  const tw=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>skip.test(n.parentNode.nodeName)?2:1});
  const nodes=[]; let n; while(n=tw.nextNode()) nodes.push(n);
  nodes.forEach(n=>{ let t=n.nodeValue, o=t;
    if(!/\S/.test(t)) return;
    t=t.replace(/([^\s⁠])([(\[〈《「『“"'])/g,"$1"+WJ+"$2")      // word(…  word〈…
       .replace(/([)\]〉》」』”"'])([^\s⁠.,;:!?])/g,"$1"+WJ+"$2")  // …)을  …〉와
       .replace(/([^\s])([·\/–-])(?=[^\s])/g,"$1"+WJ+"$2"+WJ)          // 편곡·지휘  180-hour  Jan–28
       .replace(/^([.,;:!?)\]〉》」』”])/,WJ+"$1")
       .replace(/ ([—–]) /g,"\u00a0$1 ").replace(/ & /g," &\u00a0")     // dash stays at line end, & starts nothing
       .replace(/ ([·•|]) /g,"\u00a0$1 ")                                 // separator dot stays at line end
       .replace(/\b(Hong|Big|Pro|Ableton|Dolby|Wan|Yoon|Sound|SNU|Edward|Chul|Hyeji|Juok|Kyunghwan|Jaebeom|Sebastian|Makoto|Gary) (Kong|Band|Tools|Live|Atmos|Yoon|Wan|Lab|Audio|JIVE|Choi|Lee|Park|Cho|Claren|Ozone|Burton)\b/g,"$1\u00a0$2"); // keep names together                       // keep leading punctuation on previous line
    if(t!==o) n.nodeValue=t; });
};
