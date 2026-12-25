export interface RawRuntimeConfig {
  umamiScriptUrl?: string;
  umamiWebsiteId?: string;
  umamiDomains?: string;
  busuanziEnabled?: string | boolean;
  busuanziScriptUrl?: string;
  giscusRepo?: string;
  giscusRepoId?: string;
  giscusCategory?: string;
  giscusCategoryId?: string;
  giscusMapping?: string;
  giscusLang?: string;
  giscusReactionsEnabled?: string;
}

export interface RuntimeConfig {
  umami: {
    enabled: boolean;
    scriptUrl: string;
    websiteId: string;
    domains: string;
  };
  busuanzi: {
    enabled: boolean;
    scriptUrl: string;
  };
  giscus: {
    enabled: boolean;
    repo: string;
    repoId: string;
    category: string;
    categoryId: string;
    mapping: string;
    lang: string;
    reactionsEnabled: string;
  };
}

declare global {
  interface Window {
    __QINGYA_CONFIG__?: RawRuntimeConfig;
  }
}

const DEFAULT_BUSUANZI_SCRIPT_URL = 'https://events.vercount.one/js';

function pickStr(runtimeVal: unknown, envVal: unknown, fallback = ''): string {
  if (typeof runtimeVal === 'string' && runtimeVal.trim() !== '') {
    return runtimeVal.trim();
  }
  if (typeof envVal === 'string' && envVal.trim() !== '') {
    return envVal.trim();
  }
  return fallback;
}

function pickBool(runtimeVal: unknown, envVal: unknown, fallback: boolean): boolean {
  const candidate = runtimeVal !== undefined && runtimeVal !== '' ? runtimeVal : envVal;
  if (typeof candidate === 'boolean') return candidate;
  if (typeof candidate === 'string') {
    const lower = candidate.trim().toLowerCase();
    if (lower === 'false' || lower === '0' || lower === 'off' || lower === 'no') return false;
    if (lower === 'true' || lower === '1' || lower === 'on' || lower === 'yes') return true;
  }
  return fallback;
}

export function getRuntimeConfig(): RuntimeConfig {
  const winCfg: RawRuntimeConfig =
    typeof window !== 'undefined' && window.__QINGYA_CONFIG__ ? window.__QINGYA_CONFIG__ : {};
  const env = import.meta.env ?? {};

  const umamiScriptUrl = pickStr(winCfg.umamiScriptUrl, env.VITE_UMAMI_SCRIPT_URL);
  const umamiWebsiteId = pickStr(winCfg.umamiWebsiteId, env.VITE_UMAMI_WEBSITE_ID);
  const umamiDomains = pickStr(winCfg.umamiDomains, env.VITE_UMAMI_DOMAINS);

  const busuanziEnabled = pickBool(winCfg.busuanziEnabled, env.VITE_BUSUANZI_ENABLED, true);
  const busuanziScriptUrl = pickStr(
    winCfg.busuanziScriptUrl,
    env.VITE_BUSUANZI_SCRIPT_URL,
    DEFAULT_BUSUANZI_SCRIPT_URL,
  );

  const giscusRepo = pickStr(winCfg.giscusRepo, env.VITE_GISCUS_REPO);
  const giscusRepoId = pickStr(winCfg.giscusRepoId, env.VITE_GISCUS_REPO_ID);
  const giscusCategory = pickStr(winCfg.giscusCategory, env.VITE_GISCUS_CATEGORY, 'General');
  const giscusCategoryId = pickStr(winCfg.giscusCategoryId, env.VITE_GISCUS_CATEGORY_ID);
  const giscusMapping = pickStr(winCfg.giscusMapping, env.VITE_GISCUS_MAPPING, 'pathname');
  const giscusLang = pickStr(winCfg.giscusLang, env.VITE_GISCUS_LANG, 'zh-CN');
  const giscusReactionsEnabled = pickStr(
    winCfg.giscusReactionsEnabled,
    env.VITE_GISCUS_REACTIONS_ENABLED,
    '1',
  );

  return {
    umami: {
      enabled: Boolean(umamiScriptUrl && umamiWebsiteId),
      scriptUrl: umamiScriptUrl,
      websiteId: umamiWebsiteId,
      domains: umamiDomains,
    },
    busuanzi: {
      enabled: busuanziEnabled && Boolean(busuanziScriptUrl),
      scriptUrl: busuanziScriptUrl,
    },
    giscus: {
      enabled: Boolean(giscusRepo && giscusRepoId && giscusCategoryId),
      repo: giscusRepo,
      repoId: giscusRepoId,
      category: giscusCategory,
      categoryId: giscusCategoryId,
      mapping: giscusMapping,
      lang: giscusLang,
      reactionsEnabled: giscusReactionsEnabled,
    },
  };
}
