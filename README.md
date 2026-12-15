# 신세계유니폼 홈페이지

병원·기관 단체 견적을 받는 B2B 메디컬 유니폼 사이트입니다. Astro로 만든 정적 사이트이고, GitHub Pages에 자동 배포됩니다.

- 사이트 주소: **https://ssguniform.co.kr** (예전 kimaengz.github.io/shinsegae-uniform/ 주소는 자동으로 넘어감)
- 배포: `main`에 올리면 GitHub Actions(`.github/workflows/deploy.yml`)가 빌드해서 1~2분 뒤 반영됩니다.

## 이어서 작업할 때 먼저 볼 것

| 무엇 | 어디에 있나 | 넘겨받을 때 |
| --- | --- | --- |
| 사이트 코드·호스팅 | GitHub `kimaengz/shinsegae-uniform` (공개 저장소) | 저장소를 새 담당자 계정으로 이전(Settings → Transfer). 도메인 설정은 그대로 따라감 |
| 도메인 `ssguniform.co.kr` | 가비아. 소유자 신세계유니폼(사업자번호 465-03-00116), 만료 2027-12-07 | 가비아 '회원 간 도메인 이동'으로 새 담당자 계정에 옮김. 매년 연장 필요 |
| DNS | 가비아 DNS 관리: A `@` 185.199.108~111.153 4개, CNAME `www` → `kimaengz.github.io.` | 저장소 계정 이름이 바뀌면 CNAME 값만 새 `계정.github.io.`로 바꿈 |
| 견적 접수 | 구글 Apps Script(시트·드라이브·메일). 코드는 `apps-script/Code.gs` | 이 파일을 고치면 Apps Script 화면에 붙여 넣고 '배포 관리 → 수정 → 새 버전'으로 다시 배포해야 실제로 적용됨 (주소는 유지) |

**작업 원칙**

- 문구는 업체 자료(회사소개서, 확인서·등록증, 스와치북, 카톡)에 있는 것만 씁니다. 출처가 없으면 업체에 확인한 뒤 넣습니다.
- 날짜·인증 정보는 확인서·등록증 원본 기준입니다 (예: 나라장터 등록 2019.11.27은 등록증 기준).
- 원단 문구는 스와치북 표기 그대로 씁니다 (`data/fabrics.csv`).
- 제품 사진은 AI로 만든 이미지가 섞여 있어 제품 상세 하단에 "이미지는 실제와 다를 수 있음" 안내를, 모든 페이지 하단에 AI 보정·생성 이미지와 가상인물 안내를 둡니다.
- 가격·제품·문구 같은 작은 수정은 `main`에 바로, 화면 구성 변경 같은 큰 수정은 브랜치 → PR로 합칩니다. 올리기 전에 `npm run build`가 통과해야 합니다.
- 다른 프로젝트(룩북·명함 등) 작업 파일은 이 폴더에 두지 않습니다.

**업체 확인 대기 중**

- D02~D04 제품명 (업체 확정 전까지 그대로)
- 로얄스판 원단 특징 문구 (스와치북에 없음)
- 회사소개 연혁의 2019.11.14 두 항목(직접생산확인, 여성기업) 최초 취득일: 지금 받은 확인서는 재발급본이라 최초 날짜를 확인하지 못함
- 회사소개 납품처 13곳: 실제 납품 이력 확인

- 담당자용 수정 방법: [docs/제품-수정-안내.md](docs/제품-수정-안내.md)
- 견적 접수(구글 시트·메일) 연결: [docs/견적접수-설치.md](docs/견적접수-설치.md)
- 자체 도메인 연결: [docs/도메인-연결.md](docs/도메인-연결.md)

## 구조

| 경로 | 내용 |
| --- | --- |
| `data/` | 제품·카테고리·사이즈·제작사례·원단·원사 CSV, 프리미엄 상세 설명 `premium.json`, 회사 정보 `site.json` |
| `public/images/products/` | 제품 이미지 (상품 코드별 폴더 → 색상 영문 폴더 `1.webp`…, 상세 `detail-N.webp`, 프리미엄 디테일 `premium-N.webp`) |
| `public/images/` 그 밖 | 홈 `hero.webp`, 카테고리 `categories/<id>.webp`, 회사소개 `about/`, 소재 `materials/` |
| `src/pages/` | 페이지 |
| `src/styles/` | 디자인 시스템 토큰과 컴포넌트 스타일 |
| `scripts/check-data.mjs` | 배포 전 데이터 검사 |
| `apps-script/Code.gs` | 견적 접수 구글 Apps Script |

## 개발

```bash
npm install
npm run dev
```

`npm run build`는 데이터 검사를 먼저 하고, 오류가 있으면 빌드를 멈춥니다. 사이트 주소는 `site-address.mjs`의 `DOMAIN` 한 줄이 정합니다.

서체는 [Pretendard](https://github.com/orioncactus/pretendard) (SIL Open Font License 1.1)를 `public/fonts/pretendard/`에 두고 씁니다.
