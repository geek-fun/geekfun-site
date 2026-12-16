#!/usr/bin/env bash
set -euo pipefail

check_redirect() {
  local source="$1" target="$2" first final
  first=$(curl --silent --show-error --max-time 20 --output /dev/null \
    --write-out '%{http_code} %{redirect_url}' "$source")
  if [[ "$first" != "301 $target" ]]; then
    printf 'Unexpected redirect from %s to %s\n' "$source" "$first" >&2
    return 1
  fi
  final=$(curl --silent --show-error --max-time 20 --output /dev/null \
    --write-out '%{http_code}' "$target")
  if [[ "$final" != 200 ]]; then
    printf 'Unexpected destination status %s for %s\n' "$final" "$target" >&2
    return 1
  fi
  printf '301 %s -> 200 %s\n' "$source" "$target"
}

product=https://www.geekfun.club/products/dockit/
check_redirect https://dockit.geekfun.club/ "$product"
check_redirect https://dockit.geekfun.club/DocKit "$product"
check_redirect 'https://dockit.geekfun.club/DocKit/?ref=check' "$product?ref=check"
check_redirect https://geekfun.club/products/dockit "$product"
check_redirect https://www.geekfun.club/products/dockit "$product"
check_redirect https://serverlessinsight.geekfun.club/ https://serverlessinsight.com/
