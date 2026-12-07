// 홈페이지 주소 설정. 자체 도메인을 사면 아래 DOMAIN 한 줄만 바꾼다.
//   예: export const DOMAIN = 'shinsegaeuniform.co.kr';   (https:// 와 끝의 / 없이)
// 비워 두면 지금처럼 GitHub 임시 주소(https://kimaengz.github.io/shinsegae-uniform/)로 배포된다.
// 사이트 주소, 링크 미리보기, 검색엔진 주소, 카탈로그 PDF의 주소와 QR이 모두 이 값을 따른다.
export const DOMAIN = process.env.SITE_DOMAIN ?? 'ssguniform.co.kr';

export const SITE = process.env.SITE_URL ?? (DOMAIN ? `https://${DOMAIN}` : 'https://kimaengz.github.io');
export const BASE = process.env.BASE_PATH ?? (DOMAIN ? '/' : '/shinsegae-uniform');
