import { getArticleTheme, renderThemeHeading, wrapArticleContainer } from './articleThemes.js'

const CODE_INDENT_RE = /^(?:\t|    )/
const IMG_RE = /!\[([^\]]*)\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g
const HASH_HEADING_RE = /^(#{1,6})\s+(.+)$/
// “第二部分就是……”是正文，不应因为以“第二部分”开头而被识别成标题。
// 对“第 X 章/部分”形式要求后面有空格或冒号，避免吞掉正文；中文数字序号仍可不加空格。
const H1_RE = /^(?:[一二三四五六七八九十]+[、.．]\s*|第[一二三四五六七八九十]+[章节篇部分](?:\s+|[：:]\s*))(.+)$/
const H2_RE = /^(?:[（(][一二三四五六七八九十]+[)）])\s*(.+)$/
const H3_RE = /^(?:[【［][^】］]+[】］])\s*(.+)$/
const HR_RE = /^([-*_])(?:\s*\1){2,}$/
const TASK_RE = /^[-*]\s+\[([ xX])\]\s+(.+)$/
const OL_RE = /^\d+[.．、]\s+(.+)$/
const UL_RE = /^[-*•●]\s+(.+)$/
const QUOTE_RE = /^\s*>\s?(.*)$/
const CALLOUT_RE = /^\[!([A-Za-z][\w-]*)\]([+-])?(?:\s+(.*))?$/
const STANDALONE_IMG_RE = /^!\[[^\]]*\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)$/
const BOLD_ITALIC_RE = /\*\*\*(.+?)\*\*\*/g
const BOLD_RE = /\*\*(.+?)\*\*/g
const ITALIC_RE = /(^|[^\w*])\*([^\s*](?:[^*\n]*?[^\s*])?)\*(?=[^\w*]|$)/g
const HIGHLIGHT_RE = /==(.+?)==/g
const STRIKE_RE = /~~(.+?)~~/g
const INLINE_CODE_RE = /`([^`]+)`/g
const LINK_RE = /\[([^\]]*)\]\(((?:[^()\s]|\([^()\s]*\))+)\)/g

const FORMULA_INLINE_DPI = 200
const FORMULA_DISPLAY_DPI = 240
const FORMULA_RETINA_SCALE = 2

const LI_STYLE = 'margin-bottom:6px;'
const MAX_LIST_DEPTH = 8

const CALLOUT_META = {
  note: { label: 'Note', icon: '✎' },
  abstract: { label: 'Abstract', icon: '▤' },
  summary: { label: 'Summary', icon: '▤' },
  tldr: { label: 'TL;DR', icon: '▤' },
  info: { label: 'Info', icon: 'ⓘ' },
  todo: { label: 'Todo', icon: '☑' },
  tip: { label: 'Tip', icon: '✦' },
  hint: { label: 'Hint', icon: '✦' },
  important: { label: 'Important', icon: '★' },
  success: { label: 'Success', icon: '✓' },
  check: { label: 'Check', icon: '✓' },
  done: { label: 'Done', icon: '✓' },
  question: { label: 'Question', icon: '?' },
  help: { label: 'Help', icon: '?' },
  faq: { label: 'FAQ', icon: '?' },
  warning: { label: 'Warning', icon: '⚠' },
  caution: { label: 'Caution', icon: '⚠' },
  attention: { label: 'Attention', icon: '⚠' },
  failure: { label: 'Failure', icon: '×' },
  fail: { label: 'Fail', icon: '×' },
  missing: { label: 'Missing', icon: '×' },
  danger: { label: 'Danger', icon: '!' },
  error: { label: 'Error', icon: '!' },
  bug: { label: 'Bug', icon: '⚙' },
  example: { label: 'Example', icon: '▣' },
  quote: { label: 'Quote', icon: '❞' },
  cite: { label: 'Cite', icon: '❞' },
}

function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }
  return String(text).replace(/[&<>"']/g, m => map[m])
}

function isCaptionText(text) {
  return /^(?:图|表|Figure|Fig\.?|Table)\s*(?:[Ss]?\d+[A-Za-z]?(?:[-–—.]\d+)?)?\s*[:：.|｜]/i.test(text.trim())
}

function isFalsePositiveMath(latex) {
  const trimmed = latex.trim()
  if (!trimmed || latex !== trimmed) return true
  if (/[\u4e00-\u9fff]/.test(trimmed) && !/\\(?:text|mathrm|mbox|operatorname|textbf|textit)\s*\{/.test(trimmed)) {
    return true
  }
  return false
}

function buildFormulaUrl(latex, display = false) {
  const prefix = display ? `\\dpi{${FORMULA_DISPLAY_DPI}} ` : `\\dpi{${FORMULA_INLINE_DPI}}\\inline `
  return `https://latex.codecogs.com/png.image?${encodeURIComponent(prefix + latex)}`
}

