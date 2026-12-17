export type NewsProductId = 'dockit' | 'sqlkit' | 'data-studio-agent' | 'community'

export type NewsFrontmatter = {
  title?: string
  description?: string
  summary?: string
  date?: string | Date
  product?: NewsProductId
  version?: string
  githubUrl?: string
}

export type NewsRelease = {
  url: string
  title: string
  description?: string
  date?: string
  product: NewsProductId
  version?: string
  githubUrl?: string
}

export type NewsProductMeta = {
  id: NewsProductId
  name: string
  logo: string
  downloadHash?: string
  repoUrl?: string
}

export type PatchRelease = {
  version: string
  date: string
  githubUrl: string
  title: { en: string; zh: string }
  summary: { en: string; zh: string }
}

export const NEWS_PRODUCTS: Record<NewsProductId, NewsProductMeta> = {
  dockit: {
    id: 'dockit',
    name: 'DocKit',
    logo: '/dockit-icon.webp',
    downloadHash: 'dockit',
    repoUrl: 'https://github.com/geek-fun/dockit',
  },
  sqlkit: {
    id: 'sqlkit',
    name: 'SqlKit',
    logo: '/sqlkit-icon.webp',
    downloadHash: 'sqlkit',
    repoUrl: 'https://github.com/geek-fun/sqlkit',
  },
  'data-studio-agent': {
    id: 'data-studio-agent',
    name: 'Data Studio Agent',
    logo: '/data-studio-agent.svg',
    downloadHash: 'developer-tools',
    repoUrl: 'https://github.com/geek-fun/data-studio-agent',
  },
  community: {
    id: 'community',
    name: 'GEEKFUN',
    logo: '/geekfun-icon.webp',
    repoUrl: 'https://github.com/geek-fun',
  },
}

export const isNewsArticle = (path: string): boolean => /^(zh\/)?news\/[^/]+\.md$/.test(path)

