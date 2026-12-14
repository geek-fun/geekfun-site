import { getLocalizedEditorialCopy } from '../editorial-copy'

export type NewsCopy = {
  title: string
  description: string
  sourceNote?: string
  latestReleases: string
  allReleases: string
  filterLabel: string
  filterAll: string
  count: (total: number) => string
  readNotes: string
  download: string
  downloadProduct: (productName: string) => string
  github: string
  githubRelease: string
  backToNews: string
  newerRelease: string
  olderRelease: string
  pagerLabel: string
  patchSummary: (total: number) => string
  emptyFilter: string
}

const localizedNewsUi: Record<string, Omit<NewsCopy, 'title' | 'description' | 'sourceNote'>> = {
  'pt-BR': {
    latestReleases: 'Últimas versões',
    allReleases: 'Histórico de versões',
    filterLabel: 'Filtrar versões por produto',
    filterAll: 'Todos',
    count: (total) => `${total} ${total === 1 ? 'versão' : 'versões'}`,
    readNotes: 'Notas da versão',
    download: 'Download',
    downloadProduct: (name) => `Baixar ${name}`,
    github: 'GitHub',
    githubRelease: 'Release no GitHub',
    backToNews: 'Todas as versões',
    newerRelease: 'Versão mais recente',
    olderRelease: 'Versão anterior',
    pagerLabel: 'Navegação de versões',
    patchSummary: (total) => `${total} atualizações anteriores da linha v0.9.x (v0.9.1 – v0.9.10)`,
    emptyFilter: 'Nenhuma versão encontrada para este produto.',
  },
  ja: {
    latestReleases: '最新リリース',
    allReleases: 'リリース履歴',
    filterLabel: '製品別にリリースを絞り込む',
    filterAll: 'すべて',
    count: (total) => `${total} 件`,
    readNotes: 'リリースノート',
    download: 'ダウンロード',
    downloadProduct: (name) => `${name} をダウンロード`,
    github: 'GitHub',
    githubRelease: 'GitHub リリース',
    backToNews: 'すべてのリリース',
    newerRelease: '新しいリリース',
    olderRelease: '前のリリース',
    pagerLabel: 'リリース間の移動',
    patchSummary: (total) => `v0.9.x のパッチリリース ${total} 件（v0.9.1 – v0.9.10）`,
    emptyFilter: 'この製品のリリースはまだありません。',
  },
  ko: {
    latestReleases: '최신 릴리스',
    allReleases: '릴리스 기록',
    filterLabel: '제품별 릴리스 필터',
    filterAll: '전체',
    count: (total) => `릴리스 ${total}개`,
    readNotes: '릴리스 노트',
    download: '다운로드',
    downloadProduct: (name) => `${name} 다운로드`,
    github: 'GitHub',
    githubRelease: 'GitHub 릴리스',
    backToNews: '전체 릴리스',
    newerRelease: '최신 릴리스',
    olderRelease: '이전 릴리스',
    pagerLabel: '릴리스 탐색',
    patchSummary: (total) => `이전 v0.9.x 패치 릴리스 ${total}개 (v0.9.1 – v0.9.10)`,
    emptyFilter: '이 제품에 대한 릴리스가 없습니다.',
  },
  es: {
    latestReleases: 'Últimas versiones',
    allReleases: 'Historial de versiones',
    filterLabel: 'Filtrar versiones por producto',
    filterAll: 'Todo',
    count: (total) => `${total} ${total === 1 ? 'versión' : 'versiones'}`,
    readNotes: 'Notas de versión',
    download: 'Descargar',
    downloadProduct: (name) => `Descargar ${name}`,
    github: 'GitHub',
    githubRelease: 'Versión en GitHub',
    backToNews: 'Todas las versiones',
    newerRelease: 'Versión más reciente',
    olderRelease: 'Versión anterior',
    pagerLabel: 'Navegación entre versiones',
    patchSummary: (total) => `${total} versiones menores anteriores de la serie v0.9.x (v0.9.1 – v0.9.10)`,
    emptyFilter: 'No se encontraron versiones para este producto.',
  },
}

const zhCopy: NewsCopy = {
  title: '新闻',
  description: 'DocKit、SqlKit 与 GEEKFUN 开源项目的版本发布、功能更新与社区动态。',
  latestReleases: '最新版本',
  allReleases: '版本动态',
  filterLabel: '按产品筛选版本',
  filterAll: '全部',
  count: (total) => `共 ${total} 个版本`,
  readNotes: '查看更新说明',
  download: '下载',
  downloadProduct: (name) => `下载 ${name}`,
  github: 'GitHub',
  githubRelease: 'GitHub 发布',
  backToNews: '全部动态',
  newerRelease: '较新版本',
  olderRelease: '较早版本',
  pagerLabel: '版本导航',
  patchSummary: (total) => `${total} 个早期 v0.9.x 补丁版本（v0.9.1 – v0.9.10）`,
  emptyFilter: '当前产品暂无版本记录。',
}

const enCopy: NewsCopy = {
  title: 'News',
  description: 'Product releases, feature updates, and milestones from the GEEKFUN team.',
  latestReleases: 'Latest releases',
  allReleases: 'Release history',
  filterLabel: 'Filter releases by product',
  filterAll: 'All',
  count: (total) => `${total} ${total === 1 ? 'release' : 'releases'}`,
  readNotes: 'Release notes',
  download: 'Download',
  downloadProduct: (name) => `Download ${name}`,
  github: 'GitHub',
  githubRelease: 'GitHub release',
  backToNews: 'All releases',
  newerRelease: 'Newer release',
  olderRelease: 'Older release',
  pagerLabel: 'Release navigation',
  patchSummary: (total) => `${total} earlier v0.9.x patch releases (v0.9.1 – v0.9.10)`,
  emptyFilter: 'No releases found for this product.',
}

export const getNewsCopy = (lang: string): NewsCopy => {
  const localized = getLocalizedEditorialCopy(lang)
  const ui = localizedNewsUi[lang]
  if (localized && ui) {
    return {
      title: localized.news,
      description: localized.newsDesc,
      sourceNote: localized.newsSource,
      ...ui,
    }
  }
  return lang.startsWith('zh') ? zhCopy : enCopy
}
