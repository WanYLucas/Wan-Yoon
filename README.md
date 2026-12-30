# Wan Yoon 윤완 — personal website

정적 웹사이트입니다 (빌드 도구 없음). `index.html`을 더블클릭하면 바로 열립니다.

## 내용 수정하기 — `js/data.js` 한 파일만 고치면 됩니다
| 항목 | 위치 |
|---|---|
| 공연 추가/수정 | `WY.performances` — 날짜, 제목, 장소, 분류(`cat`), 역할(`role`), 포스터 파일명(`img`) |
| 다가오는 공연 | 오늘 이후 날짜의 공연은 자동으로 Upcoming + 첫 화면 "NEXT"에 표시. 날짜 미정 항목은 `WY.upcomingExtra` |
| 작곡/편곡 | `WY.compositions` — 음원 경로(`audio`), 길이(`dur`, 초), 유튜브 ID(`youtube`) |
| 연주 영상·음원 | `WY.recordings` (내 파일), `WY.youtube` (유튜브 영상 ID 11자리) |
| CV | `cv.html`은 이 파일을 그대로 읽어 만듭니다. 공연에 `cv:1`을 붙이면 CV에 포함, `en`/`venueEn`은 영문 CV용. 강조 경력·자격은 `WY.cv` |
| 연구/작업 | `WY.works` |
| 수상 | `WY.awards` |
| 갤러리 | `WY.gallery` — `assets/img/photos/` 안의 파일명 |
| 연락처 / CV | `WY.contact` — email, instagram, youtube, cv(PDF 경로) |

`role:""`이면 "역할 업데이트 예정"으로, `check:true`이면 "CHECK" 표시가 붙습니다 (정보 확인 필요 항목).

## 화면 구성 (메뉴 = 한 화면)
긴 스크롤 대신 메뉴를 누르면 해당 화면만 보입니다. 주소는 `#performances`, `#upcoming`, `#gallery`, `#awards`, `#training`, `#youtube`처럼 화면·탭마다 있어 바로 공유할 수 있습니다. 목록은 `js/main.js`의 `ROUTES`에 있습니다.
공연의 연도 필터는 `date`에서 자동으로 만들어지므로 새 연도의 공연을 추가하면 버튼도 생깁니다.

## 공연 날짜 · 영어 표기
- 공연 당일(한국 시간)에는 자동으로 맨 위에 D-DAY로 크게 보이고, 자정이 지나면 목록에서 내려갑니다. 따로 할 일은 없습니다.
- 한글 공연 이름·장소의 영어 표기는 공연 항목의 `en`·`venueEn`·`subEn`에 적거나 `js/data.js`의 `WY.enText`에 추가합니다.

## 내 도메인 연결 (도메인을 산 다음에)
순서를 지켜야 사이트가 끊기지 않습니다. `CNAME` 파일을 먼저 넣지 마세요.
1. GitHub 계정 Settings → Pages에서 도메인을 인증(Verify)합니다.
2. 저장소 Settings → Pages → Custom domain에 도메인을 적습니다.
3. 도메인을 산 곳의 DNS에 A 레코드 4개(185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153)와 `www` CNAME → `wanylucas.github.io`를 넣습니다.
4. 접속이 되면 Enforce HTTPS를 켭니다.
5. `index.html`의 `og:url`, `og:image` 주소를 새 도메인으로 바꿉니다.

## CV PDF 다시 만들기
`cv.html`을 브라우저로 열고 KO/EN을 고른 뒤 **인쇄 → PDF로 저장**(A4, 배경 그래픽 켜기) 하면 됩니다.
저장한 파일을 `assets/cv/WanYoon_CV_KO.pdf` / `WanYoon_CV_EN.pdf`로 덮어쓰면 PDF 다운로드 버튼에 반영됩니다.

## 음원·영상 추가
- 음원: mp3(192kbps 권장)를 `assets/audio/`에 넣고 data.js에 항목 추가. 파형은 `js/peaks.js`에 없으면 회색 파형 없이 재생만 됩니다 — 필요하면 요청하세요.
- 영상: H.264 mp4(720p 권장)를 `assets/video/`에. 아이폰 원본(HEVC)은 크롬에서 재생 안 될 수 있으니 변환 필요.
- 재생 중 시각화(첫 화면 판·Sound Lab 반응)는 웹에 올렸을 때(http/https) 동작합니다. 파일을 더블클릭해 열면 소리는 정상 재생되지만 시각 반응은 꺼집니다.

## 새 포스터/사진 넣기
원본을 1600px(webp, full)과 640px(webp, thumb) 두 크기로 만들어
`assets/img/posters/full|thumb/` 또는 `assets/img/photos/full|thumb/`에 같은 이름으로 넣습니다.

## 파일 구조
- `index.html` — 페이지 구조 (KO/EN 문장은 `<span class="ko">` / `<span class="en">`)
- `css/style.css` — 디자인 시스템 (색 `--ink --bone --sig`, 글꼴, 레이아웃)
- `js/audio.js` — Web Audio 모달 합성(비브라폰/마림바/글라스), 생성 스케치, 마이크/파일 분석
- `js/plate.js` — 첫 화면 클라드니(Chladni) 판 입자 시뮬레이션
- `js/lab.js` — Sound Lab 비브라폰(F3–F6) + WebGL 3D 스펙트로그램 + 연구 카드 비주얼
- `js/main.js` — 언어 전환, 페이지 전환, 공연 아카이브, 라이트박스, 커서, 갤러리

## 공개(배포)하기 — 무료
- **GitHub Pages**: 저장소를 만들어 `site` 폴더 내용을 올리고 Settings → Pages에서 활성화
- **Netlify / Vercel**: `site` 폴더를 끌어다 놓기(drag & drop)만 하면 됨
- 개인 도메인(예: wanyoon.com)은 나중에 연결 가능

## 접근성 · 성능
- 소리는 방문자가 직접 켜기 전까지 절대 재생되지 않음
- `prefers-reduced-motion` 설정 시 애니메이션 정지 (정적 패턴 표시)
- 애니메이션은 화면에 보이는 동안만 동작, 이미지는 지연 로딩
