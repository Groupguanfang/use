// Thanks to @qichiyuhub for the routing structure this script is based on:
//   https://github.com/qichiyuhub/rule/blob/main/config/mihomo/config/config.yaml
//   https://github.com/qichiyuhub/rule/blob/main/config/honk/config.dae

const enableIPv6 = false

const sharedRuleMetadata = {
  source: 'https://github.com/qichiyuhub/rule/blob/main/config/mihomo/config/config.yaml',
  snapshotDate: '2026-11-16',
  originalScript: 'Zero的覆写脚本',
}
const sharedTemplate = {
  'proxy-groups': [
    {
      name: '🚀 默认代理',
      type: 'select',
      proxies: [
        '🔯 香港故转',
        '🔯 日本故转',
        '🔯 狮城故转',
        '🔯 美国故转',
        '♻️ 香港自动',
        '♻️ 日本自动',
        '♻️ 狮城自动',
        '♻️ 美国自动',
        '♻️ 自动选择',
        '🇭🇰 香港节点',
        '🇯🇵 日本节点',
        '🇸🇬 狮城节点',
        '🇺🇲 美国节点',
        '🌐 全部节点',
        '直连',
      ],
    },
    {
      name: '📹 YouTube',
      type: 'select',
      proxies: [
        '🔯 美国故转',
        '🔯 香港故转',
        '🔯 日本故转',
        '🔯 狮城故转',
        '♻️ 美国自动',
        '♻️ 香港自动',
        '♻️ 日本自动',
        '♻️ 狮城自动',
        '♻️ 自动选择',
        '🇭🇰 香港节点',
        '🇯🇵 日本节点',
        '🇸🇬 狮城节点',
        '🇺🇲 美国节点',
        '🌐 全部节点',
        '直连',
      ],
    },
    {
      name: '🍀 Google',
      type: 'select',
      proxies: [
        '🔯 香港故转',
        '🔯 日本故转',
        '🔯 狮城故转',
        '🔯 美国故转',
        '♻️ 香港自动',
        '♻️ 日本自动',
        '♻️ 狮城自动',
        '♻️ 美国自动',
        '♻️ 自动选择',
        '🇭🇰 香港节点',
        '🇯🇵 日本节点',
        '🇸🇬 狮城节点',
        '🇺🇲 美国节点',
        '🌐 全部节点',
        '直连',
      ],
    },
    {
      name: '🤖 AI',
      type: 'select',
      proxies: [
        '🔯 日本故转',
        '🔯 狮城故转',
        '🔯 美国故转',
        '♻️ 香港自动',
        '♻️ 日本自动',
        '♻️ 狮城自动',
        '♻️ 美国自动',
        '♻️ 自动选择',
        '🇭🇰 香港节点',
        '🇯🇵 日本节点',
        '🇸🇬 狮城节点',
        '🇺🇲 美国节点',
        '🌐 全部节点',
        '直连',
      ],
    },
    {
      name: '👨🏿‍💻 GitHub',
      type: 'select',
      proxies: [
        '🔯 香港故转',
        '🔯 日本故转',
        '🔯 狮城故转',
        '🔯 美国故转',
        '♻️ 香港自动',
        '♻️ 日本自动',
        '♻️ 狮城自动',
        '♻️ 美国自动',
        '♻️ 自动选择',
        '🇭🇰 香港节点',
        '🇯🇵 日本节点',
        '🇸🇬 狮城节点',
        '🇺🇲 美国节点',
        '🌐 全部节点',
        '直连',
      ],
    },
    {
      name: '🐬 OneDrive',
      type: 'select',
      proxies: [
        '🔯 日本故转',
        '🔯 狮城故转',
        '🔯 美国故转',
        '♻️ 香港自动',
        '♻️ 日本自动',
        '♻️ 狮城自动',
        '♻️ 美国自动',
        '♻️ 自动选择',
        '🇭🇰 香港节点',
        '🇯🇵 日本节点',
        '🇸🇬 狮城节点',
        '🇺🇲 美国节点',
        '🌐 全部节点',
        '直连',
      ],
    },
    {
      name: '🪟 Microsoft',
      type: 'select',
      proxies: [
        '🔯 日本故转',
        '🔯 狮城故转',
        '🔯 美国故转',
        '♻️ 香港自动',
        '♻️ 日本自动',
        '♻️ 狮城自动',
        '♻️ 美国自动',
        '♻️ 自动选择',
        '🇭🇰 香港节点',
        '🇯🇵 日本节点',
        '🇸🇬 狮城节点',
        '🇺🇲 美国节点',
        '🌐 全部节点',
        '直连',
      ],
    },
    {
      name: '🎵 TikTok',
      type: 'select',
      proxies: [
        '🔯 日本故转',
        '🔯 狮城故转',
        '🔯 美国故转',
        '♻️ 香港自动',
        '♻️ 日本自动',
        '♻️ 狮城自动',
        '♻️ 美国自动',
        '♻️ 自动选择',
        '🇭🇰 香港节点',
        '🇯🇵 日本节点',
        '🇸🇬 狮城节点',
        '🇺🇲 美国节点',
        '🌐 全部节点',
        '直连',
      ],
    },
    {
      name: '📲 Telegram',
      type: 'select',
      proxies: [
        '🔯 香港故转',
        '🔯 日本故转',
        '🔯 狮城故转',
        '🔯 美国故转',
        '♻️ 香港自动',
        '♻️ 日本自动',
        '♻️ 狮城自动',
        '♻️ 美国自动',
        '♻️ 自动选择',
        '🇭🇰 香港节点',
        '🇯🇵 日本节点',
        '🇸🇬 狮城节点',
        '🇺🇲 美国节点',
        '🌐 全部节点',
        '直连',
      ],
    },
    {
      name: '🎥 NETFLIX',
      type: 'select',
      proxies: [
        '🔯 狮城故转',
        '🔯 香港故转',
        '🔯 日本故转',
        '🔯 美国故转',
        '♻️ 香港自动',
        '♻️ 日本自动',
        '♻️ 狮城自动',
        '♻️ 美国自动',
        '♻️ 自动选择',
        '🇭🇰 香港节点',
        '🇯🇵 日本节点',
        '🇸🇬 狮城节点',
        '🇺🇲 美国节点',
        '🌐 全部节点',
        '直连',
      ],
    },
    {
      name: '💶 Wallet',
      type: 'select',
      proxies: [
        '🔯 日本故转',
        '🔯 香港故转',
        '🔯 狮城故转',
        '🔯 美国故转',
        '♻️ 香港自动',
        '♻️ 日本自动',
        '♻️ 狮城自动',
        '♻️ 美国自动',
        '♻️ 自动选择',
        '🇭🇰 香港节点',
        '🇯🇵 日本节点',
        '🇸🇬 狮城节点',
        '🇺🇲 美国节点',
        '🌐 全部节点',
        '直连',
      ],
    },
    {
      name: '🎮 Steam',
      type: 'select',
      proxies: [
        '🔯 香港故转',
        '🔯 日本故转',
        '🔯 狮城故转',
        '🔯 美国故转',
        '♻️ 香港自动',
        '♻️ 日本自动',
        '♻️ 狮城自动',
        '♻️ 美国自动',
        '♻️ 自动选择',
        '🇭🇰 香港节点',
        '🇯🇵 日本节点',
        '🇸🇬 狮城节点',
        '🇺🇲 美国节点',
        '🌐 全部节点',
        '直连',
      ],
    },
    {
      name: '🍎 Apple',
      type: 'select',
      proxies: [
        '🔯 香港故转',
        '🔯 日本故转',
        '🔯 狮城故转',
        '🔯 美国故转',
        '♻️ 香港自动',
        '♻️ 日本自动',
        '♻️ 狮城自动',
        '♻️ 美国自动',
        '♻️ 自动选择',
        '🇭🇰 香港节点',
        '🇯🇵 日本节点',
        '🇸🇬 狮城节点',
        '🇺🇲 美国节点',
        '🌐 全部节点',
        '直连',
      ],
    },
    {
      name: '🐟 漏网之鱼',
      type: 'select',
      proxies: [
        '🚀 默认代理',
        '🔯 香港故转',
        '🔯 日本故转',
        '🔯 狮城故转',
        '🔯 美国故转',
        '♻️ 香港自动',
        '♻️ 日本自动',
        '♻️ 狮城自动',
        '♻️ 美国自动',
        '♻️ 自动选择',
        '🇭🇰 香港节点',
        '🇯🇵 日本节点',
        '🇸🇬 狮城节点',
        '🇺🇲 美国节点',
        '🌐 全部节点',
        '直连',
      ],
    },
    {
      'name': '🇭🇰 香港节点',
      'type': 'select',
      'include-all': true,
      'filter': '(?=.*(港|HK|(?i)Hong))^((?!(台|日|韩|新|深|美)).)*$',
    },
    {
      'name': '🇯🇵 日本节点',
      'type': 'select',
      'include-all': true,
      'filter': '(?=.*(日|JP|(?i)Japan))^((?!(港|台|韩|新|美)).)*$',
    },
    {
      'name': '🇸🇬 狮城节点',
      'type': 'select',
      'include-all': true,
      'filter': '(?=.*(新加坡|坡|狮城|SG|Singapore))^((?!(台|日|韩|深|美)).)*$',
    },
    {
      'name': '🇺🇲 美国节点',
      'type': 'select',
      'include-all': true,
      'filter': '(?=.*(美|US|(?i)States|America))^((?!(港|台|韩|新|日)).)*$',
    },
    {
      'name': '🔯 香港故转',
      'type': 'fallback',
      'include-all': true,
      'interval': 300,
      'filter': '(?=.*(港|HK|(?i)Hong))^((?!(台|日|韩|新|深|美)).)*$',
    },
    {
      'name': '🔯 日本故转',
      'type': 'fallback',
      'include-all': true,
      'interval': 300,
      'filter': '(?=.*(日|JP|(?i)Japan))^((?!(港|台|韩|新|美)).)*$',
    },
    {
      'name': '🔯 狮城故转',
      'type': 'fallback',
      'include-all': true,
      'interval': 300,
      'filter': '(?=.*(新加坡|坡|狮城|SG|Singapore))^((?!(台|日|韩|深|美)).)*$',
    },
    {
      'name': '🔯 美国故转',
      'type': 'fallback',
      'include-all': true,
      'interval': 300,
      'filter': '(?=.*(美|US|(?i)States|America))^((?!(港|台|韩|新|日)).)*$',
    },
    {
      'name': '♻️ 香港自动',
      'type': 'url-test',
      'include-all': true,
      'tolerance': 20,
      'interval': 300,
      'filter': '(?=.*(港|HK|(?i)Hong))^((?!(台|日|韩|新|深|美)).)*$',
    },
    {
      'name': '♻️ 日本自动',
      'type': 'url-test',
      'include-all': true,
      'tolerance': 20,
      'interval': 300,
      'filter': '(?=.*(日|JP|(?i)Japan))^((?!(港|台|韩|新|美)).)*$',
    },
    {
      'name': '♻️ 狮城自动',
      'type': 'url-test',
      'include-all': true,
      'tolerance': 20,
      'interval': 300,
      'filter': '(?=.*(新加坡|坡|狮城|SG|Singapore))^((?!(港|台|韩|日|美)).)*$',
    },
    {
      'name': '♻️ 美国自动',
      'type': 'url-test',
      'include-all': true,
      'tolerance': 20,
      'interval': 300,
      'filter': '(?=.*(美|US|(?i)States|America))^((?!(港|台|日|韩|新)).)*$',
    },
    {
      'name': '♻️ 自动选择',
      'type': 'url-test',
      'include-all': true,
      'tolerance': 20,
      'interval': 300,
      'filter': '^((?!(直连)).)*$',
    },
    {
      'name': '🌐 全部节点',
      'type': 'select',
      'include-all': true,
    },
  ],
  'rules': [
    'AND,((RULE-SET,cn!_domain),(DST-PORT,443),(NETWORK,UDP)),REJECT',
    'RULE-SET,private_ip,直连,no-resolve',
    'RULE-SET,private_domain,直连',
    'RULE-SET,ai_domain,🤖 AI',
    'RULE-SET,youtube_domain,📹 YouTube',
    'RULE-SET,google_domain,🍀 Google',
    'RULE-SET,github_domain,👨🏿‍💻 GitHub',
    'RULE-SET,onedrive_domain,🐬 OneDrive',
    'RULE-SET,microsoftcn_domain,直连',
    'RULE-SET,microsoft_domain,🪟 Microsoft',
    'RULE-SET,applecn_domain,直连',
    'RULE-SET,apple_domain,🍎 Apple',
    'RULE-SET,telegram_domain,📲 Telegram',
    'RULE-SET,tiktok_domain,🎵 TikTok',
    'RULE-SET,netflix_domain,🎥 NETFLIX',
    'RULE-SET,paypal_domain,💶 Wallet',
    'RULE-SET,binance_domain,💶 Wallet',
    'RULE-SET,okx_domain,💶 Wallet',
    'RULE-SET,usd_domain,💶 Wallet',
    'RULE-SET,steamcn_domain,直连',
    'RULE-SET,steam_domain,🎮 Steam',
    'RULE-SET,cn!_domain,🚀 默认代理',
    'RULE-SET,google_ip,🍀 Google',
    'RULE-SET,apple_ip,🍎 Apple',
    'RULE-SET,telegram_ip,📲 Telegram',
    'RULE-SET,netflix_ip,🎥 NETFLIX',
    'RULE-SET,cn_ip,直连',
    'MATCH,🐟 漏网之鱼',
  ],
  'rule-providers': {
    'fakeipfilter_cn': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'text',
      url: 'https://raw.githubusercontent.com/qichiyuhub/rule/refs/heads/main/rules/fakeipfilter-cn.list',
    },
    'fakeipfilter_!cn': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'text',
      url: 'https://raw.githubusercontent.com/qichiyuhub/rule/refs/heads/main/rules/fakeipfilter-!cn.list',
    },
    'private_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/private.mrs',
    },
    'ai_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/category-ai-!cn.mrs',
    },
    'youtube_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/youtube.mrs',
    },
    'google_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/google.mrs',
    },
    'github_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/github.mrs',
    },
    'onedrive_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/onedrive.mrs',
    },
    'microsoftcn_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/microsoft@cn.mrs',
    },
    'microsoft_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/microsoft.mrs',
    },
    'applecn_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/apple@cn.mrs',
    },
    'apple_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/apple.mrs',
    },
    'telegram_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/telegram.mrs',
    },
    'tiktok_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/tiktok.mrs',
    },
    'netflix_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/netflix.mrs',
    },
    'paypal_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/paypal.mrs',
    },
    'binance_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/binance.mrs',
    },
    'okx_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/okx.mrs',
    },
    'usd_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/category-cryptocurrency.mrs',
    },
    'steamcn_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/steam@cn.mrs',
    },
    'steam_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/steam.mrs',
    },
    'cn!_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/geolocation-!cn.mrs',
    },
    'cn_domain': {
      type: 'http',
      interval: 86400,
      behavior: 'domain',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geosite/cn.mrs',
    },
    'google_ip': {
      type: 'http',
      interval: 86400,
      behavior: 'ipcidr',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geoip/google.mrs',
    },
    'apple_ip': {
      type: 'http',
      interval: 86400,
      behavior: 'ipcidr',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo-lite/geoip/apple.mrs',
    },
    'telegram_ip': {
      type: 'http',
      interval: 86400,
      behavior: 'ipcidr',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geoip/telegram.mrs',
    },
    'netflix_ip': {
      type: 'http',
      interval: 86400,
      behavior: 'ipcidr',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geoip/netflix.mrs',
    },
    'cn_ip': {
      type: 'http',
      interval: 86400,
      behavior: 'ipcidr',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geoip/cn.mrs',
    },
    'private_ip': {
      type: 'http',
      interval: 86400,
      behavior: 'ipcidr',
      format: 'mrs',
      url: 'https://github.com/MetaCubeX/meta-rules-dat/raw/refs/heads/meta/geo/geoip/private.mrs',
    },
  },
}
const zeroOverride = (() => {
  const main = (config) => {
    const list = value => (Array.isArray(value)
      ? value
      : [])
    const object = value =>
      value && typeof value === 'object' && !Array.isArray(value)
        ? value
        : {}

    const upsertByName = (items, additions, names) => {
      const nameSet = new Set(names)
      const kept = list(items).filter(
        item => !item || !nameSet.has(item.name),
      )
      return [
        ...additions,
        ...kept,
      ]
    }

    const mergeStrings = (current, additions) => {
      const next = list(current).slice()
      for (const item of additions) {
        if (!next.includes(item)) next.push(item)
      }
      return next
    }

    // ===== 代理节点 =====
    config.proxies = upsertByName(
      config.proxies,
      [
        {
          name: 'Lazycat Client',
          type: 'socks5',
          server: '127.0.0.1',
          port: 31085,
        },
      ],
      ['Lazycat Client'],
    )

    // ===== 代理组 =====
    config['proxy-groups'] = upsertByName(
      config['proxy-groups'],
      [
        {
          name: 'Lazycat',
          type: 'select',
          proxies: ['DIRECT', 'Lazycat Client'],
        },
      ],
      ['Lazycat'],
    )

    // ===== DNS =====
    config.ipv6 = enableIPv6
    config.dns = object(config.dns)
    config.dns.ipv6 = enableIPv6

    config.dns['fake-ip-filter'] = mergeStrings(
      config.dns['fake-ip-filter'],
      ['+.lazycat.cloud'],
    )

    config.dns['fake-ip-filter-rule'] = mergeStrings(
      config.dns['fake-ip-filter-rule'],
      [
        'DOMAIN-KEYWORD,heiyu.space,fake-ip',
        'DOMAIN-SUFFIX,lazycat.cloud,real-ip',
      ],
    )

    // ===== TUN =====
    config.tun = object(config.tun)

    // 这两项必须从 route-exclude 中移除，否则流量不会进入 TUN
    const removedRouteExclude = new Set([
      'fc00::/7',
      'fc03:1136:3800::/40',
    ])

    config.tun['route-exclude-address'] = list(
      config.tun['route-exclude-address'],
    ).filter(address => !removedRouteExclude.has(address))

    config.tun['route-exclude-address'] = mergeStrings(
      config.tun['route-exclude-address'],
      ['6.6.6.6/32', '2000::6666/128'],
    )

    // ===== Rules =====
    const priorityRules = [
      'PROCESS-NAME,WeChat,DIRECT',
      'PROCESS-NAME,WeChatAppEx,DIRECT',
      'PROCESS-NAME,WeChatAppEx Helper,DIRECT',
      'PROCESS-NAME,WeChatAppEx Helper (Renderer),DIRECT',
      'PROCESS-NAME,WeChatHelper,DIRECT',
      'DOMAIN-KEYWORD,heiyu.space,Lazycat',
      'IP-CIDR6,fc03:1136:3800::/40,Lazycat,no-resolve',
    ]
    config.rules = [
      ...priorityRules,
      ...list(config.rules).filter(rule => !priorityRules.includes(rule)),
    ]

    return config
  }
  return main
})()

