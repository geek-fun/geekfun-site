# Legacy links and canonical URLs

Keep published links reachable when a product moves. A redirecting URL can appear as a redirect in Search Console while its destination is indexed normally. Removing the old hostname prevents readers and crawlers from receiving that redirect.

| Previous address | Permanent destination |
| --- | --- |
| `https://dockit.geekfun.club/` | [DocKit](https://www.geekfun.club/products/dockit/) |
| `https://dockit.geekfun.club/DocKit` or `/DocKit/` on the same host | [DocKit](https://www.geekfun.club/products/dockit/) |
| `https://geekfun.club/products/dockit` or `https://www.geekfun.club/products/dockit` | [DocKit](https://www.geekfun.club/products/dockit/) |
| `https://serverlessinsight.geekfun.club/` | [ServerlessInsight](https://serverlessinsight.com/) |

The old hosts need proxied DNS and valid HTTPS certificates. Use [Cloudflare redirect-only DNS](https://developers.cloudflare.com/fundamentals/manage-domains/redirect-domain/) with [Single Redirects](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/) scoped to the exact hosts and paths. Preserve query strings for DocKit. Drop them when crossing to the ServerlessInsight domain. Keep other hostnames and paths independent.

For a moved page on the current site, check `docs/public/_redirects`. Add a specific destination only after verifying the content matches. Keep the canonical destination in navigation, language alternates and the sitemap.

## Verify

Run `bash scripts/check-legacy-redirects.sh` from the repository root. The script checks HTTPS, the first status and Location, and the final response without following extra redirects. Run it separately from the local build because it checks public endpoints.

After a migration, inspect the destination in Search Console and compare referral traffic over equivalent periods. Use the original URL when reporting a broken link.
