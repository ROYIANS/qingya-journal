#!/bin/sh
set -eu

# Generate /usr/share/nginx/html/env-config.js at container startup from Coolify / Docker env vars.
# Keeps the public GHCR image clean and reusable across environments without rebuilding.

escape_js_str() {
  printf '%s' "$1" | awk '
    BEGIN { ORS = "" }
    {
      gsub(/\\/, "\\\\")
      gsub(/"/, "\\\"")
      gsub(/\r/, "")
      if (NR > 1) printf "\\n"
      print $0
    }
  '
}

OUT="/usr/share/nginx/html/env-config.js"

UMAMI_SCRIPT_URL_ESC=$(escape_js_str "${UMAMI_SCRIPT_URL:-}")
UMAMI_WEBSITE_ID_ESC=$(escape_js_str "${UMAMI_WEBSITE_ID:-}")
UMAMI_DOMAINS_ESC=$(escape_js_str "${UMAMI_DOMAINS:-}")
BUSUANZI_ENABLED_ESC=$(escape_js_str "${BUSUANZI_ENABLED:-true}")
BUSUANZI_SCRIPT_URL_ESC=$(escape_js_str "${BUSUANZI_SCRIPT_URL:-}")
GISCUS_REPO_ESC=$(escape_js_str "${GISCUS_REPO:-}")
GISCUS_REPO_ID_ESC=$(escape_js_str "${GISCUS_REPO_ID:-}")
GISCUS_CATEGORY_ESC=$(escape_js_str "${GISCUS_CATEGORY:-}")
GISCUS_CATEGORY_ID_ESC=$(escape_js_str "${GISCUS_CATEGORY_ID:-}")
GISCUS_MAPPING_ESC=$(escape_js_str "${GISCUS_MAPPING:-pathname}")
GISCUS_LANG_ESC=$(escape_js_str "${GISCUS_LANG:-zh-CN}")
GISCUS_REACTIONS_ENABLED_ESC=$(escape_js_str "${GISCUS_REACTIONS_ENABLED:-1}")

cat > "$OUT" <<EOF
window.__QINGYA_CONFIG__ = {
  umamiScriptUrl: "${UMAMI_SCRIPT_URL_ESC}",
  umamiWebsiteId: "${UMAMI_WEBSITE_ID_ESC}",
  umamiDomains: "${UMAMI_DOMAINS_ESC}",
  busuanziEnabled: "${BUSUANZI_ENABLED_ESC}",
  busuanziScriptUrl: "${BUSUANZI_SCRIPT_URL_ESC}",
  giscusRepo: "${GISCUS_REPO_ESC}",
  giscusRepoId: "${GISCUS_REPO_ID_ESC}",
  giscusCategory: "${GISCUS_CATEGORY_ESC}",
  giscusCategoryId: "${GISCUS_CATEGORY_ID_ESC}",
  giscusMapping: "${GISCUS_MAPPING_ESC}",
  giscusLang: "${GISCUS_LANG_ESC}",
  giscusReactionsEnabled: "${GISCUS_REACTIONS_ENABLED_ESC}"
};
EOF
