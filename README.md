# uchanni.github.io

프로젝트의 선택과 공부의 이해를 기록하는 개인 포트폴리오 겸 블로그입니다. Astro로 만든 정적 사이트이며 GitHub Pages에서 서버 없이 동작합니다.

## 실행

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 타입 검사 후 dist/ 생성
npm run preview  # 빌드 결과 확인
npm run og       # 공유 미리보기 이미지 다시 만들기
```

## 어디를 고치나

| 바꿀 내용 | 파일 |
| --- | --- |
| 이름, 소개, GitHub, 이메일·사진 공개 여부 | `src/data/site.ts` |
| 연구, 수상, 활동, 학력 | `src/data/profile.ts` |
| 프로젝트 카드와 상세 페이지 | `src/content/projects/<이름>/` |
| 글 | `src/content/writing/` |
| 색, 글꼴, 공통 스타일 | `src/styles/global.css` |
| 프로젝트 분류(필터) | `src/content.config.ts`의 `CATEGORIES` |

## 프로젝트 추가

1. `src/content/projects/<영문-이름>/index.md`를 만들고 대표 이미지를 같은 폴더에 둡니다.
2. 아래 항목을 채웁니다. 빠진 항목이나 잘못된 분류는 빌드에서 오류로 알려 줍니다.

```yaml
---
title: 프로젝트 이름
subtitle: 제목 아래 한 줄 설명
summary: 어떤 문제를 어떻게 풀었는지 한두 문장
period: 2027.01 – 2027.03
team: 개인
role: 맡은 일
result: 측정 조건을 포함한 결과        # 선택
tech: [TypeScript]
categories: [service]                  # service, ai, infra, research (여러 개 가능)
order: 9                               # 작을수록 먼저
cover: ./cover.png                     # 선택
coverAlt: 이미지 설명
coverLabel: 카드에 보이는 이미지 이름
coverFit: contain                      # 잘리면 안 되는 그래프는 contain, 사진은 cover
links:
  - { label: 저장소, href: 'https://github.com/...' }
---
```

3. 상세 페이지가 필요하면 파일을 `index.mdx`로 바꾸고 `detail: true`를 넣은 뒤 본문을 씁니다. 주소는 `/projects/<폴더 이름>/`이 됩니다. `<Section id title>`로 단락을 나누면 목차가 자동으로 생깁니다. `src/content/projects/skydetect/index.mdx`를 참고하세요.
4. 상세 페이지에는 `public/og/<폴더 이름>.png`(1200×630)도 필요합니다. `scripts/og.mjs`에 추가하고 `npm run og`를 실행합니다.

공개 전 프로젝트는 `draft: true`로 숨길 수 있습니다. 영상은 `public/media/`에 두고 `/media/파일명`으로 부릅니다.

## 글 추가

`src/content/writing/_template.md`를 복사해 파일 이름에서 밑줄을 떼고 `draft: false`로 바꿉니다. 게시된 글이 하나라도 있으면 상단 메뉴와 `/writing/` 목록이 나타납니다.

## 배포

`.github/workflows/deploy.yml`은 직접 실행할 때만 배포합니다. 저장소의 Settings → Pages에서 Source를 GitHub Actions로 설정한 뒤 Actions 탭에서 실행합니다.

## 공개 전 확인

- 전화번호, 생년월일, 학번, 주소, 계정 정보가 글·이미지·영상에 없는지
- 다른 사람의 이름이나 촬영물이 허락 없이 들어가지 않았는지
- 수치에 측정 조건이 붙어 있고, 팀 결과와 개인 결과가 구분되는지
