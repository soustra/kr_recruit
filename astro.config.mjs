// @ts-check
import { defineConfig } from 'astro/config';

/**
 * KR투자증권 인재채용 홈페이지 V2
 * - 정적 사이트(SSG): 서버 런타임이 없어 공격 표면이 최소화됩니다.
 * - security.csp: 빌드 시 스크립트/스타일 해시 기반 CSP <meta>를 페이지마다 생성합니다.
 *   frame-ancestors 등 meta로 지정할 수 없는 정책은 public/_headers (호스팅 헤더)에서 지정합니다.
 */
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://recruit.krsec.co.kr',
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
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "frame-src 'none'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "manifest-src 'self'",
        "upgrade-insecure-requests",
      ],
    },
  },
});
