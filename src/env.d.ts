interface ImportMetaEnv {
  /** 네이버 지도 NCP Client ID (선택) */
  readonly PUBLIC_NAVER_MAP_KEY_ID?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
