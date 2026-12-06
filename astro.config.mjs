import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, passthroughImageService } from 'astro/config';
// 주소는 site-address.mjs 한 곳에서 정한다 (자체 도메인으로 옮길 때도 그 파일만 바꾼다).
import { DOMAIN, SITE, BASE } from './site-address.mjs';

// 자체 도메인이면 dist/CNAME에 도메인을 적는다 (GitHub Pages가 어떤 주소로 서비스할지 알려주는 파일).
const cname = {
  name: 'cname',
  hooks: {
    'astro:build:done': ({ dir }) => {
      if (DOMAIN) fs.writeFileSync(fileURLToPath(new URL('CNAME', dir)), DOMAIN + '\n');
    }
  }
};

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  // CSS를 각 페이지 HTML 안에 넣는다. GitHub Pages는 HTML을 10분 캐시하는데, 배포하면 이름에 해시가 붙은
  // 예전 CSS 파일이 지워져서, 캐시된 옛 HTML로 이동하면 스타일 없는 화면이 뜬다. 안에 넣으면 그런 어긋남이 없다.
  build: { format: 'directory', inlineStylesheets: 'always' },
  image: { service: passthroughImageService() },
  integrations: [cname]
});
