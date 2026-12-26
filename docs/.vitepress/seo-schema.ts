import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { getHomeCopy } from './theme/components/home-copy'
import { getLocalizedSitePath } from './site-navigation'

const siteUrl = 'https://www.geekfun.club'
const docsRoot = fileURLToPath(new URL('..', import.meta.url))

type OfferLabels = {
  community: string
  ultimateMonthly: string
  ultimateYearly: string
}

const offerLabelsByLocale: Record<string, OfferLabels> = {
  en: {
    community: 'Community (Free forever)',
    ultimateMonthly: 'Ultimate Monthly',
    ultimateYearly: 'Ultimate Yearly',
  },
  zh: {
    community: '社区版（永久免费）',
    ultimateMonthly: '旗舰版月付',
    ultimateYearly: '旗舰版年付',
  },
  es: {
    community: 'Community (Gratis para siempre)',
    ultimateMonthly: 'Ultimate Mensual',
    ultimateYearly: 'Ultimate Anual',
  },
  ja: {
    community: 'Community（永久無料）',
    ultimateMonthly: 'Ultimate 月払い',
    ultimateYearly: 'Ultimate 年払い',
  },
  ko: {
    community: 'Community(영구 무료)',
    ultimateMonthly: 'Ultimate 월간',
    ultimateYearly: 'Ultimate 연간',
  },
  'pt-BR': {
    community: 'Community (Grátis para sempre)',
    ultimateMonthly: 'Ultimate Mensal',
    ultimateYearly: 'Ultimate Anual',
  },
}

const stripMarkdown = (input: string): string =>
  input
    .replace(/!\[[^\]]*]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()

const faqHeadingPattern =
  /^##\s+(?:faq|frequently asked questions|常见问题|perguntas frequentes|よくある質問|자주 묻는 질문|preguntas frecuentes)(?:\s|$)/i

export const getProductOffers = (lang: string): Record<string, unknown>[] => {
  const labels = offerLabelsByLocale[lang] ?? offerLabelsByLocale.en
  const pricingUrl = new URL(getLocalizedSitePath('/pricing', lang), siteUrl).href

  return [
    {
      '@type': 'Offer',
      name: labels.community,
      price: '0',
      priceCurrency: 'USD',
      url: pricingUrl,
    },
    {
      '@type': 'Offer',
      name: labels.ultimateMonthly,
      price: '9.90',
      priceCurrency: 'USD',
      url: pricingUrl,
    },
    {
      '@type': 'Offer',
      name: labels.ultimateYearly,
      price: '99.00',
      priceCurrency: 'USD',
      url: pricingUrl,
    },
  ]
}

export const anyTermOffer = (lang: string) => ({
  '@type': 'Offer',
  price: '0',
  priceCurrency: 'USD',
  url: new URL(getLocalizedSitePath('/download', lang) + '#anyterm', siteUrl).href,
})

export const upgradeSoftwareApplicationSchema = (
  schema: Record<string, unknown>,
  lang: string,
): Record<string, unknown> => ({
  ...schema,
  inLanguage: schema.inLanguage ?? lang,
  offers: getProductOffers(lang),
})

export const getDocKitSchema = (
  lang: string,
  pageUrl: string,
  description: string,
  landing: { community: string; ultimate: string },
): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'DocKit',
  url: pageUrl,
  description,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'macOS, Windows, Linux',
  featureList: [landing.community, landing.ultimate],
  screenshot: `${siteUrl}/dockit-client-ui.webp`,
  downloadUrl: new URL(getLocalizedSitePath('/download', lang) + '#dockit', siteUrl).href,
  author: { '@type': 'Organization', name: 'GEEKFUN', url: siteUrl },
  license: 'https://github.com/geek-fun/dockit/blob/master/LICENSE',
  sameAs: 'https://github.com/geek-fun/dockit',
})

export const getHomepageSchemas = (lang: string, pageUrl: string): Record<string, unknown>[] => {
  const copy = getHomeCopy(lang)
  const isZh = lang === 'zh'
  const suiteItems = [
    { id: 'sqlkit', name: 'SqlKit', path: '/products/sqlkit/' },
    { id: 'dockit', name: 'DocKit', path: '/products/dockit/' },
    { id: 'anyterm', name: 'AnyTerm', path: '/products/anyterm/' },
    { id: 'agent', name: 'Data Studio Agent', path: '/products/data-studio-agent/' },
  ] as const

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: isZh ? '极客范' : 'GEEKFUN',
    alternateName: isZh ? 'GEEKFUN' : '极客范',
    url: pageUrl,
    inLanguage: lang,
    description: copy.tagline,
    publisher: {
      '@type': 'Organization',
      name: isZh ? '极客范' : 'GEEKFUN',
      url: siteUrl,
    },
  }

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'GEEKFUN',
    inLanguage: lang,
    itemListElement: suiteItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'SoftwareApplication',
        name: item.name,
        description: copy.products[item.id],
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'macOS, Windows, Linux',
        url: new URL(getLocalizedSitePath(item.path, lang), siteUrl).href,
        offers: item.id === 'anyterm' ? [anyTermOffer(lang)] : getProductOffers(lang),
      },
    })),
  }

  return [websiteSchema, itemListSchema]
}

export const extractMarkdownFaqSchema = (
  relativePath: string,
  lang: string,
): Record<string, unknown> | null => {
  let raw: string
  try {
    raw = readFileSync(`${docsRoot}/${relativePath}`, 'utf8')
  } catch {
    return null
  }

  const withoutFrontmatter = raw.startsWith('---')
    ? raw.replace(/^---[\s\S]*?\n---\s*\n?/, '')
    : raw
  const lines = withoutFrontmatter.split(/\r?\n/)
  const startIndex = lines.findIndex((line) => faqHeadingPattern.test(line.trim()))
  if (startIndex === -1) return null

  const sectionLines: string[] = []
  for (let i = startIndex + 1; i < lines.length; i += 1) {
    const trimmed = lines[i].trim()
    if (/^##\s+/.test(trimmed) || trimmed === '---') break
    sectionLines.push(lines[i])
  }

  const items: { question: string; answer: string }[] = []
  let currentQuestion: string | null = null
  let currentAnswer: string[] = []

  const flush = () => {
    if (!currentQuestion) return
    const answer = stripMarkdown(currentAnswer.join(' '))
    if (answer) items.push({ question: stripMarkdown(currentQuestion), answer })
    currentQuestion = null
    currentAnswer = []
  }

  for (const line of sectionLines) {
    const trimmed = line.trim()
    const headingMatch = trimmed.match(/^###\s+(.+)$/)
    const boldQuestionMatch = trimmed.match(/^\*\*(.+?)\*\*$/)

    if (headingMatch) {
      flush()
      currentQuestion = headingMatch[1]
    } else if (boldQuestionMatch) {
      flush()
      currentQuestion = boldQuestionMatch[1]
    } else if (currentQuestion && trimmed) {
      currentAnswer.push(trimmed)
    }
  }
  flush()

  return getFaqSchema(items, lang)
}

export const getFaqSchema = (items: { question: string; answer: string }[], lang: string) => {
  if (items.length === 0) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  }
}
