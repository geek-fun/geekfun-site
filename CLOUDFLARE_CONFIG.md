# Legacy links and canonical URLs

Keep the old hostname active when a product moves so readers and crawlers can follow the redirect. Search Console may list the old URL as a redirect even when it has indexed the destination.

| Previous address | Permanent destination |
| --- | --- |
| `https://dockit.geekfun.club/` | [DocKit](https://www.geekfun.club/products/dockit/) |
| `https://dockit.geekfun.club/DocKit` or `/DocKit/` on the same host | [DocKit](https://www.geekfun.club/products/dockit/) |
| `https://geekfun.club/products/dockit` or `https://www.geekfun.club/products/dockit` | [DocKit](https://www.geekfun.club/products/dockit/) |
| `https://serverlessinsight.geekfun.club/` | [ServerlessInsight](https://serverlessinsight.com/) |

The old hosts need proxied DNS and valid HTTPS certificates. Use [Cloudflare redirect-only DNS](https://developers.cloudflare.com/fundamentals/manage-domains/redirect-domain/) with [Single Redirects](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/) scoped to the exact hosts and paths. Preserve query strings for DocKit. Drop them when crossing to the ServerlessInsight domain. Keep other hostnames and paths independent.

For a moved page on the current site, check `docs/public/_redirects`. Add a specific destination only after verifying the content matches. Keep the canonical destination in navigation, language alternates and the sitemap.

Each old URL should return a single HTTP 301 to the destination above. The destination should return HTTP 200.
