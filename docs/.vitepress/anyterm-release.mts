import { ANYTERM_VERSION } from './theme/version'

// Resolve the desktop installers once for the static site, never in the visitor's browser.
type Release = {
  tag_name: string
  draft: boolean
  prerelease: boolean
  assets: { name: string; browser_download_url: string }[]
}

const repo = 'geek-fun/AnyTerm'

const fallbackAnyTermRelease = (version = ANYTERM_VERSION) => {
  const root = `https://github.com/${repo}/releases/download/v${version}`
  return {
    version,
    installers: {
      dmg: `${root}/AnyTerm_${version}_universal.dmg`,
      exe: `${root}/AnyTerm_${version}_x64-setup.exe`,
      msi: `${root}/AnyTerm_${version}_x64_en-US.msi`,
      deb: `${root}/AnyTerm_${version}_amd64.deb`,
      rpm: `${root}/AnyTerm-${version}-1.x86_64.rpm`,
      appImage: `${root}/AnyTerm_${version}_amd64.AppImage`,
    },
  }
}

export function selectAnyTermRelease(release: Release) {
  const tag = release.tag_name
  if (!/^v\d+\.\d+\.\d+$/.test(tag) || release.draft || release.prerelease) return null
  const suffixes = {
    dmg: '_universal.dmg', exe: '_x64-setup.exe', msi: '_x64_en-US.msi',
    deb: '_amd64.deb', rpm: '-1.x86_64.rpm', appImage: '_amd64.AppImage',
  }
  const version = tag.slice(1)
  const installers = {} as Record<keyof typeof suffixes, string>
  for (const key of Object.keys(suffixes) as (keyof typeof suffixes)[]) {
    const suffix = suffixes[key]
    const asset = release.assets.find(({ name, browser_download_url }) =>
      name.match(/^any-?term[_-](.+)$/i)?.[1] === version + suffix
      && browser_download_url === `https://github.com/${repo}/releases/download/${tag}/${name}`)
    // Older releases had Apple Silicon packages only and inconsistent file versions.
    if (!asset) return null
    installers[key] = asset.browser_download_url
  }
  return { version, installers }
}

export async function latestAnyTermRelease() {
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      signal: AbortSignal.timeout(6000),
      headers: process.env.GH_TOKEN ? { Authorization: `Bearer ${process.env.GH_TOKEN}` } : {},
    })
    if (!response.ok) throw new Error(`GitHub HTTP ${response.status}`)
    const release = selectAnyTermRelease(await response.json())
    if (release) return release
    console.warn(`No newer complete AnyTerm release returned. Using pinned v${ANYTERM_VERSION}.`)
  } catch (error) {
    console.warn(`Could not query AnyTerm release API. Using pinned v${ANYTERM_VERSION}.`, String(error))
  }
  return fallbackAnyTermRelease()
}