function renderFormula(latex, display = false) {
  const url = buildFormulaUrl(latex, display)
  const role = display ? 'display' : 'inline'
  const baseStyle = display
    ? 'display:inline-block;vertical-align:middle;margin:0 auto;max-width:100%;height:auto;'
    : 'display:inline-block;vertical-align:middle;margin:0 2px;max-width:100%;height:auto;'
  const image = `<img data-gs-formula="${role}" data-gs-scale="${FORMULA_RETINA_SCALE}" src="${url}" alt="${escapeHtml(latex)}" style="${baseStyle}" />`
  return display ? `<section style="text-align:center;margin:16px 0;overflow-x:auto;-webkit-overflow-scrolling:touch;">${image}</section>` : image
}

function collectFenceMatch(line) {
  const trimmed = line.trim()
  const m = trimmed.match(/^([`~]{3,})\s*([^\s`~]*).*$/)
  if (!m) return null
  if (m[1].startsWith('`') && m[2].includes('`')) return null
  return { char: m[1][0], len: m[1].length, lang: m[2] || '' }
}

function isFenceClose(line, fence) {
  if (!fence) return false
  const trimmed = line.trim()
  const re = new RegExp(`^${fence.char}{${fence.len},}$`)
  return re.test(trimmed)
}

function formatCodeHtml(code) {
  return String(code).split('\n').map(rawLine => {
    const withTabs = rawLine.replace(/\t/g, '  ')
    const escaped = escapeHtml(withTabs)
    const withIndent = escaped
      .replace(/^ +/, m => '&nbsp;'.repeat(m.length))
      .replace(/ {2,}/g, m => '&nbsp;'.repeat(m.length))
    return withIndent === '' ? '&nbsp;' : withIndent
  }).join('<br />')
}

function joinSoftLines(prevHtml, nextHtml) {
  if (!prevHtml) return nextHtml
  const prevPlain = prevHtml.replace(/<[^>]+>/g, '')
  const nextPlain = nextHtml.replace(/<[^>]+>/g, '')
  const prevLast = prevPlain.slice(-1)
  const nextFirst = nextPlain.slice(0, 1)
  const cjkRe = /[\u3000-\u9fff\uff00-\uffef]/
  return cjkRe.test(prevLast) || cjkRe.test(nextFirst) ? `${prevHtml}${nextHtml}` : `${prevHtml} ${nextHtml}`
}

const IMG_PH = '\u0000IMG\u0000'
const CODE_PH = '\u0000COD\u0000'
const LINK_PH = '\u0000LNK\u0000'
const MATH_PH = '\u0000MATH\u0000'
const IMG_PH_RE = /\u0000IMG\u0000/g
const CODE_PH_RE = /\u0000COD\u0000/g
const LINK_PH_RE = /\u0000LNK\u0000/g
const MATH_PH_RE = /\u0000MATH\u0000/g
const INLINE_MATH_RE = /(?<![\\$])\$(?!\$)((?:\\\$|[^$\n])+?)(?<!\\)\$(?![$\d])/g