export const getNewsSlug = (pathOrUrl: string): string =>
  pathOrUrl
    .replace(/^\/?(?:zh\/)?news\//, '')
    .replace(/\.md$/, '')
    .replace(/\.html$/, '')

export const getNewsProductId = (pathOrUrl: string, explicit?: NewsProductId): NewsProductId => {
  if (explicit && Object.hasOwn(NEWS_PRODUCTS, explicit)) return explicit
  const slug = getNewsSlug(pathOrUrl).toLowerCase()
  if (slug.startsWith('sqlkit')) return 'sqlkit'
  if (slug.startsWith('dockit')) return 'dockit'
  if (slug.startsWith('data-studio-agent') || slug.startsWith('mcp')) return 'data-studio-agent'
  return 'community'
}

export const extractReleaseVersion = (pathOrUrl: string, explicit?: string): string | undefined => {
  if (explicit) return explicit.startsWith('v') ? explicit : `v${explicit}`
  const slug = getNewsSlug(pathOrUrl)
  const match = slug.match(/-v(\d+)-(\d+)(?:-(\d+))?(?=-|$)/i)
  if (!match) return undefined
  const [, major, minor, patch] = match
  return patch !== undefined ? `v${major}.${minor}.${patch}` : `v${major}.${minor}`
}

export const extractGitHubReleaseUrl = (
  src: string | undefined,
  product: NewsProductId,
  explicit?: string,
): string | undefined => {
  if (explicit) return explicit
  if (!src) return undefined
  const repo = product === 'sqlkit' ? 'sqlkit' : product === 'dockit' ? 'dockit' : undefined
  if (!repo) return undefined
  const tagMatch = src.match(
    new RegExp(`https://github\\.com/geek-fun/${repo}/releases/tag/v[0-9]+\\.[0-9]+(?:\\.[0-9]+)?`),
  )
  if (tagMatch) return tagMatch[0]
  const releasesMatch = src.match(new RegExp(`https://github\\.com/geek-fun/${repo}/releases\\b`))
  return releasesMatch?.[0]
}

export const DOCKIT_V09_PATCHES: PatchRelease[] = [
  {
    version: 'v0.9.10',
    date: '2026-04-28',
    githubUrl: 'https://github.com/geek-fun/dockit/releases/tag/v0.9.10',
    title: {
      en: 'Smarter auto-completion, Data Studio Agent & cross-app auth',
      zh: '智能补全、Data Studio Agent 与跨应用认证',
    },
    summary: {
      en: 'Key/value-aware Elasticsearch completion, spec-driven Ctrl+D docs, rebuilt streaming Data Studio AI agent, dockit:// auth deep links, and completed shadcn-vue migration.',
      zh: '区分键位/值位的 Elasticsearch 补全、规范驱动的 Ctrl+D 文档、重构流式 Data Studio Agent、dockit:// 深度链接登录，并完成 shadcn-vue 迁移。',
    },
  },
  {
    version: 'v0.9.9',
    date: '2026-04-28',
    githubUrl: 'https://github.com/geek-fun/dockit/releases/tag/v0.9.9',
    title: {
      en: 'DynamoDB SSO, credential profiles & DSL auto-completion',
      zh: 'DynamoDB SSO、凭证化连接与 DSL 补全',
    },
    summary: {
      en: 'AWS SSO and AssumeRole support, AWS profile and env-var credentials, 313 spec-compliance completion tests, unified searchable select, and rustls-webpki CVE fix.',
      zh: '支持 AWS SSO 与 AssumeRole、AWS 配置文件及环境变量凭证、新增 313 个规范兼容补全测试、统一可搜索下拉组件，并修复 rustls-webpki CVE 漏洞。',
    },
  },
  {
    version: 'v0.9.8',
    date: '2026-04-22',
    githubUrl: 'https://github.com/geek-fun/dockit/releases/tag/v0.9.8',
    title: {
      en: 'Keyboard navigation & history view accessibility',
      zh: '键盘导航与历史视图无障碍改进',
    },
    summary: {
      en: 'Keyboard navigation and a clearer empty-state CTA in query history, plus Elasticsearch node state and index management refinements.',
      zh: '为查询历史加入键盘导航和更清晰的空状态引导，并改进 Elasticsearch 节点状态显示与索引管理体验。',
    },
  },
  {
    version: 'v0.9.7',
    date: '2026-04-20',
    githubUrl: 'https://github.com/geek-fun/dockit/releases/tag/v0.9.7',
    title: {
      en: 'Connection cloning, query parameter autocomplete & import creation',
      zh: '连接克隆、查询参数补全与导入自动建表',
    },
    summary: {
      en: 'One-click connection cloning, Elasticsearch query parameter value autocomplete, and automatic index or table creation during import.',
      zh: '支持一键复制连接、Elasticsearch 查询参数值自动补全，以及导入时自动创建不存在的索引或表。',
    },
  },
  {
    version: 'v0.9.6',
    date: '2026-04-14',
    githubUrl: 'https://github.com/geek-fun/dockit/releases/tag/v0.9.6',
    title: {
      en: 'Updater install fix',
      zh: '修复更新安装问题',
    },
    summary: {
      en: 'Re-fetches a fresh signed URL before downloading updates to prevent expired-URL upgrade failures.',
      zh: '下载更新前重新获取签名 URL，避免因链接过期导致首次升级失败。',
    },
  },
  {
    version: 'v0.9.5',
    date: '2026-04-14',
    githubUrl: 'https://github.com/geek-fun/dockit/releases/tag/v0.9.5',
    title: {
      en: 'CI & release pipeline hardening',
      zh: '强化 CI 与发布流水线',
    },
    summary: {
      en: 'Runs CI checks on pushes to master and gates release publishing until every platform build succeeds.',
      zh: '推送到 master 时自动执行 CI 校验，并要求全平台构建成功后才发布版本。',
    },
  },
  {
    version: 'v0.9.4',
    date: '2026-04-14',
    githubUrl: 'https://github.com/geek-fun/dockit/releases/tag/v0.9.4',
    title: {
      en: 'Connection sorting, filtering & update progress',
      zh: '连接排序筛选与更新进度显示',
    },
    summary: {
      en: 'Connection list sort/filter controls, percentage progress bar during updates, and Windows keyboard shortcut fixes.',
      zh: '连接列表新增排序和筛选控制、更新下载安装进度条，并修复 Windows 平台快捷键问题。',
    },
  },
  {
    version: 'v0.9.3',
    date: '2026-04-08',
    githubUrl: 'https://github.com/geek-fun/dockit/releases/tag/v0.9.3',
    title: {
      en: 'Windows shortcut fixes',
      zh: 'Windows 快捷键修复',
    },
    summary: {
      en: 'Maintenance release with keyboard shortcut fixes for Windows platforms.',
      zh: '维护版本，修复 Windows 平台键盘快捷键问题。',
    },
  },
  {
    version: 'v0.9.2',
    date: '2026-04-06',
    githubUrl: 'https://github.com/geek-fun/dockit/releases/tag/v0.9.2',
    title: {
      en: 'Auto-updater fixes & shortcut dialog',
      zh: '自动更新修复与快捷键面板',
    },
    summary: {
      en: 'Fixed latest.json manifest uploads for the updater and added a keyboard shortcuts dialog.',
      zh: '修复自动更新 latest.json 上传问题，并新增快捷键面板对话框。',
    },
  },
  {
    version: 'v0.9.1',
    date: '2026-03-25',
    githubUrl: 'https://github.com/geek-fun/dockit/releases/tag/v0.9.1',
    title: {
      en: 'Elasticsearch API Key auth & completion fixes',
      zh: 'Elasticsearch API Key 认证与补全修复',
    },
    summary: {
      en: 'Added API Key authentication for Elasticsearch clusters and fixed editor auto-completion issues.',
      zh: '为 Elasticsearch 连接加入 API Key 认证，并修复编辑器自动补全问题。',
    },
  },
]
