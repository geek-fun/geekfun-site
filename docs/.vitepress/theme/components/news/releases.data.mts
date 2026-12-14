import { createContentLoader } from 'vitepress'
import { blogDate } from '../../../blog'
import {
  extractGitHubReleaseUrl,
  extractReleaseVersion,
  getNewsProductId,
  type NewsFrontmatter,
  type NewsRelease,
} from '../../../news'

declare const data: NewsRelease[]
export { data }

export default createContentLoader<NewsRelease[]>(['news/*.md', 'zh/news/*.md'], {
  includeSrc: true,
  transform: (pages) =>
    pages
      .map(({ url, src, frontmatter }) => {
        const fm = frontmatter as NewsFrontmatter
        const product = getNewsProductId(url, fm.product)
        return {
          url,
          title: fm.title ?? '',
          description: fm.summary ?? fm.description,
          date: blogDate(fm.date),
          product,
          version: extractReleaseVersion(url, fm.version),
          githubUrl: extractGitHubReleaseUrl(src, product, fm.githubUrl),
        }
      })
      .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '') || a.url.localeCompare(b.url)),
})