function renderInline(text, theme, { allowBlockImage = true, inTable = false } = {}) {
  const images = []
  const codes = []
  const links = []
  const formulas = []

  let s = text.replace(INLINE_CODE_RE, (_, c) => { codes.push(c); return CODE_PH })
  s = s.replace(IMG_RE, (_, alt, src) => { images.push({ alt, src }); return IMG_PH })
  s = s.replace(LINK_RE, (_, label, href) => { links.push({ text: label, href }); return LINK_PH })
  s = s.replace(INLINE_MATH_RE, (match, latex) => {
    if (isFalsePositiveMath(latex)) return match
    formulas.push(latex)
    return MATH_PH
  })
  s = s.replace(/\\\$/g, '$')

  s = escapeHtml(s)
  s = s.replace(HIGHLIGHT_RE, `<mark style="${theme.highlight}">$1</mark>`)
  s = s.replace(BOLD_ITALIC_RE, `<strong style="${theme.strong}"><em style="${theme.em || 'font-style:italic;'}">$1</em></strong>`)
  s = s.replace(BOLD_RE, `<strong style="${theme.strong}">$1</strong>`)
  s = s.replace(ITALIC_RE, `$1<em style="${theme.em || 'font-style:italic;'}">$2</em>`)
  s = s.replace(STRIKE_RE, '<s style="text-decoration:line-through; color:#999;">$1</s>')

  let li = 0, ii = 0, ci = 0, mi = 0
  s = s.replace(MATH_PH_RE, () => renderFormula(formulas[mi++], false))
  s = s.replace(LINK_PH_RE, () => {
    const link = links[li++]
    const inner = escapeHtml(link.text)
      .replace(BOLD_ITALIC_RE, `<strong style="${theme.strong}"><em style="${theme.em || 'font-style:italic;'}">$1</em></strong>`)
      .replace(BOLD_RE, `<strong style="${theme.strong}">$1</strong>`)
    return `<a href="${escapeHtml(link.href)}" style="${theme.link}">${inner}</a>`
  })
  s = s.replace(CODE_PH_RE, () => {
    const codeHtml = escapeHtml(codes[ci++])
    const finalCode = inTable ? codeHtml.replace(/ /g, '&nbsp;') : codeHtml
    const extraWrap = inTable ? 'white-space:nowrap;' : ''
    return `<code style="${theme.inlineCode}${extraWrap}">${finalCode}</code>`
  })
  s = s.replace(IMG_PH_RE, () => {
    const img = images[ii++]
    let src = img.src
    const m = src.match(/^pasted:(\d+)$/)
    if (m && typeof window !== 'undefined' && window.pastedImages && window.pastedImages[parseInt(m[1], 10)]) {
      src = window.pastedImages[parseInt(m[1], 10)]
    }
    const rawAlt = (img.alt || '').trim()
    const altPlain = rawAlt.replace(/\*([^*]+)\*/g, '$1').replace(/`([^`]+)`/g, '$1')
    const alt = escapeHtml(altPlain)
    const image = `<img src="${escapeHtml(src)}" alt="${alt}" referrerpolicy="no-referrer" style="${theme.image}" />`
    if (!allowBlockImage) return image
    const capInner = renderInline(rawAlt, theme, { allowBlockImage: false })
    const caption = isCaptionText(altPlain) ? `<p data-gs-caption="true" style="${theme.caption}">${capInner}</p>` : ''
    return `${theme.imageWrap ? `<section style="${theme.imageWrap}">${image}</section>` : image}${caption}`
  })
  return s
}

function getCalloutMeta(type) {
  const normalized = String(type || '').toLowerCase()
  return CALLOUT_META[normalized] || {
    label: normalized ? normalized.charAt(0).toUpperCase() + normalized.slice(1) : 'Callout',
    icon: '▌',
  }
}

function getReadableTextColor(hex) {
  const normalized = String(hex || '').replace('#', '')
  if (!/^[0-9a-f]{6}$/i.test(normalized)) return '#FFFFFF'
  const r = parseInt(normalized.slice(0, 2), 16)
  const g = parseInt(normalized.slice(2, 4), 16)
  const b = parseInt(normalized.slice(4, 6), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.72 ? '#2D2D2D' : '#FFFFFF'
}

function splitTableCells(line) {
  let raw = line.trim()
  if (raw.startsWith('|')) raw = raw.slice(1)
  if (raw.endsWith('|') && !raw.endsWith('\\|')) raw = raw.slice(0, -1)

  const cells = []
  let buf = ''
  let i = 0
  let inMath = false
  let codeFenceLen = 0

  while (i < raw.length) {
    const ch = raw[i]
    if (ch === '`') {
      let run = 1
      while (i + run < raw.length && raw[i + run] === '`') run++
      if (codeFenceLen === 0) codeFenceLen = run
      else if (run === codeFenceLen) codeFenceLen = 0
      buf += raw.slice(i, i + run)
      i += run
      continue
    }
    if (ch === '\\' && i + 1 < raw.length && raw[i + 1] === '|') {
      buf += '|'
      i += 2
      continue
    }
    if (codeFenceLen === 0 && ch === '\\' && i + 1 < raw.length) {
      buf += ch + raw[i + 1]
      i += 2
      continue
    }
    if (codeFenceLen === 0 && ch === '$' && raw[i + 1] !== '$') {
      inMath = !inMath
      buf += ch
      i++
      continue
    }
    if (codeFenceLen === 0 && !inMath && ch === '|') {
      cells.push(buf.trim())
      buf = ''
      i++
      continue
    }
    buf += ch
    i++
  }
  cells.push(buf.trim())
  return cells
}

