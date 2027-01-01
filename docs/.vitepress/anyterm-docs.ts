import { getHomeCopy } from './theme/components/home-copy'

const labels = {
  'en': {
    sections: ['Getting started', 'Remote work', 'AI and access'],
    guides: {
      'installation': 'Installation',
      'first-ssh-connection': 'First SSH connection',
      'credential-vault': 'Credential vault',
      'hosts-and-routes': 'Hosts and jump routes',
      'terminal-and-tmux': 'Terminal and tmux',
      'sftp': 'SFTP and file editing',
      'remote-desktop': 'Remote desktops',
      'monitoring': 'Monitoring',
      'assistant': 'Assistant',
      'mcp': 'MCP permissions',
      'troubleshooting': 'Troubleshooting',
    },
  },
  'zh': {
    sections: ['快速上手', '远程工作', 'AI 与访问控制'],
    guides: {
      'installation': '安装与启动',
      'first-ssh-connection': '首次 SSH 连接',
      'credential-vault': '凭据保险库',
      'hosts-and-routes': '主机与跳板机',
      'terminal-and-tmux': '终端与 tmux',
      'sftp': 'SFTP 与文件编辑',
      'remote-desktop': '远程桌面',
      'monitoring': '主机监控',
      'assistant': 'AI 助手',
      'mcp': 'MCP 权限',
      'troubleshooting': '故障排查',
    },
  },
  'pt-BR': {
    sections: ['Primeiros passos', 'Trabalho remoto', 'IA e acesso'],
    guides: {
      'installation': 'Instalação',
      'first-ssh-connection': 'Primeira conexão SSH',
      'credential-vault': 'Cofre de credenciais',
      'hosts-and-routes': 'Hosts e servidores de salto',
      'terminal-and-tmux': 'Terminal e tmux',
      'sftp': 'SFTP e edição de arquivos',
      'remote-desktop': 'Área de trabalho remota',
      'monitoring': 'Monitoramento',
      'assistant': 'Assistente de IA',
      'mcp': 'Permissões do MCP',
      'troubleshooting': 'Solução de problemas',
    },
  },
  'ja': {
    sections: ['はじめに', 'リモート操作', 'AI とアクセス管理'],
    guides: {
      'installation': 'インストール',
      'first-ssh-connection': '初めての SSH 接続',
      'credential-vault': '認証情報の保管庫',
      'hosts-and-routes': 'ホストと踏み台',
      'terminal-and-tmux': 'ターミナルと tmux',
      'sftp': 'SFTP とファイル編集',
      'remote-desktop': 'リモートデスクトップ',
      'monitoring': 'モニタリング',
      'assistant': 'AI アシスタント',
      'mcp': 'MCP の権限',
      'troubleshooting': 'トラブルシューティング',
    },
  },
  'ko': {
    sections: ['시작하기', '원격 작업', 'AI 및 접근 제어'],
    guides: {
      'installation': '설치',
      'first-ssh-connection': '첫 SSH 연결',
      'credential-vault': '자격 증명 보관함',
      'hosts-and-routes': '호스트 및 점프 서버',
      'terminal-and-tmux': '터미널 및 tmux',
      'sftp': 'SFTP 및 파일 편집',
      'remote-desktop': '원격 데스크톱',
      'monitoring': '모니터링',
      'assistant': 'AI 도우미',
      'mcp': 'MCP 권한',
      'troubleshooting': '문제 해결',
    },
  },
  'es': {
    sections: ['Primeros pasos', 'Trabajo remoto', 'IA y acceso'],
    guides: {
      'installation': 'Instalación',
      'first-ssh-connection': 'Primera conexión SSH',
      'credential-vault': 'Bóveda de credenciales',
      'hosts-and-routes': 'Hosts y servidores de salto',
      'terminal-and-tmux': 'Terminal y tmux',
      'sftp': 'SFTP y edición de archivos',
      'remote-desktop': 'Escritorio remoto',
      'monitoring': 'Monitorización',
      'assistant': 'Asistente de IA',
      'mcp': 'Permisos de MCP',
      'troubleshooting': 'Solución de problemas',
    },
  },
}

const groups = [
  { icon: 'rocket', pages: ['installation', 'first-ssh-connection', 'credential-vault', 'hosts-and-routes'] },
  { icon: 'terminal', pages: ['terminal-and-tmux', 'sftp', 'remote-desktop', 'monitoring'] },
  { icon: 'shield', pages: ['assistant', 'mcp', 'troubleshooting'] },
] as const

export function anyTermDocs(lang: string, base: string) {
  const copy = labels[lang as keyof typeof labels] ?? labels.en
  const link = base + '/anyterm/'
  return {
    id: 'anyterm',
    name: 'AnyTerm',
    link,
    logo: '/anyterm/icon.webp',
    badgeIcon: 'terminal' as const,
    badge: 'SSH, SFTP, RDP, VNC',
    ecosystemLogos: [],
    ecosystemExtraCount: 0,
    quickStartLink: link + 'installation',
    quickStartLabel: copy.guides.installation,
    highlights: [
      { icon: 'terminal' as const, label: 'SSH' },
      { icon: 'layers' as const, label: 'SFTP' },
      { icon: 'plug' as const, label: 'RDP / VNC' },
      { icon: 'sparkles' as const, label: 'MCP' },
    ],
    summary: getHomeCopy(lang).products.anyterm,
    groups: groups.map(({ icon, pages }, i) => ({
      text: copy.sections[i],
      icon,
      items: pages.map(path => ({ text: copy.guides[path], link: link + path })),
    })),
    guideCount: Object.keys(copy.guides).length,
  }
}
