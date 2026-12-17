import type { DesktopApp, DownloadLanguage, PackageType, installerPlatforms } from './components/download-data'

type Platform = typeof installerPlatforms[number]['id']
type GoogleTag = (command: 'event', name: 'installer_click', params: Record<string, string>) => void

let previousPath: string | undefined

// VitePress swaps pages without updating document.referrer.
export const recordPreviousPath = (relativePath: string): void => {
  previousPath = '/' + relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
}

const sourcePath = (): string => {
  if (previousPath) return previousPath
  if (!document.referrer) return '(direct)'
  const referrer = new URL(document.referrer)
  return referrer.origin === location.origin ? referrer.pathname : '(external)'
}

export const trackInstallerClick = (
  app: DesktopApp,
  platform: Platform,
  format: PackageType,
  language: DownloadLanguage,
): void => {
  const { gtag } = window as Window & { gtag?: GoogleTag }
  gtag?.('event', 'installer_click', {
    product: app.id,
    os: platform,
    package_format: format.toLowerCase(),
    release_version: app.version,
    site_language: language,
    source_path: sourcePath(),
  })
}