function parseTableAlignments(sepLine) {
  const trimmed = sepLine.trim()
  if (!trimmed.includes('|')) return null
  const cells = splitTableCells(trimmed)
  if (!cells.length) return null
  const hasOuterPipes = trimmed.startsWith('|') && trimmed.endsWith('|')
  if (!hasOuterPipes && cells.length < 2) return null
  if (!cells.every(c => /^:?-{1,}:?$/.test(c))) return null
  return cells.map(c => {
    const left = c.startsWith(':')
    const right = c.endsWith(':')
    if (left && right) return 'center'
    if (right) return 'right'
    return 'left'
  })
}

function isTableDataLine(line) {
  const t = line.trim()
  return Boolean(t && t.includes('|'))
}

function parseMathBlockAt(lines, startIdx) {
  const trimmed = lines[startIdx].trim()
  if (!trimmed.startsWith('$$')) return null
  if (trimmed.length > 4 && trimmed.endsWith('$$')) {
    return { latex: trimmed.slice(2, -2).trim(), endIdx: startIdx }
  }
  const restFirst = trimmed.slice(2).trim()
  let end = startIdx + 1
  while (end < lines.length) {
    const lt = lines[end].trim()
    if (lt === '$$') {
      const inner = [restFirst, ...lines.slice(startIdx + 1, end).map(l => l.trimEnd())]
        .filter(Boolean)
        .join('\n')
        .trim()
      return inner ? { latex: inner, endIdx: end } : null
    }
    if (lt.endsWith('$$')) {
      const lastPart = lt.slice(0, -2).trim()
      const inner = [restFirst, ...lines.slice(startIdx + 1, end).map(l => l.trimEnd()), lastPart]
        .filter(Boolean)
        .join('\n')
        .trim()
      return inner ? { latex: inner, endIdx: end } : null
    }
    end++
  }
  return null
}

function stripFrontmatter(rawMd) {
  let md = String(rawMd).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n')
  const fmMatch = md.match(/^---\n([\s\S]*?)\n---\n*/)
  if (fmMatch && /^[A-Za-z0-9_-]+\s*:/m.test(fmMatch[1])) {
    md = md.slice(fmMatch[0].length)
  }
  return md
}

function renderProseSegment(rawLines, theme, styleStr, marginBottom = '') {
  if (!rawLines.length) return ''
  let acc = ''
  let hadHardBreak = false
  for (let k = 0; k < rawLines.length; k++) {
    const raw = rawLines[k]
    const hardBreak = / {2,}$/.test(raw) && k < rawLines.length - 1
    const html = renderInline(raw.trim(), theme, { allowBlockImage: false })
    if (!acc) {
      acc = html
    } else if (hadHardBreak) {
      acc += html
    } else {
      acc = joinSoftLines(acc, html)
    }
    if (hardBreak) {
      acc += '<br />'
      hadHardBreak = true
    } else {
      hadHardBreak = false
    }
  }
  const marginStyle = marginBottom !== '' ? `margin:${marginBottom};` : ''
  return `<p style="${styleStr}${marginStyle}">${acc}</p>`
}

function renderTable(rows, aligns, headerBgColor, theme) {
  const headerCells = splitTableCells(rows[0])
  const bodyRows = rows.slice(2)
  const colCount = headerCells.length
  const colExtra = colCount >= 4 ? 'min-width:96px;vertical-align:top;' : ''
  const thWrap = colCount >= 4 ? 'white-space:nowrap;' : ''

  const defaultBg = (theme.defaults?.headerBg || '').toLowerCase()
  const chosenBg = (headerBgColor || theme.defaults?.headerBg || '#D94A1E').trim()
  const useNativeThemeHeader = defaultBg && chosenBg.toLowerCase() === defaultBg && theme.th && /background/i.test(theme.th)
  const resolvedHeaderText = useNativeThemeHeader && theme.defaults?.headerText
    ? theme.defaults.headerText
    : getReadableTextColor(chosenBg)

  const theadStyle = useNativeThemeHeader ? '' : ` style="background:${chosenBg};color:${resolvedHeaderText};"`
  let html = `<section style="overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%;"><table style="${theme.table}"><thead${theadStyle}><tr>`
  headerCells.forEach((cell, i) => {
    const align = aligns[i] || 'left'
    let thBase = theme.th || ''
    if (i === colCount - 1) {
      thBase = thBase.replace(/border-right:[^;]+;?/i, '')
    }
    const colorOverride = useNativeThemeHeader ? '' : `background:${chosenBg};color:${resolvedHeaderText};`
    html += `<th style="${thBase}${colorOverride}${colExtra}${thWrap}text-align:${align};">${renderInline(cell, theme, { allowBlockImage: false, inTable: true })}</th>`
  })
  html += '</tr></thead><tbody>'
  bodyRows.forEach((row, ri) => {
    const cells = splitTableCells(row)
    const bg = ri % 2 === 0 ? theme.rowEven : theme.rowOdd
    html += `<tr style="background:${bg};">`
    for (let ci = 0; ci < colCount; ci++) {
      const align = aligns[ci] || 'left'
      html += `<td style="${theme.td}${colExtra}text-align:${align};">${renderInline(cells[ci] ?? '', theme, { allowBlockImage: false, inTable: true })}</td>`
    }
    html += '</tr>'
  })
  html += '</tbody></table></section>'
  return html
}

