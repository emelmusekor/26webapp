# 디지터시 컴퓨터

초등학생이 웹 안의 가상 컴퓨터에서 창과 파일을 다루는 법을 익히고, 이어서 코딩, AI, 융합 실험, AI 윤리 활동을 해 보는 체험 모음입니다. 처음 들어가면 바탕화면 아래에 미션이 하나씩 나옵니다. 파일 옮기기, 휴지통, 메모장 저장, 그림판 저장, 계산기, 첫 활동을 마칠 때마다 배지를 받습니다. 그다음에는 바탕화면의 폴더와 시작 메뉴에서 활동을 고릅니다.

- 주소: https://emelmusekor.github.io/26webapp/
- 2026년 9월 교사 연수 자료: https://emelmusekor.github.io/26webapp/ai-digital-training-20260930/

## 활동

| 영역 | 활동 |
|---|---|
| ICT | 기능 조작 체험, OS 동작 체험, 타자연습 |
| CT | 코딩 퍼즐, 순서도에서 코드 보기, 언플러그드 컴퓨팅 시각화 놀이, Interactive Challenge |
| AIT | 노드 기반 AI 흐름 실습, 우주 탐사대, AI 기술 흐름 시각화 |
| STEM | 핀테크 체험(네오뱅크), AI와 함께하는 신약 개발 실험, STEM 실험실 |
| VALUE | AI 성향 딜레마 랩, AI 가치 실습 링크 |

Interactive Challenge와 AI 가치 실습 링크는 다른 주소의 페이지로 이어집니다. 어디까지 했는지(미션과 활동)는 그 컴퓨터의 브라우저에 저장됩니다.

## 폴더

| 폴더 | 내용 |
|---|---|
| `platform/` | 가상 컴퓨터와 활동 코드. 활동 목록은 `platform/data/catalog.js`에 있습니다 |
| `external/` | 따로 만든 활동. 노드 실습, STEM 실험실, 딜레마 랩 |
| `assets/` | 마스코트 그림과 무늬 |
| `docs/` | 기획 문서. 코드 구조는 `docs/09_platform_architecture.md`에 있습니다 |
| `ai-digital-training-20260930/` | 9월 연수 자료 |

## 고치기

폴더에서 `python -m http.server 4173`을 실행하고 `http://localhost:4173`으로 들어갑니다. 새 활동은 `platform/modules/`에 화면을 만들고 `platform/modules/registry.js`에 등록한 다음, `platform/data/catalog.js`에 제목과 종류를 넣으면 바탕화면에 아이콘이 생깁니다. main 브랜치에 올리면 위 주소에 반영됩니다.

`external/` 안의 화면은 모양을 `*.tailwind.css` 파일로 미리 만들어 두었습니다. 새 tailwind 이름을 쓰면 이 파일도 다시 만듭니다.
