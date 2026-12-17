// @ts-check
import { defineConfig } from 'astro/config';

/**
 * KR투자증권 인재채용 홈페이지 V2
 * - 정적 사이트(SSG): 서버 런타임이 없어 공격 표면이 최소화됩니다.
 * - security.csp: 빌드 시 스크립트/스타일 해시 기반 CSP <meta>를 페이지마다 생성합니다.
 *   frame-ancestors 등 meta로 지정할 수 없는 정책은 public/_headers (호스팅 헤더)에서 지정합니다.
 */
/**
 * 네이버 지도 (선택): NAVER Cloud Platform Maps의 Client ID를 빌드 환경변수로 지정하면 활성화됩니다.
 *   PUBLIC_NAVER_MAP_KEY_ID=xxxx npm run build
 * Client ID는 공개용 식별자이며(비밀키 아님), 콘솔에 등록한 웹 서비스 URL에서만 동작합니다.
 * 미지정 시 API 키가 필요 없는 구글 지도 임베드를 사용합니다.
 */
const naverMap = Boolean(process.env.PUBLIC_NAVER_MAP_KEY_ID);
const naverHosts = naverMap
  ? ['https://oapi.map.naver.com', 'https://*.map.naver.net', 'https://*.pstatic.net', 'https://naveropenapi.apigw.ntruss.com']
  : [];

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://recruit.krsec.co.kr',
  // GitHub Pages(프로젝트 페이지) 배포 시 BASE_PATH=/kr_recruit 로 빌드
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // 이미지·폰트를 data: URI로 인라인하지 않음 (CSP 단순화)
      assetsInlineLimit: 0,
    },
  },
  security: {
    checkOrigin: true,
    csp: {
      algorithm: 'SHA-256',
      directives: [
        "default-src 'self'",
        /** @type {`img-src${string}`} */ (`img-src 'self' data: ${naverHosts.join(' ')}`.trim()),
        "font-src 'self'",
        /** @type {`connect-src${string}`} */ (`connect-src 'self' ${naverHosts.join(' ')}`.trim()),
        // 오시는 길 지도: 구글 지도 임베드(iframe)만 허용
        'frame-src https://www.google.com',
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "manifest-src 'self'",
        "upgrade-insecure-requests",
      ],
      ...(naverMap ? { scriptDirective: { resources: ["'self'", 'https://oapi.map.naver.com', 'https://*.map.naver.net'] } } : {}),
    },
  },
});