function getIndent(line) {
  const m = line.match(/^([\t ]*)/)
  if (!m) return 0
  return m[1].replace(/\t/g, '  ').length
}

function classifyLine(line) {
  const trimmed = line.trim()
  if (!trimmed) return { type: 'empty' }

  let m
  if (HR_RE.test(trimmed)) return { type: 'hr' }
  if (m = trimmed.match(HASH_HEADING_RE)) {
    const level = Math.min(m[1].length, 4)
    return { type: `h${level}`, text: m[2].trim(), isMarkdownHash: true }
  }
  if (m = trimmed.match(H1_RE)) return { type: 'h1', text: m[1].trim(), isMarkdownHash: false }
  if (m = trimmed.match(/^(\d+(?:\.\d+)+\s+.+)$/)) return { type: 'h2', text: m[1].trim(), isMarkdownHash: false }
  if (m = trimmed.match(H2_RE)) return { type: 'h2', text: m[1].trim(), isMarkdownHash: false }
  if (m = trimmed.match(H3_RE)) return { type: 'h3', text: m[1].trim(), isMarkdownHash: false }
  if (m = trimmed.match(TASK_RE)) return { type: 'task', checked: m[1].toLowerCase() === 'x', text: m[2].trim() }
  if (m = trimmed.match(OL_RE)) return { type: 'ol', text: m[1].trim() }
  if (m = trimmed.match(UL_RE)) return { type: 'ul', text: m[1].trim() }
  if (STANDALONE_IMG_RE.test(trimmed)) return { type: 'img', text: trimmed }

  return { type: 'p', text: trimmed, raw: line }
}

function isListType(t) {
  return t === 'ol' || t === 'ul' || t === 'task'
}

