# jeongtae blog — 작업 규칙

지정태(PM · 서비스 기획 지망, 디지털콘텐츠디자인 전공)의 개인 블로그 겸 포트폴리오. Astro + MDX 정적 사이트, Cloudflare Pages 배포.

## 콘텐츠 구조
- `src/content/projects/<id>.md` : 프로젝트 1개 = 파일 1개. `/work/` 썸네일, `/work/<id>/` 상세, `/work/<id>/print/` PDF용 화면이 여기서 나온다.
  - 필수: title, summary, role, period, category / 선택: team, link, thumbnail, problem, did[], result, order(작을수록 앞), featured(크게 표시)
- `src/content/work/<slug>.mdx` : 프로젝트 관련 글 → `/posts/<slug>/`
  - `project: <프로젝트 id>`를 넣으면 프로젝트 상세 하단에 자동으로 모인다.
  - `summary`는 최대 3줄. 글 상단 요약 박스와 인스타 카드 2번 장에 같이 쓰인다.
  - 팀 블로그 글을 그대로 옮길 때만 `canonical`에 원문 주소. 새로 쓴 글이면 본문에 링크만.
- `src/content/notes/<slug>.md` : 잡담·이슈 글 → `/notes/<slug>/`. 짧고 가볍게.
- `draft: true`면 개발 서버에서만 보이고 배포에는 안 나간다.
- 스키마는 `src/content.config.ts`.

## 화면 규칙
- `/work`, 프로젝트 상세, 글 상세는 `nav="work"` → 메뉴에서 Notes가 숨겨진다 (포트폴리오 제출용).
- 본문 폭 680px(`--w-text`), 페이지 최대 1080px(`--w-page`). 모바일에서 한 줄로 접히게.

## 디자인 규칙
- 색·폰트·폭은 `src/styles/tokens.css` 변수로만 쓴다. 컴포넌트, 다이어그램 SVG, 카드 템플릿에 hex를 직접 쓰지 않는다.
- 글자로 쓰는 강조색은 `--accent-text`(대비 4.5:1 이상), 면은 `--accent`, 그 위 글자는 `--on-accent`.
- 브랜드 컬러는 아직 임시(종이 + 오렌지). 바꿀 때는 tokens.css만 수정.
- 시안: Claude 캔버스 "정태 개인 블로그 시안".

## 글쓰기 톤
- PM 시점: "어떻게 만들었나"보다 "왜 이렇게 결정했나".
- 숫자는 실제 데이터만. 모르는 건 `[대괄호]`로 비워 두고 지어내지 않는다.
- 피할 것: 정치처럼 편 갈리는 주제, 특정 회사·사람 비꼬기.

## 할 일
- [ ] 도메인 확정 → `astro.config.mjs`의 `site`
- [ ] `src/lib.ts`의 SITE (인스타, 링크드인, 이메일)
- [ ] `public/resume.pdf`
- [ ] `cards/` 인스타 카드 생성기 (cards/README.md)
- [ ] 여러 프로젝트를 한 PDF로 묶는 `/work/print/`

## 명령어
- `npm run dev` → http://localhost:4321
- `npm run build` → `dist/`
