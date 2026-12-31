window.__ModuleLoader__.load({
  id: 'dsh-design-muse',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useEffect, useRef, useState } = React

    const PANEL_ID = 'design-muse'
    const STATUS_URL = '/plugins/dsh-design-muse/status'
    const GENERATE_URL = '/plugins/dsh-design-muse/generate'
    const ARCHIVE_KEY = 'dsh.design-muse.archive.v1'
    const ARCHIVE_LIMIT = 30

    // ---------------------------------------------------------------------
    // Locale: follow the host's locale service; fall back to Chinese.
    // ---------------------------------------------------------------------
    let activeLocale = 'zh'
    const localeListeners = new Set()
    function normalizeLocale(id) {
      return /^en(?:$|[-_])/i.test(String(id || '')) ? 'en' : 'zh'
    }
    function applyHostLocale(id) {
      const next = normalizeLocale(id)
      if (next === activeLocale) return
      activeLocale = next
      for (const listener of [...localeListeners]) listener()
    }
    function useHostLocale() {
      const [value, setValue] = useState(activeLocale)
      useEffect(() => {
        const update = () => setValue(activeLocale)
        localeListeners.add(update)
        update()
        return () => { localeListeners.delete(update) }
      }, [])
      return value
    }

    const EN = {
      '设计创意灵感助手': 'Design ideation companion',
      '灵感缪斯': 'Design Muse',
      '把一个需求，变成三种看世界的方式。': 'One brief, three ways of seeing.',
      '从一个模糊的念头，到三套有洞察、有画面、有文案的创意方向。': 'From a half-formed thought to three directions with insight, imagery and finished copy.',
      '创作台': 'Studio',
      '灵感档案': 'Archive',
      '主导航': 'Primary navigation',
      '模型服务状态': 'Model service status',
      '正在检查模型…': 'Checking model…',
      'AI 已就绪': 'AI ready',
      '模型不可用': 'Model unavailable',
      '你的设计需求': 'Your design brief',
      '必填': 'Required',
      '写下产品、品牌、活动或空间的需求，越具体越好。': 'Describe the product, brand, campaign or space. The more specific, the better.',
      '例如：为云南咖啡品牌设计一套春季限定挂耳礼盒，面向 25–35 岁都市白领，预算友好，希望有记忆点。': 'e.g. A spring limited-edition drip-bag coffee gift box for a Yunnan roaster, for urban professionals aged 25–35, affordable but memorable.',
      '先写下你的设计需求（至少 4 个字）。': 'Write your design brief first (at least a few words).',
      '试试这些': 'Try one',
      '中秋茶叶礼盒 · 宋韵轻礼': 'Mid-Autumn tea gift · quiet Song elegance',
      '独立咖啡店 · 邻里手作': 'Neighbourhood café · handmade warmth',
      '户外蓝牙音箱 · 轻户外': 'Outdoor speaker · soft adventure',
      '美术馆年度展 · 流动的城市': 'Museum annual show · Moving City',
      '补充设定': 'Optional details',
      '可选': 'optional',
      '项目类型': 'Project type',
      '品牌 / 包装 / 海报 / 产品 / 空间': 'Brand / packaging / poster / product / space',
      '目标人群': 'Audience',
      '年龄、城市、偏好、购买场景': 'Age, city, taste, buying occasion',
      '创意气质': 'Creative mood',
      '关键词 / 限制': 'Keywords / constraints',
      '材质、预算、必须包含的元素…': 'Materials, budget, must-have elements…',
      '不限定': 'Open',
      '克制高级': 'Restrained premium',
      '温暖治愈': 'Warm & comforting',
      '先锋实验': 'Experimental',
      '年轻有趣': 'Playful & young',
      '东方诗意': 'Poetic Eastern',
      '激发 3 个灵感': 'Spark 3 directions',
      '再激发 3 个灵感': 'Spark 3 fresh directions',
      '生成中…': 'Generating…',
      '重置': 'Reset',
      'Ctrl / ⌘ + Enter 快速生成': 'Ctrl / ⌘ + Enter to generate',
      '需求只会发送到当前配置的模型；档案保存在本机浏览器。': 'Briefs go only to your configured model. The archive stays in this browser.',
      '创意现场': 'The creative table',
      '先给一个需求，剩下的交给好奇。': 'Start with a brief. Let curiosity do the rest.',
      '灵感缪斯会给出三种拉开差异的创意路径，并用洞察、概念故事、配色与文案把它们讲清楚。': 'Design Muse proposes three genuinely different routes, then makes each one concrete through insight, story, palette and copy.',
      '选择一个示例，或写下你的需求开始。': 'Pick an example, or write your own brief to begin.',
      '01 洞察': '01 Insight',
      '从人群与场景里找到那个未被说出的理由。': 'Find the unspoken reason inside an audience and a moment.',
      '02 概念': '02 Concept',
      '用一个具体的隐喻或行动，把理由变成可感知的世界。': 'Turn that reason into a tangible world through one concrete metaphor or action.',
      '03 文案': '03 Copy',
      '主标题、金句与延展文案，直接进入提案与视觉推演。': 'Headline, tagline and supporting copy, ready for the deck and the artwork.',
      '灵感方案': 'Creative directions',
      '本次需求': 'This brief',
      '换一批': 'Fresh batch',
      '复制全部': 'Copy all',
      '已复制全部文案': 'All copy copied',
      '导出 Markdown': 'Export Markdown',
      '收藏': 'Save',
      '已收藏': 'Saved',
      '取消收藏': 'Unsave',
      '取消': 'Cancel',
      'AI 正在构思…': 'Thinking…',
      '正在把需求翻译成三种不同的视觉叙事…': 'Translating your brief into three different visual narratives…',
      '通常需要 20–60 秒，可以随时停止。': 'Usually 20–60 seconds. You can stop at any time.',
      '已用时 {0} 秒': '{0}s elapsed',
      '停止生成': 'Stop',
      '再试一次': 'Try again',
      '这次灵感没有落地': 'That idea did not land',
      '已停止生成，可以调整需求后再试。': 'Generation stopped. Adjust the brief and try again.',
      '请调整需求后重试。': 'Adjust your brief and try again.',
      '已生成并保存到「灵感档案」': 'Generated and saved to your archive',
      '已生成，但浏览器存储不可用，本次记录未能保存。': 'Generated, but browser storage is unavailable; this result was not saved.',
      '存储写入失败，本次更改可能不会保留。': 'Could not write to browser storage; this change may not persist.',
      '已从档案中删除，但未能写入浏览器存储，刷新后可能恢复。': 'Removed from the archive, but browser storage could not be updated; it may return after a reload.',
      '已复制到剪贴板': 'Copied to clipboard',
      '已收藏到「灵感档案」': 'Saved to your archive',
      '已取消收藏': 'Removed from saved',
      '复制失败，请手动选择文本。': 'Copy failed. Select the text manually.',
      '洞察': 'Insight',
      '创意概念': 'Concept',
      '文案': 'Copy',
      '视觉关键词': 'Visual keywords',
      '设计语言': 'Art direction',
      '延展触点': 'Touchpoints',
      '下一步': 'Next step',
      '复制本卡': 'Copy this direction',
      '按此深化': 'Deepen this direction',
      '主标题': 'Headline',
      '副文案 / 金句': 'Tagline',
      '延展文案': 'Supporting copy',
      '色彩': 'Palette',
      '已复制本卡内容': 'Direction copied',
      '正在以此方向深化…': 'Deepening this direction…',
      '收藏会一直保留；未收藏的记录最多保留最近 30 组。档案只存在这台电脑上的浏览器里。': 'Saved ideas stay here; up to 30 most recent unsaved sets are kept. The archive lives only in this browser on this computer.',
      '全部 {0}': 'All {0}',
      '已收藏 {0}': 'Saved {0}',
      '还没有收藏的灵感': 'No saved ideas yet',
      '还没有生成记录': 'No generations yet',
      '收藏一个方向，或先生成第一批灵感。': 'Save a direction, or generate your first batch.',
      '在创作台写下一个需求，它就会出现在这里。': 'Write a brief in the studio and it will show up here.',
      '去创作台': 'Go to studio',
      '打开': 'Open',
      '删除': 'Delete',
      '确认删除': 'Confirm delete',
      '已从档案中删除': 'Removed from archive',
      '本机保存': 'Local only',
      '生成失败，请稍后重试': 'Generation failed. Please try again.',
      '请先写下你的设计需求': 'Write your design brief first.',
      '模型没有返回可用结果，请重试。': 'The model returned no usable result. Please retry.',
      '服务返回了无法识别的内容': 'The service returned an unreadable response.',
      '请求被中断，请重试。': 'The request was interrupted. Please retry.',
    }
    function t(key, ...values) {
      let text = activeLocale === 'en' && Object.prototype.hasOwnProperty.call(EN, key) ? EN[key] : key
      if (values.length) text = text.replace(/\{(\d+)\}/g, (match, index) => values[Number(index)] ?? match)
      return text
    }

    const EMPTY_FORM = { requirement: '', projectType: '', audience: '', tone: '', keywords: '' }
    const TONES = [
      { id: '', label: '不限定' },
      { id: 'restrained', label: '克制高级' },
      { id: 'warm', label: '温暖治愈' },
      { id: 'experimental', label: '先锋实验' },
      { id: 'playful', label: '年轻有趣' },
      { id: 'oriental', label: '东方诗意' },
    ]
    const TONE_LABEL = Object.fromEntries(TONES.map((tone) => [tone.id, tone.label]))
    const EXAMPLES = [
      {
        id: 'tea',
        label: { zh: '中秋茶叶礼盒 · 宋韵轻礼', en: 'Mid-Autumn tea gift · quiet Song elegance' },
        brief: {
          requirement: '为年轻客户设计一款中秋茶叶礼盒：宋韵审美但不过度复古，礼盒轻巧、可二次利用，预算控制在 120 元以内。',
          projectType: '包装设计 / 礼盒',
          audience: '25–35 岁都市白领，喜欢东方美学但抗拒老气',
          tone: 'restrained',
          keywords: '中秋、宋韵、轻量、可复用',
        },
        briefEn: {
          requirement: 'Design a Mid-Autumn tea gift box for younger customers: Song-dynasty taste without cosplay nostalgia. Lightweight, reusable, and under ¥120.',
          projectType: 'Packaging / gift box',
          audience: 'Urban professionals aged 25–35 who enjoy Eastern aesthetics but not dusty tradition',
          tone: 'restrained',
          keywords: 'Mid-Autumn, Song dynasty, light, reusable',
        },
      },
      {
        id: 'cafe',
        label: { zh: '独立咖啡店 · 邻里手作', en: 'Neighbourhood café · handmade warmth' },
        brief: {
          requirement: '为一家社区独立咖啡店做品牌视觉升级：店主是两位年轻人，手冲是招牌，希望有邻里温度、手作感，但不要廉价的复古。',
          projectType: '品牌视觉 / 咖啡店',
          audience: '周边居民与年轻上班族',
          tone: 'warm',
          keywords: '社区、手作、邻里、日常仪式感',
        },
        briefEn: {
          requirement: 'Rebrand a neighbourhood independent coffee shop run by two young owners. Pour-over is the signature; it should feel warm and handmade, never cheap retro.',
          projectType: 'Brand identity / coffee shop',
          audience: 'Local residents and young office workers',
          tone: 'warm',
          keywords: 'neighbourhood, handmade, local, everyday ritual',
        },
      },
      {
        id: 'speaker',
        label: { zh: '户外蓝牙音箱 · 轻户外', en: 'Outdoor speaker · soft adventure' },
        brief: {
          requirement: '为 Z 世代设计一款户外便携蓝牙音箱：防摔、防水、挂扣可拆卸，定价 300 元以内，避免千篇一律的硬核户外风。',
          projectType: '工业设计 / 消费电子',
          audience: '18–28 岁露营、骑行与城市漫游爱好者',
          tone: 'playful',
          keywords: '户外、防摔、可拆卸挂扣、年轻',
        },
        briefEn: {
          requirement: 'Design a portable outdoor Bluetooth speaker for Gen Z: shockproof, water-resistant, detachable carabiner, under ¥300. Avoid the usual hardcore gear look.',
          projectType: 'Industrial design / consumer electronics',
          audience: '18–28 year-olds into camping, cycling and wandering the city',
          tone: 'playful',
          keywords: 'outdoor, drop-proof, detachable clip, youth',
        },
      },
      {
        id: 'museum',
        label: { zh: '美术馆年度展 · 流动的城市', en: 'Museum annual show · Moving City' },
        brief: {
          requirement: '为城市美术馆年度公共艺术展设计主视觉：展览主题「流动的城市」，讨论迁徙、通勤与公共空间，需要兼顾学术气质和大众传播。',
          projectType: '展览视觉 / 主视觉',
          audience: '城市居民、学生、设计与艺术爱好者',
          tone: 'experimental',
          keywords: '流动、城市、迁徙、公共空间',
        },
        briefEn: {
          requirement: "Design the key visual for a city museum's annual public-art exhibition, 'Moving City': migration, commuting and public space, with both scholarly depth and popular reach.",
          projectType: 'Exhibition identity / key visual',
          audience: 'Urban residents, students, design and art lovers',
          tone: 'experimental',
          keywords: 'movement, city, migration, public space',
        },
      },
    ]

    function exampleLabel(example) {
      return activeLocale === 'en' ? example.label.en : example.label.zh
    }

    // ---------------------------------------------------------------------
    // Small icons and marks.
    // ---------------------------------------------------------------------
    const ICONS = {
      sparkle: ['M12 3.5l1.5 4.6L18 9.6l-4.5 1.5L12 15.7l-1.5-4.6L6 9.6l4.5-1.5L12 3.5Z', 'M18.5 15.5l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7.7-2.1Z'],
      arrow: ['M5 12h14', 'M14 7l5 5-5 5'],
      copy: ['M9 9h9a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z', 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1'],
      download: ['M12 3v12', 'M7.5 10.5L12 15l4.5-4.5', 'M4 20h16'],
      refresh: ['M20 6v5h-5', 'M4 18v-5h5', 'M6.1 9a7 7 0 0 1 11.4-2.6L20 11', 'M17.9 15a7 7 0 0 1-11.4 2.6L4 13'],
      bookmark: ['M6 4.5h12a1 1 0 0 1 1 1V21l-7-4.2L5 21V5.5a1 1 0 0 1 1-1Z'],
      stop: ['M8 8h8v8H8Z'],
      trash: ['M4 7h16', 'M9 7V4h6v3', 'M6 7l1 13h10l1-13', 'M10 11v5', 'M14 11v5'],
      clock: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M12 7v5l3 2'],
      lock: ['M6 11h12v9H6Z', 'M8 11V8a4 4 0 0 1 8 0v3'],
      check: ['M5 12.5l4.2 4.2L19 7'],
      alert: ['M12 4l9 16H3L12 4Z', 'M12 10v4', 'M12 17.2v.2'],
      close: ['M6 6l12 12', 'M18 6L6 18'],
      image: ['M4 5h16v14H4Z', 'M4 16l5-5 4 4 2.5-2.5L20 17', 'M15.5 9.2h.1'],
      chevron: ['M8 10l4 4 4-4'],
    }
    function Icon({ name, size = 16, filled = false }) {
      const paths = ICONS[name] || ICONS.sparkle
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: filled ? 'currentColor' : 'none',
        stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': true, focusable: 'false', style: { flex: '0 0 auto', display: 'block' },
      }, paths.map((d, index) => h('path', { key: index, d })))
    }
    function BrandMark({ size = 42, gid = 'dm-brand-grad' }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 44 44', fill: 'none', 'aria-hidden': true, focusable: 'false' },
        h('defs', null,
          h('linearGradient', { id: gid, x1: '5', y1: '4', x2: '38', y2: '40', gradientUnits: 'userSpaceOnUse' },
            h('stop', { stopColor: '#E96A45' }),
            h('stop', { offset: '0.55', stopColor: '#EE9A55' }),
            h('stop', { offset: '1', stopColor: '#F2C35C' }))),
        h('rect', { x: 1, y: 1, width: 42, height: 42, rx: 13, fill: '#1D2A33' }),
        h('path', { d: 'M21.6 8.5c1 7.1 4.2 10.3 11.3 11.4 1 .1 1 1.6 0 1.7-7.1 1.1-10.3 4.3-11.3 11.4-.2 1-1.6 1-1.8 0-1-7.1-4.2-10.3-11.3-11.4-1-.1-1-1.6 0-1.7 7.1-1.1 10.3-4.3 11.3-11.4.2-1 1.6-1 1.8 0Z', fill: `url(#${gid})` }),
        h('circle', { cx: 33, cy: 12.5, r: 2, fill: '#F7E9C9', opacity: 0.9 }),
        h('circle', { cx: 34.5, cy: 20, r: 1.1, fill: '#F2C35C', opacity: 0.85 }))
    }

    // ---------------------------------------------------------------------
    // Pure helpers.
    // ---------------------------------------------------------------------
    function uid() {
      if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID()
      return 'dm-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9)
    }
    function formatTime(value) {
      try {
        return new Intl.DateTimeFormat(activeLocale === 'en' ? 'en-US' : 'zh-CN', {
          month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
        }).format(new Date(value))
      } catch {
        return new Date(value).toLocaleString()
      }
    }
    function safeHex(value) {
      return typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value) ? value : '#8B8B8B'
    }
    function safeConcepts(value) {
      if (!Array.isArray(value)) return []
      return value.filter((card) => card && typeof card === 'object' && typeof card.title === 'string').map((card) => ({
        ...card,
        title: String(card.title || ''),
        one_liner: String(card.one_liner || ''),
        insight: String(card.insight || ''),
        story: String(card.story || ''),
        design_language: String(card.design_language || ''),
        visual_keywords: Array.isArray(card.visual_keywords) ? card.visual_keywords.map(String) : [],
        palette: Array.isArray(card.palette) ? card.palette : [],
        copy: card.copy && typeof card.copy === 'object' ? card.copy : {},
        applications: Array.isArray(card.applications) ? card.applications.map(String) : [],
        next_step: String(card.next_step || ''),
      }))
    }
    function normalizeEntry(value) {
      if (!value || typeof value !== 'object' || typeof value.id !== 'string') return null
      const form = value.form && typeof value.form === 'object' ? value.form : null
      const concepts = safeConcepts(value.concepts)
      if (!form || typeof form.requirement !== 'string' || !concepts.length) return null
      return {
        id: value.id,
        createdAt: Number.isFinite(value.createdAt) ? value.createdAt : Date.now(),
        favorite: value.favorite === true,
        form: { ...EMPTY_FORM, ...form },
        concepts,
        meta: value.meta && typeof value.meta === 'object' ? value.meta : {},
        mode: value.mode,
        language: value.language,
      }
    }
    function trimArchive(entries) {
      let unsavedKept = 0
      return entries.filter((entry) => {
        if (entry.favorite === true) return true
        if (unsavedKept >= ARCHIVE_LIMIT) return false
        unsavedKept += 1
        return true
      })
    }
    function loadArchive() {
      try {
        const raw = globalThis.localStorage?.getItem(ARCHIVE_KEY)
        if (!raw) return []
        const parsed = JSON.parse(raw)
        if (!Array.isArray(parsed)) return []
        return trimArchive(parsed.map(normalizeEntry).filter(Boolean))
      } catch {
        return []
      }
    }
    function saveArchive(entries) {
      try {
        const storage = globalThis.localStorage
        if (!storage) return false
        storage.setItem(ARCHIVE_KEY, JSON.stringify(entries))
        return true
      } catch {
        return false
      }
    }
    function toneText(id) {
      return id && TONE_LABEL[id] ? t(TONE_LABEL[id]) : ''
    }
    function cardToMarkdown(card, index) {
      const p = (card.palette || []).map((color) => `- ${safeHex(color.hex)} ${color.name || ''}${color.role ? ` · ${color.role}` : ''}`).join('\n')
      return [
        `## ${String(index + 1).padStart(2, '0')} · ${card.title}`,
        '',
        `> ${card.one_liner || ''}`,
        '',
        `### ${t('洞察')}`,
        card.insight || '',
        '',
        `### ${t('创意概念')}`,
        card.story || '',
        '',
        `### ${t('文案')}`,
        `**${t('主标题')}**：${card.copy?.headline || ''}`,
        '',
        `**${t('副文案 / 金句')}**：${card.copy?.tagline || ''}`,
        '',
        `**${t('延展文案')}**：${card.copy?.body || ''}`,
        '',
        `### ${t('视觉关键词')}`,
        (card.visual_keywords || []).map((word) => `\`${word}\``).join(' '),
        '',
        `### ${t('色彩')}`,
        p,
        '',
        `### ${t('设计语言')}`,
        card.design_language || '',
        '',
        `### ${t('延展触点')}`,
        ...(card.applications || []).map((item) => `- ${item}`),
        '',
        `### ${t('下一步')}`,
        card.next_step || '',
      ].join('\n')
    }
    function resultToMarkdown(result) {
      const form = result.form || {}
      const metaLines = []
      if (form.projectType) metaLines.push(`- ${t('项目类型')}：${form.projectType}`)
      if (form.audience) metaLines.push(`- ${t('目标人群')}：${form.audience}`)
      if (toneText(form.tone)) metaLines.push(`- ${t('创意气质')}：${toneText(form.tone)}`)
      if (form.keywords) metaLines.push(`- ${t('关键词 / 限制')}：${form.keywords}`)
      metaLines.push(`- ${activeLocale === 'en' ? 'Generated' : '生成时间'}：${formatTime(result.createdAt)}`)
      if (result.meta?.model) metaLines.push(`- ${activeLocale === 'en' ? 'Model' : '模型'}：${result.meta.model}`)
      return [
        `# ${t('灵感缪斯')} · ${t('灵感方案')}`,
        '',
        `**${t('本次需求')}**：${form.requirement || ''}`,
        '',
        ...metaLines,
        '',
        '---',
        '',
        ...(result.concepts || []).flatMap((card, index) => [cardToMarkdown(card, index), '', '---', '']),
      ].join('\n')
    }
    async function copyText(text) {
      try {
        if (globalThis.navigator?.clipboard?.writeText) {
          await globalThis.navigator.clipboard.writeText(text)
          return true
        }
      } catch {
        // Try the legacy path below.
      }
      try {
        const textarea = document.createElement('textarea')
        textarea.value = text
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        const ok = document.execCommand('copy')
        textarea.remove()
        return ok
      } catch {
        return false
      }
    }
    function downloadText(filename, content) {
      const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = filename
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1500)
    }
    function exportName() {
      const d = new Date()
      const pad = (n) => String(n).padStart(2, '0')
      return `design-muse-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}.md`
    }

    // ---------------------------------------------------------------------
    // View building blocks.
    // ---------------------------------------------------------------------
    function Btn({ children, kind = 'default', small = false, icon, filled = false, className, ...rest }) {
      const classes = ['dm-btn']
      if (kind === 'primary') classes.push('dm-btn-primary')
      if (kind === 'ghost') classes.push('dm-btn-ghost')
      if (kind === 'danger') classes.push('dm-btn-danger')
      if (small) classes.push('dm-btn-small')
      if (className) classes.push(className)
      return h('button', { type: 'button', className: classes.join(' '), ...rest },
        icon ? h(Icon, { name: icon, size: small ? 14 : 16, filled }) : null,
        h('span', null, children))
    }

    function TinyLabel({ children }) {
      return h('div', { className: 'dm-kicker' }, children)
    }

    function EmptyArt() {
      return h('div', { className: 'dm-empty-art', 'aria-hidden': true },
        h('div', { className: 'dm-art-card dm-art-card-3' },
          h('span', { className: 'dm-art-line', style: { background: '#D9C8AA', width: '36%' } }),
          h('span', { className: 'dm-art-line', style: { background: '#F3EEE4', width: '72%' } }),
          h('span', { className: 'dm-art-line', style: { background: '#F3EEE4', width: '55%' } })),
        h('div', { className: 'dm-art-card dm-art-card-2' },
          h('span', { className: 'dm-art-line', style: { background: '#E6B36A', width: '34%' } }),
          h('span', { className: 'dm-art-line', style: { background: '#2C4052', width: '66%' } }),
          h('span', { className: 'dm-art-line', style: { background: '#2C4052', width: '46%' } })),
        h('div', { className: 'dm-art-card dm-art-card-1' },
          h('div', { className: 'dm-art-swatches' },
            h('span', { style: { background: '#E96A45' } }),
            h('span', { style: { background: '#F2C35C' } }),
            h('span', { style: { background: '#F4EEDF' } })),
          h('span', { className: 'dm-art-line dm-art-line-big', style: { background: '#F4EEDF', width: '78%' } }),
          h('span', { className: 'dm-art-line', style: { background: '#F4EEDF', width: '54%' } }),
          h('span', { className: 'dm-art-spark', style: { color: '#F2C35C' } }, h(Icon, { name: 'sparkle', size: 30 }))),
        h('span', { className: 'dm-art-dot dm-art-dot-a' }),
        h('span', { className: 'dm-art-dot dm-art-dot-b' }))
    }

    function EmptyStage() {
      return h('section', { className: 'dm-stage dm-stage-empty', 'aria-label': t('创意现场') },
        h(EmptyArt),
        h(TinyLabel, null, t('创意现场')),
        h('h2', { className: 'dm-empty-title' }, t('先给一个需求，剩下的交给好奇。')),
        h('p', { className: 'dm-empty-copy' }, t('灵感缪斯会给出三种拉开差异的创意路径，并用洞察、概念故事、配色与文案把它们讲清楚。')),
        h('div', { className: 'dm-empty-steps' },
          h('div', { className: 'dm-empty-step' }, h('strong', null, t('01 洞察')), h('span', null, t('从人群与场景里找到那个未被说出的理由。'))),
          h('div', { className: 'dm-empty-step' }, h('strong', null, t('02 概念')), h('span', null, t('用一个具体的隐喻或行动，把理由变成可感知的世界。'))),
          h('div', { className: 'dm-empty-step' }, h('strong', null, t('03 文案')), h('span', null, t('主标题、金句与延展文案，直接进入提案与视觉推演。')))),
        h('p', { className: 'dm-empty-hint' }, t('选择一个示例，或写下你的需求开始。')))
    }

    function LoadingStage({ elapsed, onStop, seedTitle }) {
      return h('section', { className: 'dm-stage dm-stage-loading', 'aria-label': t('生成中…'), 'aria-busy': true },
        h('div', { className: 'dm-progress', role: 'progressbar', 'aria-label': t('生成中…') }, h('span', { className: 'dm-progress-bar' })),
        h('div', { className: 'dm-loading-head' },
          h('div', null,
            h(TinyLabel, null, t('生成中…')),
            h('h2', { className: 'dm-loading-title' }, seedTitle ? t('正在以此方向深化…') : t('正在把需求翻译成三种不同的视觉叙事…')),
            seedTitle && h('p', { className: 'dm-loading-seed' }, seedTitle),
            h('p', { className: 'dm-loading-note' }, t('通常需要 20–60 秒，可以随时停止。')),
            h('p', { className: 'dm-loading-time' }, t('已用时 {0} 秒', elapsed))),
          h(Btn, { kind: 'ghost', small: true, icon: 'stop', onClick: onStop, className: 'dm-stop' }, t('停止生成'))),
        h('div', { className: 'dm-skeleton-list', 'aria-hidden': true },
          [0, 1, 2].map((i) => h('div', { className: 'dm-skeleton-card', key: i },
            h('div', { className: 'dm-skeleton-row' },
              h('span', { className: 'dm-skel dm-skel-title' }),
              h('span', { className: 'dm-skel dm-skel-num' })),
            h('span', { className: 'dm-skel dm-skel-line dm-skel-w80' }),
            h('span', { className: 'dm-skel dm-skel-line dm-skel-w62' }),
            h('div', { className: 'dm-skeleton-swatches' }, [0, 1, 2, 3].map((j) => h('span', { key: j }))),
            h('div', { className: 'dm-skeleton-copy' },
              h('span', { className: 'dm-skel dm-skel-line dm-skel-w88' }),
              h('span', { className: 'dm-skel dm-skel-line dm-skel-w72' }),
              h('span', { className: 'dm-skel dm-skel-line dm-skel-w50' }))))))
    }

    function ErrorStage({ message, onRetry }) {
      return h('section', { className: 'dm-stage dm-stage-error', role: 'alert' },
        h('div', { className: 'dm-error-icon' }, h(Icon, { name: 'alert', size: 22 })),
        h('h2', { className: 'dm-error-title' }, t('这次灵感没有落地')),
        h('p', { className: 'dm-error-message' }, message || t('生成失败，请稍后重试')),
        h('div', { className: 'dm-error-actions' }, h(Btn, { kind: 'primary', icon: 'refresh', onClick: onRetry }, t('再试一次'))),
        h('p', { className: 'dm-error-foot' }, t('请调整需求后重试。')))
    }

    function ConceptCard({ card, index, busy, onCopy, onDeepen }) {
      const palette = (card.palette || []).slice(0, 4)
      return h('article', { className: 'dm-card', style: { '--dm-accent': safeHex(palette[0]?.hex) } },
        h('header', { className: 'dm-card-head' },
          h('div', { className: 'dm-card-index' }, String(index + 1).padStart(2, '0')),
          h('div', { className: 'dm-card-titles' },
            h('h3', { className: 'dm-card-title' }, card.title),
            h('p', { className: 'dm-card-oneliner' }, card.one_liner))),
        palette.length > 0 && h('div', { className: 'dm-palette', 'aria-label': t('色彩') },
          palette.map((color, colorIndex) => h('div', { className: 'dm-palette-item', key: colorIndex },
            h('span', { className: 'dm-swatch', style: { background: safeHex(color.hex) } }),
            h('span', { className: 'dm-palette-name' }, color.name || ''),
            h('span', { className: 'dm-palette-hex' }, `${safeHex(color.hex)}${color.role ? ` · ${color.role}` : ''}`)))),
        h('div', { className: 'dm-card-body' },
          card.insight && h('section', { className: 'dm-section' },
            h(TinyLabel, null, t('洞察')),
            h('p', { className: 'dm-text' }, card.insight)),
          card.story && h('section', { className: 'dm-section' },
            h(TinyLabel, null, t('创意概念')),
            h('p', { className: 'dm-text' }, card.story)),
          h('section', { className: 'dm-section' },
            h(TinyLabel, null, t('文案')),
            h('blockquote', { className: 'dm-copy' },
              h('p', { className: 'dm-copy-headline' }, card.copy?.headline || ''),
              card.copy?.tagline && h('p', { className: 'dm-copy-tagline' }, card.copy.tagline),
              card.copy?.body && h('p', { className: 'dm-copy-body' }, card.copy.body))),
          (card.visual_keywords || []).length > 0 && h('section', { className: 'dm-section' },
            h(TinyLabel, null, t('视觉关键词')),
            h('div', { className: 'dm-tags' }, (card.visual_keywords || []).map((word, wordIndex) => h('span', { className: 'dm-tag', key: wordIndex }, word)))),
          card.design_language && h('section', { className: 'dm-section' },
            h(TinyLabel, null, t('设计语言')),
            h('p', { className: 'dm-text' }, card.design_language)),
          (card.applications || []).length > 0 && h('section', { className: 'dm-section' },
            h(TinyLabel, null, t('延展触点')),
            h('ul', { className: 'dm-apps' }, (card.applications || []).map((item, itemIndex) => h('li', { key: itemIndex }, item)))),
          card.next_step && h('section', { className: 'dm-section dm-section-next' },
            h(TinyLabel, null, t('下一步')),
            h('p', { className: 'dm-text' }, card.next_step))),
        h('footer', { className: 'dm-card-actions' },
          h(Btn, { small: true, icon: 'copy', onClick: () => onCopy(card, index) }, t('复制本卡')),
          h(Btn, { small: true, kind: 'ghost', icon: 'sparkle', disabled: busy, onClick: () => onDeepen(card) }, t('按此深化'))))
    }

    function ResultView({ result, busy, error, onFresh, onRetry, onCopyAll, onExport, onFavorite, onCopyCard, onDeepen, elapsed }) {
      const modelLabel = result.meta?.model || ''
      return h('section', { className: 'dm-stage', 'aria-label': t('灵感方案') },
        error && h('div', { className: 'dm-banner dm-banner-error', role: 'alert' },
          h(Icon, { name: 'alert', size: 16 }),
          h('span', null, error),
          h('button', { type: 'button', className: 'dm-banner-link', onClick: onRetry }, t('再试一次'))),
        h('div', { className: 'dm-result-head' },
          h('div', null,
            h(TinyLabel, null, `${t('灵感方案')} · ${result.concepts.length} ${activeLocale === 'en' ? (result.concepts.length === 1 ? 'direction' : 'directions') : '个方向'}`),
            h('p', { className: 'dm-result-brief' }, result.form.requirement),
            h('p', { className: 'dm-result-meta' }, `${formatTime(result.createdAt)}${modelLabel ? ` · ${modelLabel}` : ''}`)),
          h('div', { className: 'dm-result-actions' },
            h(Btn, { small: true, icon: 'refresh', onClick: onFresh, disabled: busy }, t('换一批')),
            h(Btn, { small: true, icon: 'copy', onClick: onCopyAll }, t('复制全部')),
            h(Btn, { small: true, icon: 'download', onClick: onExport }, t('导出 Markdown')),
            h(Btn, { small: true, kind: result.favorite ? 'primary' : 'default', icon: 'bookmark', filled: result.favorite, onClick: onFavorite }, result.favorite ? t('已收藏') : t('收藏')))),
        busy && h('div', { className: 'dm-inline-progress', role: 'progressbar', 'aria-label': t('生成中…') },
          h('span', { className: 'dm-progress-bar' }),
          h('span', { className: 'dm-inline-progress-text' }, `${t('生成中…')} ${t('已用时 {0} 秒', elapsed)}`)),
        h('div', { className: `dm-card-list${busy ? ' dm-card-list-busy' : ''}` },
          result.concepts.map((card, index) => h(ConceptCard, {
            key: index, card, index, busy,
            onCopy: onCopyCard,
            onDeepen,
          }))))
    }

    function ArchiveView({ entries, favoriteOnly, onFilter, onGoStudio, onOpen, onFavorite, onDelete }) {
      const [confirmingId, setConfirmingId] = useState(null)
      const visible = favoriteOnly ? entries.filter((entry) => entry.favorite) : entries
      const favorites = entries.filter((entry) => entry.favorite).length
      return h('section', { className: 'dm-archive', 'aria-label': t('灵感档案') },
        h('div', { className: 'dm-archive-head' },
          h('div', null,
            h(TinyLabel, null, t('本机保存')),
            h('h2', { className: 'dm-archive-title' }, t('灵感档案')),
            h('p', { className: 'dm-archive-copy' }, t('收藏会一直保留；未收藏的记录最多保留最近 30 组。档案只存在这台电脑上的浏览器里。'))),
          h('div', { className: 'dm-filter', role: 'group', 'aria-label': t('灵感档案') },
            h('button', { type: 'button', 'aria-pressed': !favoriteOnly, className: `dm-filter-btn${!favoriteOnly ? ' dm-filter-active' : ''}`, onClick: () => onFilter(false) }, t('全部 {0}', entries.length)),
            h('button', { type: 'button', 'aria-pressed': favoriteOnly, className: `dm-filter-btn${favoriteOnly ? ' dm-filter-active' : ''}`, onClick: () => onFilter(true) }, t('已收藏 {0}', favorites)))),
        visible.length === 0
          ? h('div', { className: 'dm-archive-empty' },
              h('div', { className: 'dm-archive-empty-icon' }, h(Icon, { name: favoriteOnly ? 'bookmark' : 'image', size: 26 })),
              h('h3', null, favoriteOnly ? t('还没有收藏的灵感') : t('还没有生成记录')),
              h('p', null, favoriteOnly ? t('收藏一个方向，或先生成第一批灵感。') : t('在创作台写下一个需求，它就会出现在这里。')),
              h(Btn, { kind: 'primary', small: true, icon: 'sparkle', onClick: onGoStudio }, t('去创作台')))
          : h('div', { className: 'dm-archive-list' }, visible.map((entry) => h('article', { className: 'dm-archive-item', key: entry.id },
              h('div', { className: 'dm-archive-item-main' },
                h('div', { className: 'dm-archive-item-meta' },
                  h('span', null, formatTime(entry.createdAt)),
                  entry.meta?.model ? h('span', { className: 'dm-archive-model' }, entry.meta.model) : null,
                  entry.favorite ? h('span', { className: 'dm-archive-saved' }, h(Icon, { name: 'bookmark', size: 12, filled: true }), t('已收藏')) : null),
                h('h3', { className: 'dm-archive-req' }, entry.form.requirement),
                h('div', { className: 'dm-archive-tags' }, entry.concepts.map((card, index) => h('span', { className: 'dm-archive-tag', key: index }, String(index + 1).padStart(2, '0'), ' ', card.title)))),
              h('div', { className: 'dm-archive-actions' },
                h(Btn, { small: true, icon: 'arrow', onClick: () => onOpen(entry) }, t('打开')),
                h(Btn, { small: true, kind: 'ghost', icon: 'bookmark', onClick: () => onFavorite(entry) }, entry.favorite ? t('取消收藏') : t('收藏')),
                confirmingId === entry.id
                  ? h('span', { className: 'dm-confirm' },
                      h(Btn, { small: true, kind: 'danger', icon: 'trash', onClick: () => { onDelete(entry.id); setConfirmingId(null) } }, t('确认删除')),
                      h(Btn, { small: true, kind: 'ghost', onClick: () => setConfirmingId(null) }, t('取消')))
                  : h(Btn, { small: true, kind: 'ghost', icon: 'trash', onClick: () => setConfirmingId(entry.id) }, t('删除')))))))
    }

    // ---------------------------------------------------------------------
    // Main page.
    // ---------------------------------------------------------------------
    function DesignMusePage() {
      useHostLocale()
      const [form, setForm] = useState(EMPTY_FORM)
      const [formError, setFormError] = useState('')
      const [result, setResult] = useState(null)
      const [history, setHistory] = useState(loadArchive)
      const [tab, setTab] = useState('compose')
      const [archiveFavorite, setArchiveFavorite] = useState(false)
      const [loading, setLoading] = useState(false)
      const [error, setError] = useState('')
      const [notice, setNotice] = useState(null)
      const [modelStatus, setModelStatus] = useState({ state: 'checking', label: '' })
      const [elapsed, setElapsed] = useState(0)
      const [loadingSeed, setLoadingSeed] = useState('')
      const abortRef = useRef(null)
      const startedAtRef = useRef(0)
      const textareaRef = useRef(null)
      const historyRef = useRef(history)
      const lastAttemptRef = useRef(null)

      const sameBrief = Boolean(result && result.form.requirement.trim() === form.requirement.trim())

      useEffect(() => {
        let cancelled = false
        fetch(STATUS_URL, { headers: { accept: 'application/json' }, credentials: 'same-origin' })
          .then(async (response) => {
            const payload = await response.json().catch(() => null)
            if (cancelled) return
            if (response.ok && payload?.ready) {
              setModelStatus({ state: 'ready', label: payload.model || `${payload.provider || ''}`.trim() || t('AI 已就绪') })
            } else {
              setModelStatus({ state: 'down', label: payload?.error || t('模型不可用') })
            }
          })
          .catch(() => { if (!cancelled) setModelStatus({ state: 'down', label: t('模型不可用') }) })
        return () => { cancelled = true }
      }, [])

      useEffect(() => {
        if (!loading) return undefined
        const timer = setInterval(() => setElapsed(Math.max(0, Math.floor((Date.now() - startedAtRef.current) / 1000))), 500)
        return () => clearInterval(timer)
      }, [loading])

      useEffect(() => {
        if (!notice) return undefined
        if (notice.tone === 'warn' || notice.tone === 'error') return undefined
        const timer = setTimeout(() => setNotice(null), notice.tone === 'info' ? 5000 : 3800)
        return () => clearTimeout(timer)
      }, [notice])

      useEffect(() => () => { abortRef.current?.abort() }, [])

      function updateForm(key, value) {
        setForm((previous) => ({ ...previous, [key]: value }))
        if (formError) setFormError('')
        if (error) setError('')
      }

      function showNotice(message, tone = 'ok') {
        setNotice({ text: message, tone })
      }

      function commitHistory(next) {
        const trimmed = trimArchive(next)
        historyRef.current = trimmed
        setHistory(trimmed)
        return saveArchive(trimmed)
      }

      function addToArchive(entry) {
        return commitHistory([entry, ...historyRef.current.filter((item) => item.id !== entry.id)])
      }

      function setFavorite(entry, favorite) {
        let found = false
        const next = historyRef.current.map((item) => {
          if (item.id !== entry.id) return item
          found = true
          return { ...item, favorite }
        })
        if (!found && favorite) next.unshift({ ...entry, favorite: true })
        const saved = commitHistory(next)
        setResult((previous) => previous && previous.id === entry.id ? { ...previous, favorite } : previous)
        return saved
      }

      function toggleFavorite(entry) {
        const favorite = !entry.favorite
        const saved = setFavorite(entry, favorite)
        if (!saved) showNotice(t('存储写入失败，本次更改可能不会保留。'), 'warn')
        else showNotice(favorite ? t('已收藏到「灵感档案」') : t('已取消收藏'), 'ok')
      }

      function removeFromArchive(id) {
        const saved = commitHistory(historyRef.current.filter((item) => item.id !== id))
        setResult((previous) => previous && previous.id === id ? { ...previous, favorite: false } : previous)
        if (saved) showNotice(t('已从档案中删除'), 'ok')
        else showNotice(t('已从档案中删除，但未能写入浏览器存储，刷新后可能恢复。'), 'warn')
      }

      function openEntry(entry) {
        setResult({ ...entry })
        setForm({ ...EMPTY_FORM, ...entry.form })
        setError('')
        setFormError('')
        setNotice(null)
        setTab('compose')
      }

      function applyExample(example) {
        const brief = activeLocale === 'en' && example.briefEn ? example.briefEn : example.brief
        setForm({ ...EMPTY_FORM, ...brief })
        setFormError('')
        setError('')
        setTab('compose')
        requestAnimationFrame(() => textareaRef.current?.focus())
      }

      function resetForm() {
        setForm(EMPTY_FORM)
        setFormError('')
        setError('')
        requestAnimationFrame(() => textareaRef.current?.focus())
      }

      function stopGeneration() {
        abortRef.current?.abort()
      }

      async function generate(overrides = {}) {
        if (loading) return
        const requirement = form.requirement.trim()
        if (requirement.length < 4) {
          setFormError(t('先写下你的设计需求（至少 4 个字）。'))
          textareaRef.current?.focus()
          return
        }
        const mode = overrides.mode || (sameBrief ? 'more' : 'generate')
        const seed = mode === 'deepen' ? overrides.seed : null
        if (mode === 'deepen' && !seed) return
        lastAttemptRef.current = { mode, seed }
        const controller = new AbortController()
        abortRef.current?.abort()
        abortRef.current = controller
        startedAtRef.current = Date.now()
        setElapsed(0)
        setLoadingSeed(mode === 'deepen' && seed ? seed.title : '')
        setLoading(true)
        setError('')
        setNotice(null)
        setFormError('')
        try {
          const response = await fetch(GENERATE_URL, {
            method: 'POST',
            headers: { 'content-type': 'application/json', accept: 'application/json' },
            credentials: 'same-origin',
            signal: controller.signal,
            body: JSON.stringify({
              ...form,
              requirement,
              tone: toneText(form.tone),
              mode,
              seed: seed ? {
                title: seed.title,
                one_liner: seed.one_liner,
                insight: seed.insight,
                story: seed.story,
                design_language: seed.design_language,
              } : null,
              exclude: result && (sameBrief || mode === 'deepen') ? result.concepts.map((card) => card.title) : [],
              count: 3,
              language: activeLocale,
            }),
          })
          const payload = await response.json().catch(() => ({ error: t('服务返回了无法识别的内容') }))
          if (!response.ok) throw new Error(payload?.error || t('生成失败，请稍后重试'))
          const concepts = safeConcepts(payload.concepts)
          if (!concepts.length) throw new Error(t('模型没有返回可用结果，请重试。'))
          const entry = {
            id: uid(),
            createdAt: Date.now(),
            favorite: false,
            form: { ...form, requirement },
            concepts,
            meta: payload.meta && typeof payload.meta === 'object' ? payload.meta : {},
            mode,
            language: activeLocale,
          }
          if (abortRef.current !== controller) return
          setResult(entry)
          const saved = addToArchive(entry)
          if (saved) showNotice(t('已生成并保存到「灵感档案」'), 'ok')
          else showNotice(t('已生成，但浏览器存储不可用，本次记录未能保存。'), 'warn')
        } catch (caught) {
          if (abortRef.current !== controller) return
          if (caught?.name === 'AbortError') {
            setError('')
            showNotice(t('已停止生成，可以调整需求后再试。'), 'info')
          } else {
            setError(caught?.message || t('生成失败，请稍后重试'))
          }
        } finally {
          if (abortRef.current === controller) {
            abortRef.current = null
            setLoading(false)
            setLoadingSeed('')
          }
        }
      }

      function freshBatch() {
        generate({ mode: 'more' })
      }

      function retryLast() {
        const last = lastAttemptRef.current
        if (last) generate({ mode: last.mode, seed: last.seed })
        else generate({ mode: 'generate' })
      }

      async function copyWithNotice(text, message) {
        const ok = await copyText(text)
        if (ok) showNotice(message, 'ok')
        else showNotice(t('复制失败，请手动选择文本。'), 'error')
      }

      function copyAll() {
        if (result) copyWithNotice(resultToMarkdown(result), t('已复制全部文案'))
      }

      function copyCard(card, index) {
        copyWithNotice(cardToMarkdown(card, index), t('已复制本卡内容'))
      }

      function exportMarkdown() {
        if (!result) return
        downloadText(exportName(), resultToMarkdown(result))
      }

      function deepen(card) {
        generate({ mode: 'deepen', seed: card })
      }

      function onKeyDown(event) {
        if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
          event.preventDefault()
          if (!loading && tab === 'compose') generate()
        }
      }

      const modelTone = modelStatus.state === 'ready' ? 'ready' : modelStatus.state === 'checking' ? 'checking' : 'down'
      const statusLabel = modelStatus.state === 'ready' ? t('AI 已就绪') : modelStatus.state === 'checking' ? t('正在检查模型…') : t('模型不可用')
      const statusTitle = modelStatus.state === 'ready' ? modelStatus.label : modelStatus.label

      return h('div', { className: 'dm-page', onKeyDown },
        h('style', { 'data-plugin-css': PANEL_ID, dangerouslySetInnerHTML: { __html: CSS } }),
        h('div', { className: 'dm-shell' },
          h('header', { className: 'dm-top' },
            h('div', { className: 'dm-brand' },
              h(BrandMark, { size: 46 }),
              h('div', { className: 'dm-brand-text' },
                h('div', { className: 'dm-eyebrow' }, t('设计创意灵感助手')),
                h('h1', { className: 'dm-title' }, t('灵感缪斯')),
                h('p', { className: 'dm-tagline' }, t('把一个需求，变成三种看世界的方式。')))),
            h('div', { className: 'dm-top-right' },
              h('div', { className: `dm-model dm-model-${modelTone}`, title: statusTitle, 'aria-label': `${t('模型服务状态')}：${statusLabel}` },
                h('span', { className: 'dm-model-dot' }),
                h('span', { className: 'dm-model-label' }, modelStatus.state === 'ready' ? statusLabel : modelStatus.state === 'checking' ? t('正在检查模型…') : t('模型不可用')),
                modelStatus.state === 'ready' && h('span', { className: 'dm-model-name' }, modelStatus.label)),
              h('nav', { className: 'dm-tabs', 'aria-label': t('主导航') },
                h('button', { type: 'button', 'aria-current': tab === 'compose' ? 'page' : undefined, className: `dm-tab${tab === 'compose' ? ' dm-tab-active' : ''}`, onClick: () => setTab('compose') }, h(Icon, { name: 'sparkle', size: 15 }), t('创作台')),
                h('button', { type: 'button', 'aria-current': tab === 'archive' ? 'page' : undefined, className: `dm-tab${tab === 'archive' ? ' dm-tab-active' : ''}`, onClick: () => setTab('archive') }, h(Icon, { name: 'bookmark', size: 15 }), t('灵感档案'), history.length > 0 ? h('span', { className: 'dm-tab-count' }, history.length) : null)))),
          notice && h('div', { className: `dm-banner dm-banner-global dm-banner-${notice.tone || 'ok'}`, role: notice.tone === 'warn' || notice.tone === 'error' ? 'alert' : 'status' },
            h(Icon, { name: notice.tone === 'warn' || notice.tone === 'error' ? 'alert' : notice.tone === 'info' ? 'stop' : 'check', size: 15 }),
            h('span', null, notice.text)),
          tab === 'archive'
            ? h(ArchiveView, {
                entries: history,
                favoriteOnly: archiveFavorite,
                onFilter: setArchiveFavorite,
                onGoStudio: () => setTab('compose'),
                onOpen: openEntry,
                onFavorite: toggleFavorite,
                onDelete: removeFromArchive,
              })
            : h('div', { className: 'dm-workspace' },
                h('aside', { className: 'dm-brief' },
                  h('div', { className: 'dm-brief-head' },
                    h('div', null,
                      h('h2', { className: 'dm-brief-title' }, t('你的设计需求')),
                      h('p', { className: 'dm-brief-sub' }, t('从一个模糊的念头，到三套有洞察、有画面、有文案的创意方向。')))),
                  h('label', { className: 'dm-label', htmlFor: 'dm-brief-input' }, t('你的设计需求'), h('span', { className: 'dm-required' }, t('必填'))),
                  h('textarea', {
                    id: 'dm-brief-input', ref: textareaRef, className: `dm-textarea${formError ? ' dm-input-invalid' : ''}`,
                    rows: 6, value: form.requirement, placeholder: t('例如：为云南咖啡品牌设计一套春季限定挂耳礼盒，面向 25–35 岁都市白领，预算友好，希望有记忆点。'),
                    'aria-invalid': formError ? true : undefined, 'aria-describedby': formError ? 'dm-brief-error' : undefined,
                    onChange: (event) => updateForm('requirement', event.target.value),
                  }),
                  formError && h('p', { id: 'dm-brief-error', className: 'dm-field-error', role: 'alert' }, formError),
                  h('div', { className: 'dm-examples' },
                    h('span', { className: 'dm-examples-label' }, t('试试这些')),
                    h('div', { className: 'dm-example-list' }, EXAMPLES.map((example) => h('button', {
                      key: example.id, type: 'button', className: 'dm-example-chip', onClick: () => applyExample(example),
                    }, exampleLabel(example))))),
                  h('details', { className: 'dm-details', open: true },
                    h('summary', { className: 'dm-details-summary' }, h('span', null, t('补充设定')), h('span', { className: 'dm-details-hint' }, t('可选'))),
                    h('div', { className: 'dm-fields' },
                      h('div', { className: 'dm-field' },
                        h('label', { className: 'dm-label', htmlFor: 'dm-project-type' }, t('项目类型')),
                        h('input', { id: 'dm-project-type', className: 'dm-input', type: 'text', maxLength: 80, value: form.projectType, placeholder: t('品牌 / 包装 / 海报 / 产品 / 空间'), onChange: (event) => updateForm('projectType', event.target.value) })),
                      h('div', { className: 'dm-field' },
                        h('label', { className: 'dm-label', htmlFor: 'dm-audience' }, t('目标人群')),
                        h('input', { id: 'dm-audience', className: 'dm-input', type: 'text', maxLength: 200, value: form.audience, placeholder: t('年龄、城市、偏好、购买场景'), onChange: (event) => updateForm('audience', event.target.value) })),
                      h('div', { className: 'dm-field' },
                        h('span', { className: 'dm-label' }, t('创意气质')),
                        h('div', { className: 'dm-tone-list', role: 'group', 'aria-label': t('创意气质') }, TONES.map((tone) => h('button', {
                          key: tone.id || 'open', type: 'button', className: `dm-tone${form.tone === tone.id ? ' dm-tone-active' : ''}`,
                          'aria-pressed': form.tone === tone.id, onClick: () => updateForm('tone', tone.id),
                        }, t(tone.label))))),
                      h('div', { className: 'dm-field' },
                        h('label', { className: 'dm-label', htmlFor: 'dm-keywords' }, t('关键词 / 限制')),
                        h('input', { id: 'dm-keywords', className: 'dm-input', type: 'text', maxLength: 200, value: form.keywords, placeholder: t('材质、预算、必须包含的元素…'), onChange: (event) => updateForm('keywords', event.target.value) })))),
                  h('div', { className: 'dm-brief-actions' },
                    h(Btn, { kind: 'primary', icon: loading ? undefined : 'sparkle', onClick: () => generate(), disabled: loading, className: 'dm-generate' },
                      loading ? h('span', { className: 'dm-spinner', 'aria-hidden': true }) : null,
                      loading ? t('生成中…') : sameBrief ? t('再激发 3 个灵感') : t('激发 3 个灵感')),
                    h(Btn, { kind: 'ghost', small: true, onClick: resetForm, disabled: loading }, t('重置'))),
                  h('div', { className: 'dm-brief-foot' },
                    h('span', null, h(Icon, { name: 'sparkle', size: 13 }), ' ', t('Ctrl / ⌘ + Enter 快速生成')),
                    h('span', { className: 'dm-privacy' }, h(Icon, { name: 'lock', size: 12 }), ' ', t('需求只会发送到当前配置的模型；档案保存在本机浏览器。')))),
                loading
                  ? h(LoadingStage, { elapsed, onStop: stopGeneration, seedTitle: loadingSeed })
                  : result
                    ? h(ResultView, {
                        result, busy: loading, error,
                        onFresh: freshBatch, onRetry: retryLast,
                        onCopyAll: copyAll, onExport: exportMarkdown,
                        onFavorite: () => toggleFavorite(result), onCopyCard: copyCard, onDeepen: deepen, elapsed,
                      })
                    : error
                      ? h(ErrorStage, { message: error, onRetry: retryLast })
                      : h(EmptyStage))))
    }

    const SidebarIcon = (props) => h(Icon, { name: 'sparkle', size: typeof props.size === 'number' ? props.size : 18 })

    // ---------------------------------------------------------------------
    // Styles. Chrome uses only host theme tokens; literal colours are artwork.
    // ---------------------------------------------------------------------
    const CSS = `
      .dm-page{box-sizing:border-box;height:100%;min-height:0;overflow:auto;background:var(--dsw-alias-bg-base,#fff);color:var(--dsw-alias-label-primary,#1a1a1a);font:inherit;font-size:13px;line-height:21px;isolation:isolate;}
      .dm-page *,.dm-page *::before,.dm-page *::after{box-sizing:border-box;}
      .dm-page button,.dm-page input,.dm-page textarea{font:inherit;}
      .dm-page button{cursor:pointer;}
      .dm-shell{width:100%;max-width:1320px;margin:0 auto;padding:26px 28px 56px;}
      .dm-eyebrow{font-size:11px;line-height:16px;letter-spacing:.12em;color:var(--dsw-alias-label-secondary,#666);text-transform:uppercase;font-weight:600;}
      .dm-title{margin:2px 0 0;font-size:26px;line-height:34px;font-weight:680;letter-spacing:-.02em;}
      .dm-tagline{margin:4px 0 0;font-size:13px;line-height:21px;color:var(--dsw-alias-label-secondary,#666);}
      .dm-top{display:flex;align-items:flex-start;justify-content:space-between;gap:24px;flex-wrap:wrap;margin-bottom:24px;}
      .dm-brand{display:flex;align-items:center;gap:13px;min-width:0;}
      .dm-brand>svg{flex:0 0 auto;border-radius:13px;box-shadow:0 5px 18px rgba(29,42,51,.14);}
      .dm-brand-text{min-width:0;}
      .dm-top-right{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:10px;}
      .dm-model{display:inline-flex;align-items:center;gap:7px;min-width:0;max-width:260px;height:30px;padding:0 11px;border:1px solid var(--dsw-alias-border-l1,#e5e5e5);border-radius:999px;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-secondary,#666);font-size:12px;line-height:18px;}
      .dm-model-dot{width:7px;height:7px;border-radius:50%;background:var(--dsw-alias-state-idle-primary,#999);flex:0 0 auto;}
      .dm-model-ready .dm-model-dot{background:var(--dsw-alias-state-success-primary,#2c9a65);}
      .dm-model-down .dm-model-dot{background:var(--dsw-alias-state-error-primary,#d0493a);}
      .dm-model-checking .dm-model-dot{animation:dm-pulse 1.4s ease-in-out infinite;}
      .dm-model-label{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--dsw-alias-label-primary,#1a1a1a);font-weight:560;}
      .dm-model-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;padding-left:7px;border-left:1px solid var(--dsw-alias-border-l1,#e5e5e5);}
      .dm-tabs{display:inline-flex;align-items:center;gap:3px;padding:3px;border:1px solid var(--dsw-alias-border-l1,#e5e5e5);border-radius:12px;background:var(--dsw-alias-bg-layer-1,#fff);}
      .dm-tab{display:inline-flex;align-items:center;gap:6px;border:0;border-radius:9px;padding:6px 11px;background:transparent;color:var(--dsw-alias-label-secondary,#666);font-size:12.5px;line-height:20px;font-weight:540;white-space:nowrap;}
      .dm-tab:hover{color:var(--dsw-alias-label-primary,#1a1a1a);background:var(--dsw-alias-bg-layer-2,#f6f6f6);}
      .dm-tab-active,.dm-tab-active:hover{background:var(--dsw-alias-brand-primary,#3c62f5);color:#fff;}
      .dm-tab-count{display:inline-flex;min-width:18px;height:18px;align-items:center;justify-content:center;border-radius:999px;padding:0 6px;background:var(--dsw-alias-bg-layer-2,#f1f1f1);color:var(--dsw-alias-label-secondary,#666);font-size:10px;line-height:18px;font-weight:650;}
      .dm-tab-active .dm-tab-count{background:rgba(255,255,255,.22);color:#fff;}
      .dm-workspace{display:grid;grid-template-columns:minmax(300px,350px) minmax(0,1fr);gap:20px;align-items:start;}
      .dm-brief,.dm-stage,.dm-archive{min-width:0;border:1px solid var(--dsw-alias-border-l1,#e5e5e5);border-radius:18px;background:var(--dsw-alias-bg-layer-1,#fff);box-shadow:0 1px 2px rgba(20,30,40,.03);}
      .dm-brief{padding:20px 18px 18px;}
      .dm-brief-head{margin-bottom:16px;}
      .dm-brief-title{margin:0;font-size:15px;line-height:23px;font-weight:650;letter-spacing:-.01em;}
      .dm-brief-sub{margin:3px 0 0;color:var(--dsw-alias-label-secondary,#666);font-size:12px;line-height:19px;}
      .dm-label{display:flex;align-items:center;gap:7px;margin:0 0 6px;font-size:12px;line-height:18px;font-weight:600;color:var(--dsw-alias-label-secondary,#555);}
      .dm-required{color:var(--dsw-alias-state-error-primary,#d0493a);font-size:10px;font-weight:600;letter-spacing:.04em;}
      .dm-textarea,.dm-input{display:block;width:100%;border:1px solid var(--dsw-alias-border-l2,#d8d8d8);border-radius:11px;background:var(--dsw-alias-bg-base,#fff);color:var(--dsw-alias-label-primary,#1a1a1a);outline:none;transition:border-color .15s, box-shadow .15s;}
      .dm-textarea{min-height:136px;resize:vertical;padding:11px 12px;font-size:13px;line-height:21px;}
      .dm-input{height:36px;padding:0 10px;font-size:12.5px;line-height:20px;}
      .dm-textarea::placeholder,.dm-input::placeholder{color:var(--dsw-alias-label-secondary,#8a8a8a);opacity:.72;}
      .dm-textarea:focus,.dm-input:focus{border-color:var(--dsw-alias-brand-primary,#3c62f5);box-shadow:0 0 0 3px rgba(60,98,245,.12);}
      .dm-input-invalid{border-color:var(--dsw-alias-state-error-primary,#d0493a);}
      .dm-field-error{margin:6px 0 0;color:var(--dsw-alias-state-error-primary,#d0493a);font-size:11.5px;line-height:18px;}
      .dm-examples{margin-top:12px;}
      .dm-examples-label{display:block;margin-bottom:7px;color:var(--dsw-alias-label-secondary,#777);font-size:11px;line-height:16px;}
      .dm-example-list{display:flex;flex-wrap:wrap;gap:6px;}
      .dm-example-chip{border:1px solid var(--dsw-alias-border-l1,#e5e5e5);border-radius:999px;padding:4px 9px;background:var(--dsw-alias-bg-base,#fff);color:var(--dsw-alias-label-secondary,#555);font-size:11.5px;line-height:18px;text-align:left;max-width:100%;}
      .dm-example-chip:hover{border-color:var(--dsw-alias-border-l2,#ccc);background:var(--dsw-alias-bg-layer-2,#f7f7f7);color:var(--dsw-alias-label-primary,#1a1a1a);}
      .dm-details{margin-top:17px;padding-top:14px;border-top:1px solid var(--dsw-alias-border-l1,#eaeaea);}
      .dm-details-summary{display:flex;align-items:center;justify-content:space-between;gap:10px;list-style:none;cursor:pointer;color:var(--dsw-alias-label-primary,#1a1a1a);font-size:12px;line-height:18px;font-weight:600;user-select:none;}
      .dm-details-summary::-webkit-details-marker{display:none;}
      .dm-details-summary::after{content:'+';margin-left:auto;color:var(--dsw-alias-label-secondary,#888);font-size:15px;font-weight:400;line-height:16px;width:16px;text-align:center;}
      .dm-details[open] .dm-details-summary::after{content:'–';}
      .dm-details-hint{color:var(--dsw-alias-label-secondary,#999);font-size:10.5px;font-weight:400;letter-spacing:.04em;}
      .dm-details-hint{margin-left:auto;}
      .dm-fields{display:flex;flex-direction:column;gap:11px;margin-top:13px;}
      .dm-field{min-width:0;}
      .dm-tone-list{display:flex;flex-wrap:wrap;gap:5px;}
      .dm-tone{border:1px solid var(--dsw-alias-border-l1,#e0e0e0);border-radius:999px;padding:3px 9px;background:transparent;color:var(--dsw-alias-label-secondary,#666);font-size:11.5px;line-height:19px;}
      .dm-tone:hover{background:var(--dsw-alias-bg-layer-2,#f7f7f7);color:var(--dsw-alias-label-primary,#1a1a1a);}
      .dm-tone-active,.dm-tone-active:hover{border-color:transparent;background:var(--dsw-alias-brand-primary,#3c62f5);color:#fff;}
      .dm-brief-actions{display:flex;align-items:center;gap:8px;margin-top:18px;}
      .dm-generate{flex:1;justify-content:center;min-height:42px;border-radius:12px;font-size:13.5px;font-weight:630;}
      .dm-brief-foot{display:flex;flex-direction:column;gap:5px;margin-top:12px;color:var(--dsw-alias-label-secondary,#888);font-size:10.5px;line-height:16px;}
      .dm-brief-foot>span{display:flex;align-items:flex-start;gap:3px;}
      .dm-privacy{color:var(--dsw-alias-label-secondary,#888);}
      .dm-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:6px 12px;border:1px solid var(--dsw-alias-border-l2,#d5d5d5);border-radius:10px;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#1a1a1a);font-size:12.5px;line-height:20px;font-weight:540;white-space:nowrap;transition:background .15s,border-color .15s,opacity .15s;}
      .dm-btn:hover:not(:disabled){background:var(--dsw-alias-bg-layer-2,#f5f5f5);}
      .dm-btn:disabled{opacity:.5;cursor:default;}
      .dm-btn-small{min-height:29px;padding:3px 8px;border-radius:8px;font-size:11.5px;gap:4px;}
      .dm-btn-primary{border-color:transparent;background:var(--dsw-alias-brand-primary,#3c62f5);color:#fff;box-shadow:0 1px 2px rgba(30,60,180,.14);}
      .dm-btn-primary:hover:not(:disabled){background:var(--dsw-alias-brand-primary,#3c62f5);filter:brightness(.96);}
      .dm-btn-ghost{border-color:transparent;background:transparent;color:var(--dsw-alias-label-secondary,#666);}
      .dm-btn-ghost:hover:not(:disabled){background:var(--dsw-alias-bg-layer-2,#f5f5f5);color:var(--dsw-alias-label-primary,#1a1a1a);}
      .dm-btn-danger{color:var(--dsw-alias-state-error-primary,#c33);}
      .dm-page button:focus-visible,.dm-page summary:focus-visible,.dm-page input:focus-visible,.dm-page textarea:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#3c62f5);outline-offset:2px;}
      .dm-spinner{width:14px;height:14px;border-radius:50%;border:2px solid rgba(255,255,255,.4);border-top-color:#fff;animation:dm-spin .8s linear infinite;flex:0 0 auto;}
      .dm-stage{padding:22px 22px 24px;}
      .dm-stage-empty{display:flex;flex-direction:column;align-items:center;text-align:center;min-height:530px;padding:30px 28px 36px;justify-content:center;overflow:hidden;}
      .dm-empty-art{position:relative;width:238px;height:174px;margin:0 auto 18px;flex:0 0 auto;}
      .dm-art-card{position:absolute;width:128px;height:158px;border-radius:15px;padding:14px;display:flex;flex-direction:column;gap:7px;box-shadow:0 10px 24px rgba(24,31,42,.17);}
      .dm-art-card-1{left:55px;top:10px;background:#1D2A33;transform:rotate(-3deg);z-index:3;}
      .dm-art-card-2{left:97px;top:14px;width:116px;height:144px;background:#F0E6D2;transform:rotate(8deg);z-index:2;}
      .dm-art-card-3{left:23px;top:19px;width:112px;height:136px;background:#E9E1D4;transform:rotate(-13deg);z-index:1;}
      .dm-art-swatches{display:flex;gap:4px;margin-bottom:5px;}
      .dm-art-swatches span{width:18px;height:18px;border-radius:50%;display:block;}
      .dm-art-line{display:block;height:6px;border-radius:99px;opacity:.9;}
      .dm-art-line-big{height:9px;}
      .dm-art-spark{position:absolute;right:12px;bottom:13px;display:flex;}
      .dm-art-dot{position:absolute;border-radius:50%;display:block;}
      .dm-art-dot-a{width:18px;height:18px;background:#E96A45;left:18px;top:30px;box-shadow:0 5px 12px rgba(233,106,69,.28);}
      .dm-art-dot-b{width:9px;height:9px;background:#F2C35C;right:8px;bottom:34px;}
      .dm-empty-title{margin:8px 0 0;max-width:520px;font-size:25px;line-height:35px;letter-spacing:-.025em;font-weight:680;}
      .dm-empty-copy{max-width:520px;margin:10px 0 0;color:var(--dsw-alias-label-secondary,#666);font-size:13px;line-height:22px;}
      .dm-empty-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;width:100%;max-width:620px;margin-top:24px;text-align:left;}
      .dm-empty-step{display:flex;flex-direction:column;gap:5px;padding:12px 13px;border:1px solid var(--dsw-alias-border-l1,#e6e6e6);border-radius:12px;background:var(--dsw-alias-bg-layer-2,#f7f7f7);}
      .dm-empty-step strong{font-size:11.5px;line-height:18px;font-weight:650;}
      .dm-empty-step span{font-size:11.5px;line-height:18px;color:var(--dsw-alias-label-secondary,#666);}
      .dm-empty-hint{margin:18px 0 0;color:var(--dsw-alias-label-secondary,#888);font-size:11.5px;line-height:18px;}
      .dm-kicker{margin-bottom:7px;color:var(--dsw-alias-label-secondary,#777);font-size:10px;line-height:15px;font-weight:650;letter-spacing:.1em;text-transform:uppercase;}
      .dm-loading-head{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;margin:16px 0 18px;}
      .dm-loading-title{margin:0;font-size:19px;line-height:28px;letter-spacing:-.01em;font-weight:650;}
      .dm-loading-seed{margin:4px 0 0;font-size:12.5px;line-height:19px;font-weight:560;color:var(--dsw-alias-label-primary,#333);}
      .dm-loading-note{margin:5px 0 0;color:var(--dsw-alias-label-secondary,#777);font-size:12px;line-height:19px;}
      .dm-loading-time{margin:7px 0 0;color:var(--dsw-alias-label-secondary,#888);font-size:11px;line-height:16px;font-variant-numeric:tabular-nums;}
      .dm-stop{flex:0 0 auto;}
      .dm-progress{position:relative;height:3px;width:100%;overflow:hidden;border-radius:99px;background:var(--dsw-alias-bg-layer-2,#ececec);}
      .dm-progress-bar{position:absolute;inset:0 auto 0 0;width:38%;display:block;border-radius:99px;background:var(--dsw-alias-brand-primary,#3c62f5);animation:dm-progress 1.6s ease-in-out infinite;}
      .dm-skeleton-list{display:flex;flex-direction:column;gap:12px;}
      .dm-skeleton-card{border:1px solid var(--dsw-alias-border-l1,#e8e8e8);border-radius:14px;padding:18px;display:flex;flex-direction:column;gap:10px;background:var(--dsw-alias-bg-layer-1,#fff);}
      .dm-skeleton-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:2px;}
      .dm-skel{display:block;height:10px;border-radius:99px;background:linear-gradient(90deg,var(--dsw-alias-bg-layer-2,#efefef) 0%,var(--dsw-alias-bg-layer-1,#fafafa) 45%,var(--dsw-alias-bg-layer-2,#efefef) 100%);background-size:220% 100%;animation:dm-shimmer 1.7s linear infinite;}
      .dm-skel-title{width:32%;height:18px;}
      .dm-skel-num{width:28px;height:16px;}
      .dm-skel-line{height:9px;}
      .dm-skel-w88{width:88%;}.dm-skel-w80{width:80%;}.dm-skel-w72{width:72%;}.dm-skel-w62{width:62%;}.dm-skel-w50{width:50%;}
      .dm-skeleton-swatches{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:4px 0 3px;}
      .dm-skeleton-swatches span{height:44px;border-radius:9px;background:var(--dsw-alias-bg-layer-2,#efefef);animation:dm-shimmer 1.7s linear infinite;}
      .dm-skeleton-copy{display:flex;flex-direction:column;gap:9px;padding:14px;border-radius:11px;background:var(--dsw-alias-bg-layer-2,#f6f6f6);}
      .dm-banner{display:flex;align-items:flex-start;gap:8px;margin-bottom:14px;border:1px solid var(--dsw-alias-border-l1,#e3e3e3);border-radius:10px;padding:9px 11px;background:var(--dsw-alias-bg-layer-2,#f7f7f7);color:var(--dsw-alias-label-primary,#1a1a1a);font-size:12px;line-height:19px;}
      .dm-banner>svg{margin-top:2px;color:var(--dsw-alias-state-success-primary,#2c9a65);}
      .dm-banner-error{border-color:var(--dsw-alias-state-error-primary,#d0493a);}
      .dm-banner-error>svg{color:var(--dsw-alias-state-error-primary,#d0493a);}
      .dm-banner-warn{border-color:var(--dsw-alias-state-warn-primary,#c98a00);}
      .dm-banner-warn>svg{color:var(--dsw-alias-state-warn-primary,#c98a00);}
      .dm-banner-info>svg{color:var(--dsw-alias-label-secondary,#888);}
      .dm-banner-global{max-width:none;margin:-8px 0 16px;background:var(--dsw-alias-bg-layer-1,#fff);}
      .dm-banner-link{margin-left:auto;border:0;background:transparent;color:var(--dsw-alias-state-error-primary,#d0493a);font-size:12px;font-weight:600;padding:0 2px;white-space:nowrap;}
      .dm-stage-error{display:flex;flex-direction:column;align-items:center;text-align:center;justify-content:center;min-height:420px;padding:34px 28px;}
      .dm-error-icon{width:48px;height:48px;border-radius:15px;display:flex;align-items:center;justify-content:center;background:var(--dsw-alias-bg-layer-2,#f5f5f5);color:var(--dsw-alias-state-error-primary,#d0493a);margin-bottom:14px;}
      .dm-error-title{margin:0;font-size:19px;line-height:28px;font-weight:650;}
      .dm-error-message{max-width:520px;margin:8px 0 0;color:var(--dsw-alias-label-secondary,#666);font-size:12.5px;line-height:21px;overflow-wrap:anywhere;}
      .dm-error-actions{margin-top:18px;}
      .dm-error-foot{margin:20px 0 0;color:var(--dsw-alias-label-secondary,#888);font-size:11.5px;line-height:18px;}
      .dm-result-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:16px;}
      .dm-result-head>div:first-child{min-width:0;flex:1 1 240px;}
      .dm-result-brief{margin:0;font-size:14px;line-height:22px;font-weight:560;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
      .dm-result-meta{margin:5px 0 0;color:var(--dsw-alias-label-secondary,#888);font-size:11px;line-height:17px;}
      .dm-result-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}
      .dm-inline-progress{position:relative;display:flex;align-items:center;gap:10px;margin-bottom:12px;padding-bottom:20px;}
      .dm-inline-progress .dm-progress-bar{top:0;bottom:auto;height:3px;}
      .dm-inline-progress-text{color:var(--dsw-alias-label-secondary,#777);font-size:11px;line-height:16px;margin-top:6px;}
      .dm-card-list{display:flex;flex-direction:column;gap:14px;transition:opacity .2s;}
      .dm-card-list-busy{opacity:.55;pointer-events:none;}
      .dm-card{position:relative;border:1px solid var(--dsw-alias-border-l1,#e6e6e6);border-radius:15px;padding:21px 20px 16px;background:var(--dsw-alias-bg-layer-1,#fff);overflow:hidden;}
      .dm-card::before{content:'';position:absolute;left:0;right:0;top:0;height:3px;background:var(--dm-accent,#d8d8d8);}
      .dm-card:hover{border-color:var(--dsw-alias-border-l2,#cfcfcf);}
      .dm-card-head{display:flex;align-items:flex-start;gap:12px;margin-bottom:15px;}
      .dm-card-index{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:10px;background:var(--dsw-alias-bg-layer-2,#f4f4f4);color:var(--dsw-alias-label-secondary,#666);font-size:11.5px;line-height:18px;font-weight:650;letter-spacing:.02em;flex:0 0 auto;font-variant-numeric:tabular-nums;}
      .dm-card-titles{min-width:0;}
      .dm-card-title{margin:0;font-size:21px;line-height:29px;font-weight:680;letter-spacing:-.02em;overflow-wrap:anywhere;}
      .dm-card-oneliner{margin:4px 0 0;color:var(--dsw-alias-label-secondary,#666);font-size:12.5px;line-height:20px;overflow-wrap:anywhere;}
      .dm-palette{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:0 0 18px;}
      .dm-palette-item{min-width:0;display:flex;flex-direction:column;gap:5px;}
      .dm-swatch{display:block;height:50px;border-radius:9px;border:1px solid rgba(0,0,0,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);}
      .dm-palette-name{font-size:11px;line-height:16px;font-weight:560;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
      .dm-palette-hex{font-size:10.5px;line-height:15px;color:var(--dsw-alias-label-secondary,#888);letter-spacing:.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums;}
      .dm-section{margin-top:16px;}
      .dm-section .dm-kicker{margin-bottom:5px;}
      .dm-text{margin:0;font-size:12.5px;line-height:21px;color:var(--dsw-alias-label-primary,#333);overflow-wrap:anywhere;white-space:pre-wrap;}
      .dm-copy{margin:0;padding:15px 16px 14px;border:1px solid var(--dsw-alias-border-l1,#e8e8e8);border-radius:12px;background:var(--dsw-alias-bg-layer-2,#f7f6f3);}
      .dm-copy-headline{margin:0;font-family:'Noto Serif SC','Songti SC','STSong',Georgia,serif;font-size:23px;line-height:32px;font-weight:650;letter-spacing:-.01em;color:var(--dsw-alias-label-primary,#1a1a1a);overflow-wrap:anywhere;}
      .dm-copy-tagline{margin:8px 0 0;font-size:13px;line-height:21px;font-weight:560;color:var(--dsw-alias-label-primary,#333);overflow-wrap:anywhere;}
      .dm-copy-body{margin:7px 0 0;font-size:12px;line-height:20px;color:var(--dsw-alias-label-secondary,#666);overflow-wrap:anywhere;white-space:pre-wrap;}
      .dm-tags{display:flex;flex-wrap:wrap;gap:6px;}
      .dm-tag{display:inline-flex;align-items:center;min-height:24px;padding:2px 9px;border:1px solid var(--dsw-alias-border-l1,#e3e3e3);border-radius:999px;background:var(--dsw-alias-bg-layer-2,#f8f8f8);color:var(--dsw-alias-label-secondary,#555);font-size:11px;line-height:18px;}
      .dm-apps{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:5px;}
      .dm-apps li{position:relative;margin:0;padding-left:14px;font-size:12.5px;line-height:20px;color:var(--dsw-alias-label-primary,#333);overflow-wrap:anywhere;}
      .dm-apps li::before{content:'';position:absolute;left:2px;top:8px;width:4px;height:4px;border-radius:50%;background:var(--dm-accent,#999);}
      .dm-section-next{padding:11px 12px;border-radius:10px;background:var(--dsw-alias-bg-layer-2,#f7f7f7);}
      .dm-section-next .dm-kicker{margin-bottom:3px;}
      .dm-card-actions{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:18px;padding-top:13px;border-top:1px solid var(--dsw-alias-border-l1,#ececec);}
      .dm-archive{padding:24px 24px 26px;}
      .dm-archive-head{display:flex;align-items:flex-end;justify-content:space-between;gap:18px;flex-wrap:wrap;margin-bottom:20px;}
      .dm-archive-title{margin:0;font-size:22px;line-height:30px;font-weight:680;letter-spacing:-.02em;}
      .dm-archive-copy{margin:5px 0 0;max-width:560px;color:var(--dsw-alias-label-secondary,#666);font-size:12px;line-height:19px;}
      .dm-filter{display:inline-flex;gap:3px;padding:3px;border:1px solid var(--dsw-alias-border-l1,#e5e5e5);border-radius:10px;background:var(--dsw-alias-bg-layer-1,#fff);}
      .dm-filter-btn{border:0;border-radius:7px;padding:5px 10px;background:transparent;color:var(--dsw-alias-label-secondary,#666);font-size:11.5px;line-height:18px;}
      .dm-filter-btn:hover{color:var(--dsw-alias-label-primary,#1a1a1a);background:var(--dsw-alias-bg-layer-2,#f6f6f6);}
      .dm-filter-active,.dm-filter-active:hover{background:var(--dsw-alias-label-primary,#1a1a1a);color:var(--dsw-alias-bg-base,#fff);}
      .dm-archive-empty{display:flex;flex-direction:column;align-items:center;text-align:center;padding:66px 20px 76px;}
      .dm-archive-empty-icon{width:54px;height:54px;border-radius:16px;display:flex;align-items:center;justify-content:center;background:var(--dsw-alias-bg-layer-2,#f5f5f5);color:var(--dsw-alias-label-secondary,#777);margin-bottom:14px;}
      .dm-archive-empty h3{margin:0;font-size:15px;line-height:23px;font-weight:650;}
      .dm-archive-empty p{margin:5px 0 18px;color:var(--dsw-alias-label-secondary,#777);font-size:12px;line-height:19px;}
      .dm-archive-list{display:flex;flex-direction:column;gap:10px;}
      .dm-archive-item{display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;padding:15px 16px;border:1px solid var(--dsw-alias-border-l1,#e8e8e8);border-radius:13px;background:var(--dsw-alias-bg-layer-1,#fff);}
      .dm-archive-item:hover{border-color:var(--dsw-alias-border-l2,#ccc);}
      .dm-archive-item-main{flex:1 1 320px;min-width:0;}
      .dm-archive-item-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap;color:var(--dsw-alias-label-secondary,#888);font-size:10.5px;line-height:16px;}
      .dm-archive-model{padding-left:8px;border-left:1px solid var(--dsw-alias-border-l1,#e5e5e5);max-width:220px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
      .dm-archive-saved{display:inline-flex;align-items:center;gap:3px;color:var(--dsw-alias-brand-primary,#3c62f5);}
      .dm-archive-req{margin:5px 0 0;font-size:13px;line-height:21px;font-weight:560;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
      .dm-archive-tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;}
      .dm-archive-tag{display:inline-flex;align-items:center;gap:4px;max-width:100%;padding:2px 7px;border-radius:6px;background:var(--dsw-alias-bg-layer-2,#f6f6f6);color:var(--dsw-alias-label-secondary,#666);font-size:11px;line-height:18px;overflow-wrap:anywhere;}
      .dm-archive-actions{display:flex;align-items:center;gap:4px;flex-wrap:wrap;}
      .dm-confirm{display:inline-flex;align-items:center;gap:4px;flex-wrap:wrap;}
      @keyframes dm-spin{to{transform:rotate(360deg);}}
      @keyframes dm-pulse{0%,100%{opacity:.45;}50%{opacity:1;}}
      @keyframes dm-progress{0%{left:-42%;}100%{left:102%;}}
      @keyframes dm-shimmer{0%{background-position:150% 0;}100%{background-position:-70% 0;}}
      @media (max-width:980px){
        .dm-workspace{grid-template-columns:minmax(0,1fr);}
        .dm-brief{order:1;}
        .dm-stage,.dm-archive{order:2;}
        .dm-stage-empty{min-height:390px;}
      }
      @media (max-width:660px){
        .dm-shell{padding:18px 14px 38px;}
        .dm-title{font-size:23px;line-height:31px;}
        .dm-top{gap:16px;margin-bottom:17px;}
        .dm-top-right{justify-content:flex-start;width:100%;}
        .dm-model{max-width:100%;}
        .dm-brief,.dm-stage,.dm-archive{padding:17px 15px;border-radius:15px;}
        .dm-stage-empty{padding:24px 16px 28px;min-height:0;}
        .dm-empty-title{font-size:21px;line-height:30px;}
        .dm-empty-steps{grid-template-columns:minmax(0,1fr);gap:7px;}
        .dm-palette{grid-template-columns:repeat(2,minmax(0,1fr));}
        .dm-card{padding:19px 15px 14px;}
        .dm-card-title{font-size:20px;line-height:28px;}
        .dm-copy{padding:13px 13px 12px;}
        .dm-copy-headline{font-size:21px;line-height:30px;}
        .dm-result-actions{width:100%;}
        .dm-result-actions .dm-btn{flex:1 1 auto;}
        .dm-archive-head{align-items:flex-start;}
        .dm-archive-item{align-items:flex-start;}
        .dm-empty-art{transform:scale(.9);transform-origin:center;margin-bottom:8px;}
        .dm-loading-head{flex-direction:column;gap:10px;}
      }
      @media (prefers-reduced-motion:reduce){
        .dm-page *,.dm-page *::before,.dm-page *::after{animation-duration:.001ms !important;animation-iteration-count:1 !important;transition-duration:.001ms !important;scroll-behavior:auto !important;}
      }
    `

    return {
      inject: ['slots'],
      apply(ctx) {
        try {
          ctx.inject?.(['locale'], (localeCtx) => {
            localeCtx.effect(() => {
              const service = localeCtx.locale
              if (!service) return undefined
              const sync = () => {
                try {
                  const state = service.getSnapshot?.() ?? service.getLocale?.()
                  const id = typeof state === 'string' ? state : state?.active ?? state?.locale ?? state?.language
                  if (typeof id === 'string' && id) applyHostLocale(id)
                } catch {
                  // Keep the previous language.
                }
              }
              let stop
              try { stop = service.subscribe?.(sync) } catch { stop = undefined }
              sync()
              return () => { if (typeof stop === 'function') stop() }
            }, 'design-muse locale')
          })
        } catch {
          // The locale service is optional; Chinese remains the fallback.
        }
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: PANEL_ID }, DesignMusePage))
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: PANEL_ID, order: 45,
          label: () => activeLocale === 'en' ? 'Design Muse' : '灵感缪斯',
        }, SidebarIcon))
      },
    }
  },
})