function isProbableCodeLine(text) {
  if (!text) return false
  if (/^[\u4e00-\u9fa5\u3000-\u303f\uff00-\uffef]/.test(text)) return false
  if (/^[A-Z][a-zA-Z\s.-]+,\s*[A-Z]/.test(text) && /\(\d{4}\)/.test(text)) return false
  if (/^(?:const|let|var|function|def|import|export|class|return|if|for|while|public|private|static|async|await|try|catch|throw|new|package|include)\b/.test(text)) return true
  if (/^(?:\/\/|\/\*|#|<!--|--|\$)/.test(text)) return true
  if (/^(?:curl|docker|npm|yarn|pnpm|git|python|python3|node|npx|pip|brew|bash|sh|make|gcc|cargo|go|rustc)\b/.test(text)) return true
  if (/^(?:SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP|FROM|WHERE)\b/i.test(text)) return true
  if (/[{}();]|=>|::|==|!=|\+\+|--|&&|\|\||<-|->|<\/|\/>/.test(text)) return true
  return false
}

function renderListTree(listRoot, theme) {
  const renderList = (list, level) => {
    const marker = list.tag === 'ol'
      ? 'list-style-type:decimal;list-style-position:outside;'
      : 'list-style-type:disc;list-style-position:outside;'
    const margin = level === 0 ? 'margin:12px 0;' : 'margin:6px 0 0;'
    let html = `<${list.tag} style="${theme.list}${marker}${margin}">`
    for (const item of list.items) {
      if (item.type === 'raw') {
        html += item.text
        continue
      }
      const inner = renderInline(item.text, theme, { allowBlockImage: false })
      let childHtml = ''
      for (const child of item.children) {
        childHtml += renderList(child, level + 1)
      }
      if (item.type === 'task') {
        const mark = item.checked ? '☑ ' : '☐ '
        html += `<li style="${LI_STYLE}list-style:none;">${mark}${inner}${childHtml}</li>`
      } else {
        html += `<li style="${LI_STYLE}">${inner}${childHtml}</li>`
      }
    }
    html += `</${list.tag}>`
    return html
  }
  return renderList(listRoot, 0)
}

function pushListItemIntoStack(state, tag, itemType, checked, text, indent) {
  if (!state.listStack.length) {
    state.listRoot = { tag, items: [] }
    state.listStack = [{ list: state.listRoot, indent }]
  } else {
    while (state.listStack.length > 1 && indent < state.listStack[state.listStack.length - 1].indent) {
      state.listStack.pop()
    }
    const top = state.listStack[state.listStack.length - 1]
    if (indent > top.indent && top.list.items.length && state.listStack.length < MAX_LIST_DEPTH) {
      const parentItem = top.list.items[top.list.items.length - 1]
      const child = { tag, items: [] }
      parentItem.children.push(child)
      state.listStack.push({ list: child, indent })
    } else {
      if (indent < top.indent) top.indent = indent
      if (top.list.tag !== tag && top.list.items.length) {
        if (state.listStack.length === 1) {
          state.flushList()
          state.listRoot = { tag, items: [] }
          state.listStack = [{ list: state.listRoot, indent }]
        } else {
          state.listStack.pop()
          const parentTop = state.listStack[state.listStack.length - 1]
          const parentItem = parentTop.list.items[parentTop.list.items.length - 1]
          const child = { tag, items: [] }
          parentItem.children.push(child)
          state.listStack.push({ list: child, indent })
        }
      }
    }
  }
  state.listStack[state.listStack.length - 1].list.items.push({
    text,
    type: itemType,
    checked,
    children: [],
  })
}

function renderQuoteContent(quotedLines, theme) {
  const blocks = []
  let prose = []
  const listState = {
    listRoot: null,
    listStack: [],
    flushList() {
      if (this.listRoot && this.listRoot.items.length) {
        blocks.push({ kind: 'list', root: this.listRoot })
      }
      this.listRoot = null
      this.listStack = []
    },
  }

  const flushProse = () => {
    if (!prose.length) return
    blocks.push({ kind: 'p', lines: prose })
    prose = []
  }

  for (let i = 0; i < quotedLines.length; i++) {
    const raw = quotedLines[i]
    const trimmed = raw.trim()
    const mathBlk = parseMathBlockAt(quotedLines, i)
    if (mathBlk) {
      flushProse()
      listState.flushList()
      blocks.push({ kind: 'math', latex: mathBlk.latex })
      i = mathBlk.endIdx
      continue
    }
    if (!trimmed) {
      flushProse()
      if (listState.listStack.length) {
        let j = i + 1
        while (j < quotedLines.length && !quotedLines[j].trim()) j++
        const nextC = j < quotedLines.length ? classifyLine(quotedLines[j]) : { type: 'empty' }
        if (!isListType(nextC.type)) listState.flushList()
      }
      continue
    }
    const c = classifyLine(raw)
    if (isListType(c.type)) {
      flushProse()
      const indent = getIndent(raw)
      const tag = c.type === 'ol' ? 'ol' : 'ul'
      pushListItemIntoStack(listState, tag, c.type === 'task' ? 'task' : tag, !!c.checked, c.text, indent)
      continue
    }
    listState.flushList()
    prose.push(raw)
  }
  flushProse()
  listState.flushList()

  return blocks.map((blk, idx) => {
    const isLast = idx === blocks.length - 1
    if (blk.kind === 'math') return renderFormula(blk.latex, true)
    if (blk.kind === 'list') return renderListTree(blk.root, theme)
    return renderProseSegment(blk.lines, theme, 'line-height:inherit;', isLast ? '0' : '0 0 12px 0')
  }).join('')
}

function renderBlockquote(lines, theme) {
  const content = renderQuoteContent(lines, theme)
  if (!content) return ''
  return `<section data-role="blockquote" style="${theme.blockquote}">${content}</section>`
}

function renderCallout(lines, theme) {
  const match = lines[0].trim().match(CALLOUT_RE)
  if (!match) return renderBlockquote(lines, theme)

  const type = match[1].toLowerCase()
  const meta = getCalloutMeta(type)
  const callout = theme.callout || {
    container: theme.blockquote,
    header: 'display:flex;align-items:center;gap:8px;font-weight:700;padding:9px 18px;border-bottom:1px solid #E5E6EB;',
    body: 'padding:13px 18px 15px;',
  }
  const title = (match[3] || meta.label).trim() || meta.label
  const body = renderQuoteContent(lines.slice(1), theme)
  const bodyHtml = body ? `<div style="${callout.body}">${body}</div>` : ''

  return `<section data-gs-callout="${escapeHtml(type)}" data-role="callout" style="${callout.container}"><div style="${callout.header}"><span aria-hidden="true">${escapeHtml(meta.icon)}</span><span>${renderInline(title, theme, { allowBlockImage: false })}</span></div>${bodyHtml}</section>`
}

export function formatLocally(rawText, headerBgColor = '#D94A1E', h1Color = '#D94836', h1Size = '21px', h2Color = '#E25A47', h2Size = '18px', h3Color = '#D94836', h3Size = '16px', h4Color = '#B85A47', h4Size = '15px', themeId = 'classic') {
  if (!rawText || typeof rawText !== 'string') return ''
  const theme = getArticleTheme(themeId)
  const headingOverrides = { h1Color, h1Size, h2Color, h2Size, h3Color, h3Size, h4Color, h4Size }

  const lines = stripFrontmatter(rawText).split('\n')
  const parts = []
  let activeFence = null
  let codeBuffer = []
  let inTable = false
  let tableRows = []
  let tableAligns = []
  let inIndentCode = false
  let indentCodeBuffer = []
  let proseBuffer = []
  const headingCounts = { 1: 0, 2: 0, 3: 0, 4: 0 }

  const listState = {
    listRoot: null,
    listStack: [],
    flushList() {
      if (this.listRoot && this.listRoot.items.length) {
        parts.push(renderListTree(this.listRoot, theme))
      }
      this.listRoot = null
      this.listStack = []
    },
  }

  function flushProse() {
    if (!proseBuffer.length) return
    if (proseBuffer.length === 1 && STANDALONE_IMG_RE.test(proseBuffer[0].trim())) {
      parts.push(renderInline(proseBuffer[0].trim(), theme, { allowBlockImage: true }))
    } else if (proseBuffer.length === 1 && isCaptionText(proseBuffer[0].trim())) {
      parts.push(renderProseSegment(proseBuffer, theme, theme.caption))
    } else {
      parts.push(renderProseSegment(proseBuffer, theme, theme.paragraph))
    }
    proseBuffer = []
  }

  function flushCodeBlock() {
    if (!codeBuffer.length && !activeFence) return
    const code = codeBuffer.join('\n').replace(/\n+$/, '')
    parts.push(`<pre style="${theme.codeBlock}"><code style="background:transparent;color:inherit;white-space:pre;word-break:normal;font-family:inherit;font-size:inherit;padding:0;border:none;display:block;">${formatCodeHtml(code)}</code></pre>`)
    codeBuffer = []
    activeFence = null
  }

  function flushTable() {
    if (!inTable || tableRows.length < 2 || !tableAligns.length) {
      inTable = false
      tableRows = []
      tableAligns = []
      return
    }
    parts.push(renderTable(tableRows, tableAligns, headerBgColor, theme))
    inTable = false
    tableRows = []
    tableAligns = []
  }

  function flushIndentCode() {
    if (!indentCodeBuffer.length) return
    const code = indentCodeBuffer.map(l => l.replace(/^(?:\t|    )/, '')).join('\n').replace(/\n+$/, '')
    parts.push(`<pre style="${theme.codeBlock}"><code style="background:transparent;color:inherit;white-space:pre;word-break:normal;font-family:inherit;font-size:inherit;padding:0;border:none;display:block;">${formatCodeHtml(code)}</code></pre>`)
    indentCodeBuffer = []
    inIndentCode = false
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    if (activeFence) {
      if (isFenceClose(line, activeFence)) {
        flushCodeBlock()
      } else {
        codeBuffer.push(line)
      }
      continue
    }

    const fenceStart = collectFenceMatch(line)
    if (fenceStart) {
      flushProse()
      listState.flushList()
      flushTable()
      flushIndentCode()
      activeFence = fenceStart
      codeBuffer = []
      continue
    }

    // 块级公式 $$...$$
    if (!inIndentCode && !CODE_INDENT_RE.test(line)) {
      const mathBlk = parseMathBlockAt(lines, i)
      if (mathBlk) {
        flushProse()
        listState.flushList()
        flushTable()
        parts.push(renderFormula(mathBlk.latex, true))
        i = mathBlk.endIdx
        continue
      }
    }

    // 表格（仅在前瞻下一行为有效分隔行时才开启表格）
    if (inTable) {
      if (isTableDataLine(line)) {
        tableRows.push(line)
        const nextLine = i + 1 < lines.length ? lines[i + 1] : ''
        if (!isTableDataLine(nextLine)) flushTable()
        continue
      }
      flushTable()
    } else if (!inIndentCode && isTableDataLine(line) && i + 1 < lines.length) {
      const nextAligns = parseTableAlignments(lines[i + 1])
      if (nextAligns) {
        flushProse()
        listState.flushList()
        inTable = true
        tableRows = [line, lines[i + 1]]
        tableAligns = nextAligns
        i++
        const afterSep = i + 1 < lines.length ? lines[i + 1] : ''
        if (!isTableDataLine(afterSep)) flushTable()
        continue
      }
    }

    const quoteMatch = line.match(QUOTE_RE)
    if (quoteMatch) {
      flushProse()
      flushIndentCode()
      listState.flushList()
      const quotedLines = [quoteMatch[1]]
      let quoteEnd = i + 1
      while (quoteEnd < lines.length) {
        const nextQuote = lines[quoteEnd].match(QUOTE_RE)
        if (!nextQuote) break
        quotedLines.push(nextQuote[1])
        quoteEnd++
      }

      const rendered = quotedLines[0].trim().match(CALLOUT_RE)
        ? renderCallout(quotedLines, theme)
        : renderBlockquote(quotedLines, theme)
      if (rendered) parts.push(rendered)
      i = quoteEnd - 1
      continue
    }

    const c = classifyLine(line)

    if (c.type === 'empty') {
      flushProse()
      if (inIndentCode) {
        indentCodeBuffer.push(line)
        continue
      }
      if (listState.listStack.length) {
        let j = i + 1
        while (j < lines.length && !lines[j].trim()) j++
        const nextC = j < lines.length ? classifyLine(lines[j]) : { type: 'empty' }
        if (!isListType(nextC.type)) listState.flushList()
      }
      continue
    }

    if (c.type === 'hr') {
      flushProse()
      flushIndentCode()
      listState.flushList()
      parts.push(`<hr style="${theme.hr}" />`)
      continue
    }

    if (isListType(c.type)) {
      flushProse()
      flushIndentCode()
      const indent = getIndent(line)
      const listTag = c.type === 'ol' ? 'ol' : 'ul'
      pushListItemIntoStack(listState, listTag, c.type === 'task' ? 'task' : listTag, !!c.checked, c.text, indent)
      continue
    }

    if (inIndentCode) {
      if (CODE_INDENT_RE.test(line)) {
        indentCodeBuffer.push(line)
        const nextLine3 = i + 1 < lines.length ? lines[i + 1] : ''
        if (nextLine3.trim() && !CODE_INDENT_RE.test(nextLine3)) {
          flushIndentCode()
        }
        continue
      }
      flushIndentCode()
    }

    const prevLine = i > 0 ? lines[i - 1] : ''
    const canStartIndentCode = CODE_INDENT_RE.test(line) &&
      (!prevLine.trim()) &&
      c.type === 'p' &&
      isProbableCodeLine(c.text)

    if (canStartIndentCode) {
      flushProse()
      listState.flushList()
      inIndentCode = true
      indentCodeBuffer = [line]
      const nextLine3 = i + 1 < lines.length ? lines[i + 1] : ''
      if (nextLine3.trim() && !CODE_INDENT_RE.test(nextLine3)) {
        flushIndentCode()
      }
      continue
    }

    listState.flushList()

    if (c.type === 'h1' || c.type === 'h2' || c.type === 'h3' || c.type === 'h4') {
      flushProse()
      const level = parseInt(c.type[1], 10)
      let headingText = c.text
      const count = ++headingCounts[level]
      if (level === 2 && c.isMarkdownHash && theme.autoStripChineseNum) {
        headingText = headingText.replace(/^[一二三四五六七八九十百]+[、.．]\s*/, '')
      }
      parts.push(renderThemeHeading(themeId, level, renderInline(headingText, theme, { allowBlockImage: false }), count, headingOverrides))
    } else if (c.type === 'img') {
      flushProse()
      parts.push(renderInline(c.text, theme, { allowBlockImage: true }))
    } else if (c.type === 'p') {
      proseBuffer.push(line)
    }
  }

  flushProse()
  listState.flushList()
  if (activeFence) flushCodeBlock()
  flushTable()
  flushIndentCode()
  return wrapArticleContainer(themeId, parts.join('\n'))
}