function main(config) {
  const clone = value => JSON.parse(JSON.stringify(value))
  const list = value => Array.isArray(value)
    ? value
    : []
  const localNames = ['直连', 'Lazycat Client']
  const localFilter = '^(直连|Lazycat Client)$'
  const groups = clone(sharedTemplate['proxy-groups'])
  const dnsProviderNames = new Set()
  const collectDnsProviders = (value) => {
    if (typeof value === 'string' && value.startsWith('rule-set:')) {
      for (const name of value.slice('rule-set:'.length).split(',')) {
        dnsProviderNames.add(name.trim())
      }
    }
    else if (Array.isArray(value)) {
      value.forEach(collectDnsProviders)
    }
    else if (value && typeof value === 'object') {
      for (const [key, item] of Object.entries(value)) {
        collectDnsProviders(key)
        collectDnsProviders(item)
      }
    }
  }
  collectDnsProviders(config.dns)
  const dnsProviders = {}
  for (const name of dnsProviderNames) {
    if (config['rule-providers'] && config['rule-providers'][name]) {
      dnsProviders[name] = config['rule-providers'][name]
    }
  }
  const proxyNames = list(config.proxies)
    .filter(proxy => proxy && !localNames.includes(proxy.name))
    .map(proxy => proxy.name)
  const hasProviders = Object.keys(config['proxy-providers'] || {}).length > 0

  for (const group of groups) {
    if (!group['include-all']) continue
    group['exclude-filter'] = localFilter
    if (!group.filter || hasProviders) continue
    const matcher = new RegExp(group.filter.replace(/\(\?i\)/g, ''), 'i')
    if (proxyNames.some(name => matcher.test(name))) continue
    delete group['include-all']
    delete group.filter
    delete group['exclude-filter']
    group.proxies = ['🌐 全部节点']
  }

  groups.push({
    name: '🇨🇳 国内网站',
    type: 'select',
    proxies: ['直连'],
  })

  config.proxies = [
    ...list(config.proxies).filter(proxy => proxy && proxy.name !== '直连'),
    { name: '直连', type: 'direct' },
  ]
  config['proxy-groups'] = groups
  config['rule-providers'] = {
    ...dnsProviders,
    ...clone(sharedTemplate['rule-providers']),
  }
  const domesticProviders = [
    'microsoftcn_domain',
    'applecn_domain',
    'steamcn_domain',
    'cn_ip',
  ]
  config.rules = sharedTemplate.rules.map((rule) => {
    const parts = rule.split(',')
    if (parts[0] === 'RULE-SET' && domesticProviders.includes(parts[1])) {
      parts[2] = '🇨🇳 国内网站'
      return parts.join(',')
    }
    return rule
  })

  const result = zeroOverride(config) || config
  for (const group of list(result['proxy-groups'])) {
    if (group.name === 'Lazycat') group.name = '🐱 懒猫微服'
  }
  result.rules = list(result.rules).map(rule =>
    rule.replace(/,Lazycat(?=,no-resolve$|$)/, ',🐱 懒猫微服'),
  )
  return result
}
