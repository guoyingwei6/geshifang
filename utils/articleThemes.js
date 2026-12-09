const SANS_FONT = "-apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',sans-serif"
const CLASSIC_SANS_FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif"
const IBM_FONT = "'IBM Plex Sans',-apple-system,system-ui,'PingFang SC','Microsoft YaHei',sans-serif"
const MONO_FONT = "Menlo,Monaco,Consolas,'Courier New',monospace"

export const BUILT_IN_THEMES = {
  'data-report': {
    label: '数据简报（科研与AI默认）',
    shortLabel: '数据简报',
    description: '深蓝 #0F4C81 + 琥珀数字徽章，适合科研与AI、方案对比与数据密集长文',
    autoStripChineseNum: true,
    layout: 'standard',
    defaults: {
      indent: false,
      headerBg: '#0F4C81',
      headerText: '#FFFFFF',
      h1Color: '#0F4C81',
      h1Size: '22px',
      h2Color: '#111827',
      h2Size: '20px',
      h3Color: '#0F4C81',
      h3Size: '17px',
      h4Color: '#1F2937',
      h4Size: '16px',
      font: SANS_FONT,
      spacing: '20px',
    },
    container: `max-width:677px;margin:0 auto;box-sizing:border-box;background:#FFFFFF;padding:16px;color:#2D3748;font-family:${SANS_FONT};`,
    paragraph: 'font-size:16px;color:#2D3748;line-height:1.78;margin:0 0 20px 0;letter-spacing:0.5px;text-align:justify;',
    caption: 'font-size:13px;color:#64748B;line-height:1.65;margin:8px 0 20px 0;text-align:center;text-indent:0;',
    blockquote: 'border-left:4px solid #0F4C81;background:#F1F5F9;padding:14px 16px;margin:24px 0;border-radius:0 6px 6px 0;font-size:15px;color:#334155;line-height:1.75;',
    callout: {
      container: 'background:#EFF6FF;border:1px solid #BFDBFE;border-left:4px solid #0F4C81;border-radius:6px;padding:0;margin:20px 0;color:#1E293B;font-size:15px;line-height:1.75;overflow:hidden;',
      header: 'display:flex;align-items:center;gap:8px;background:#DBEAFE;color:#0F4C81;font-weight:700;padding:9px 16px;border-bottom:1px solid #BFDBFE;',
      body: 'padding:13px 16px 15px;',
    },
    list: 'padding-left:1.5em;margin:14px 0 20px;font-size:16px;line-height:1.78;color:#2D3748;',
    table: 'width:100%;border-collapse:separate;margin:16px 0 20px;font-size:13.5px;line-height:1.65;border-spacing:0;border-radius:6px;border:1px solid #E2E8F0;table-layout:auto;',
    th: 'background:#0F4C81;padding:10px 12px;border:none;text-align:left;font-weight:700;color:#FFFFFF;letter-spacing:0.5px;',
    td: 'padding:9px 12px;border-bottom:1px solid #EDF2F7;color:#2D3748;word-break:normal;overflow-wrap:break-word;',
    rowEven: '#FFFFFF',
    rowOdd: '#F8FAFC',
    codeBlock: `background:#F8FAFC;color:#1E293B;border:1px solid #E2E8F0;border-top:3px solid #0F4C81;border-radius:6px;padding:16px 18px;margin:20px 0;font-size:13.5px;line-height:1.6;overflow-x:auto;white-space:pre;word-break:normal;-webkit-overflow-scrolling:touch;font-family:${MONO_FONT};`,
    inlineCode: `background:rgba(15,76,129,0.08);padding:3px 6px;border-radius:4px;font-size:90%;color:#0F4C81;font-family:${MONO_FONT};`,
    image: 'max-width:100%;height:auto;border-radius:6px;display:block;margin:16px auto;box-shadow:0 2px 10px rgba(15,76,129,0.1);',
    imageWrap: '',
    strong: 'font-weight:700;color:#0F4C81;',
    em: 'font-style:normal;font-weight:700;color:#B45309;',
    highlight: 'background:#FEF3C7;color:#92400E;padding:1px 4px;border-radius:3px;',
    link: 'color:#0F4C81;text-decoration:none;border-bottom:1px solid rgba(15,76,129,0.3);',
    hr: 'margin:32px 0;height:2px;background:linear-gradient(to right,#0F4C81,#F59E0B);border:none;',
  },

  'moyu-ticket': {
    label: '摸鱼票据（生信分析默认）',
    shortLabel: '摸鱼票据',
    description: '暖米黄纸底 + 翡翠绿 01 标签 + 硬阴影图框，适合生信分析流程与命令清单',
    autoStripChineseNum: true,
    layout: 'standard',
    defaults: {
      indent: false,
      headerBg: '#059669',
      headerText: '#FFFFFF',
      h1Color: '#1A1A1A',
      h1Size: '24px',
      h2Color: '#1A1A1A',
      h2Size: '18px',
      h3Color: '#1A1A1A',
      h3Size: '15px',
      h4Color: '#555555',
      h4Size: '14px',
      font: SANS_FONT,
      spacing: '18px',
    },
    container: `max-width:677px;margin:0 auto;padding:22px 20px;box-sizing:border-box;background:#FFFDF5;color:#555555;border-left:1px dashed #D1D5DB;border-right:1px dashed #D1D5DB;font-family:${SANS_FONT};`,
    paragraph: 'font-size:14px;color:#555555;line-height:1.9;margin:0 0 18px 0;text-align:justify;',
    caption: 'font-size:11px;color:#999999;letter-spacing:1px;line-height:1.7;margin:7px 0 22px 0;text-align:center;text-indent:0;',
    blockquote: 'background:#FBFAF4;border:1px solid #E5E7EB;border-left:3px solid #A8A29E;padding:13px 16px;margin:22px 0;color:#57534E;font-size:14px;font-weight:400;line-height:1.8;',
    callout: {
      container: 'background:#FFFEF8;border:1px dashed #86EFAC;border-left:7px solid #059669;padding:0;margin:22px 0;color:#1A1A1A;font-size:14px;line-height:1.8;box-shadow:5px 5px 0 #D1FAE5;overflow:hidden;',
      header: 'display:flex;align-items:center;gap:8px;background:#F0FDF4;color:#047857;font-weight:800;padding:9px 16px;border-bottom:1px dashed #A7F3D0;letter-spacing:.2px;',
      body: 'padding:13px 16px 15px;',
    },
    list: 'padding-left:1.5em;margin:14px 0 22px;font-size:14px;line-height:1.85;color:#555555;',
    table: 'width:100%;border-collapse:collapse;margin:22px 0;font-size:13px;line-height:1.7;background:#FFFEF8;border:1px solid #E5E7EB;',
    th: 'background:#059669;color:#FFFFFF;font-weight:800;padding:9px 11px;text-align:left;border:1px dashed #A7F3D0;letter-spacing:1px;',
    td: 'padding:9px 11px;border:1px dashed #D1D5DB;color:#555555;',
    rowEven: '#FFFEF8',
    rowOdd: '#F0FDF4',
    codeBlock: `background:#1A1A1A;color:#F9FAFB;border-left:8px solid #059669;padding:15px 17px;margin:22px 0;font-size:13px;line-height:1.7;overflow-x:auto;white-space:pre;word-break:normal;-webkit-overflow-scrolling:touch;font-family:${MONO_FONT};`,
    inlineCode: `background:#F3F4F6;color:#1F2937;padding:2px 6px;border-radius:4px;font-size:0.9em;font-family:${MONO_FONT};`,
    image: 'max-width:100%;height:auto;display:block;margin:0 auto;',
    imageWrap: 'background:#FFFEF8;border:1px solid #EEEEEE;padding:6px;margin:22px 0 8px;box-shadow:5px 5px 0 #A7F3D0;',
    strong: 'font-weight:700;color:#059669;',
    em: 'font-style:italic;color:#374151;',
    highlight: 'background:linear-gradient(120deg,#A7F3D0 0%,rgba(167,243,208,0) 100%);padding:0 4px;font-weight:600;color:#111111;',
    link: 'color:#059669;text-decoration:underline;',
    hr: 'border:none;border-top:2px dashed #1A1A1A;margin:28px 0;',
  },

  'olive-journal': {
    label: '橄榄手记（文献解读默认）',
    shortLabel: '橄榄手记',
    description: '米白内刊细框 + PART 01 橙字角标，适合文献解读与文献整理长阅读',
    autoStripChineseNum: true,
    layout: 'standard',
    defaults: {
      indent: false,
      headerBg: '#1E1F23',
      headerText: '#FFFFFF',
      h1Color: '#23251D',
      h1Size: '24px',
      h2Color: '#23251D',
      h2Size: '18px',
      h3Color: '#23251D',
      h3Size: '16px',
      h4Color: '#65675E',
      h4Size: '14px',
      font: IBM_FONT,
      spacing: '18px',
    },
    container: `max-width:677px;margin:0 auto;padding:22px 18px;box-sizing:border-box;background:#FDFDF8;color:#4D4F46;border:1px solid #BFC1B7;border-radius:6px;font-family:${IBM_FONT};`,
    paragraph: 'font-size:14px;color:#4D4F46;line-height:1.9;margin:0 0 18px 0;text-align:justify;',
    caption: 'font-size:11px;color:#9EA096;line-height:1.7;margin:7px 0 22px 0;text-align:center;text-indent:0;',
    blockquote: 'background:#EEEFE9;border:1px solid #BFC1B7;border-left:4px solid #ED7B2F;border-radius:6px;padding:15px 17px;margin:22px 0;color:#23251D;font-size:14px;line-height:1.85;',
    callout: {
      container: 'background:#F3F5EF;border:1px solid #BFC1B7;border-left:4px solid #5E7D6A;border-radius:6px;padding:0;margin:22px 0;color:#30352D;font-size:14px;line-height:1.85;overflow:hidden;',
      header: 'display:flex;align-items:center;gap:8px;background:#E7ECE2;color:#4F6B5A;font-weight:700;padding:9px 17px;border-bottom:1px solid #BFC1B7;',
      body: 'padding:13px 17px 15px;',
    },
    list: 'padding-left:1.5em;margin:14px 0 22px;font-size:14px;line-height:1.85;color:#4D4F46;',
    table: 'width:100%;border-collapse:collapse;margin:22px 0;font-size:13px;line-height:1.7;background:#FDFDF8;border:1px solid #BFC1B7;',
    th: 'background:#1E1F23;color:#FFFFFF;font-weight:800;padding:10px 12px;text-align:left;border:1px solid #BFC1B7;letter-spacing:.5px;',
    td: 'padding:10px 12px;border:1px solid #BFC1B7;color:#4D4F46;',
    rowEven: '#FDFDF8',
    rowOdd: '#EEEFE9',
    codeBlock: 'background:#1E1F23;color:#FDFDF8;border-radius:6px;padding:16px 18px;margin:22px 0;font-size:13px;line-height:1.7;overflow-x:auto;white-space:pre;word-break:normal;-webkit-overflow-scrolling:touch;font-family:ui-monospace,Menlo,Monaco,Consolas,monospace;',
    inlineCode: 'background:#EEEFE9;color:#23251D;padding:2px 6px;border-radius:4px;font-size:0.9em;border:1px solid #B6B7AF;font-family:ui-monospace,Menlo,Monaco,Consolas,monospace;',
    image: 'max-width:100%;height:auto;display:block;margin:0 auto;border-radius:4px;',
    imageWrap: 'background:#FDFDF8;border:1px solid #BFC1B7;border-radius:6px;padding:6px;margin:22px 0 8px;',
    strong: 'font-weight:700;color:#23251D;',
    em: 'font-style:italic;color:#65675E;',
    highlight: 'background:#EEEFE9;padding:1px 5px;border-radius:4px;font-weight:600;color:#23251D;border:1px solid #BFC1B7;',
    link: 'color:#B17816;text-decoration:underline;text-decoration-color:#ED7B2F;',
    hr: 'border:none;border-top:1px solid #BFC1B7;margin:28px 0;',
  },

  'red-white': {
    label: '红白（观点分享默认）',
    shortLabel: '红白',
    description: '正红黑高对比 + 15px 放大正文字号，适合观点分享与争议纠偏长文',
    autoStripChineseNum: false,
    layout: 'standard',
    defaults: {
      indent: false,
      headerBg: '#DC2626',
      headerText: '#FFFFFF',
      h1Color: '#1C1917',
      h1Size: '24px',
      h2Color: '#1C1917',
      h2Size: '19px',
      h3Color: '#991B1B',
      h3Size: '16px',
      h4Color: '#57534E',
      h4Size: '15px',
      font: SANS_FONT,
      spacing: '18px',
    },
    container: `max-width:677px;margin:0 auto;padding:20px;box-sizing:border-box;background:#FFFFFF;color:#374151;font-family:${SANS_FONT};`,
    paragraph: 'font-size:15px;color:#374151;line-height:1.9;margin:0 0 18px 0;text-align:justify;',
    caption: 'font-size:12px;color:#9CA3AF;line-height:1.7;margin:8px 0 22px 0;text-align:center;text-indent:0;',
    blockquote: 'background:#FAFAFA;border:1px solid #E5E7EB;border-left:3px solid #CBD5E1;border-radius:4px;padding:14px 18px;margin:20px 0;color:#4B5563;font-size:15px;line-height:1.85;',
    callout: {
      container: 'background:#FFF7ED;border:1px solid #FED7AA;border-left:5px solid #F97316;border-radius:10px;padding:0;margin:22px 0;color:#431407;font-size:15px;line-height:1.85;overflow:hidden;',
      header: 'display:flex;align-items:center;gap:8px;background:#FFEDD5;color:#C2410C;font-weight:700;padding:10px 22px;border-bottom:1px solid #FED7AA;',
      body: 'padding:14px 22px 16px;',
    },
    list: 'padding-left:1.5em;margin:14px 0 22px;font-size:15px;line-height:1.85;color:#374151;',
    table: 'width:100%;border-collapse:collapse;margin:22px 0;font-size:14px;line-height:1.7;border:1px solid #FECACA;',
    th: 'background:#DC2626;color:#FFFFFF;font-weight:700;padding:10px 12px;text-align:left;border:1px solid #FCA5A5;',
    td: 'padding:10px 12px;border:1px solid #FECACA;color:#374151;',
    rowEven: '#FFFFFF',
    rowOdd: '#FFF7F7',
    codeBlock: `background:#1C1917;color:#FAFAF9;border-top:4px solid #DC2626;padding:16px 18px;margin:20px 0;font-size:13px;line-height:1.7;overflow-x:auto;white-space:pre;word-break:normal;-webkit-overflow-scrolling:touch;font-family:${MONO_FONT};`,
    inlineCode: `background:#F3F4F6;color:#1F2937;padding:2px 6px;border-radius:4px;font-size:0.9em;font-family:${MONO_FONT};`,
    image: 'max-width:100%;height:auto;display:block;margin:0 auto;border-radius:8px;',
    imageWrap: 'padding:6px;border:1px solid #FECACA;background:#FFFFFF;border-radius:10px;margin:22px 0 8px;',
    strong: 'font-weight:700;color:#DC2626;',
    em: 'font-style:italic;color:#57534E;',
    highlight: 'background:#FEE2E2;color:#991B1B;padding:2px 6px;border-radius:3px;font-weight:700;',
    link: 'color:#DC2626;text-decoration:underline;',
    hr: 'border:none;border-top:1px solid #FECACA;border-bottom:1px solid #FEE2E2;height:4px;margin:28px 0;',
  },

  'warm-card': {
    label: '暖光卡片（科研之外默认）',
    shortLabel: '暖光卡片',
    description: '浅暖底 + 微网格圆角白卡分段 + 暖橙阴影，适合科研之外与个人经验分享',
    autoStripChineseNum: false,
    layout: 'card',
    defaults: {
      indent: false,
      headerBg: '#FAE8DF',
      headerText: '#4a413d',
      h1Color: '#d97758',
      h1Size: '24px',
      h2Color: '#d97758',
      h2Size: '20px',
      h3Color: '#d97758',
      h3Size: '18px',
      h4Color: '#c06b4d',
      h4Size: '17px',
      font: SANS_FONT,
      spacing: '20px',
    },
    container: `max-width:677px;margin:0 auto;box-sizing:border-box;padding:24px 10px;background-color:#faf9f5;font-family:${SANS_FONT};`,
    cardStyle: 'width:100%;padding:24px 20px;box-sizing:border-box;background-color:#ffffff;background-image:linear-gradient(rgba(0,0,0,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,0.02) 1px,transparent 1px);background-size:20px 20px;border:1px solid rgba(0,0,0,0.05);box-shadow:0 8px 24px rgba(0,0,0,0.04),0 0 14px rgba(217,119,88,0.28);border-radius:18px;color:#4a413d;',
    paragraph: 'font-size:16px;color:#4a413d;line-height:1.75;margin:0 0 20px 0;letter-spacing:0.5px;text-align:justify;',
    caption: 'font-size:13px;color:#8c7b73;line-height:1.65;margin:8px 0 18px 0;text-align:center;text-indent:0;',
    blockquote: 'border-left:5px solid #d97758;background:#fef4e7;padding:15px 20px;margin:20px 0;border-radius:0 12px 12px 0;font-size:15px;color:#4a413d;line-height:1.75;box-shadow:inset 0 0 15px rgba(217,119,88,0.1);',
    callout: {
      container: 'background:linear-gradient(135deg,#fef4e7,#fff8f0);border:2px solid #d97758;padding:0;margin:18px 0;border-radius:12px;color:#4a413d;font-size:14.5px;line-height:1.75;overflow:hidden;',
      header: 'display:flex;align-items:center;gap:8px;background:rgba(217,119,88,0.1);color:#c06b4d;font-weight:700;padding:10px 16px;border-bottom:1px solid rgba(217,119,88,0.25);',
      body: 'padding:13px 16px 15px;',
    },
    list: 'padding-left:1.5em;margin:15px 0;font-size:16px;line-height:1.75;color:#4a413d;',
    table: 'width:100%;border-collapse:separate;margin:16px 0;font-size:13.5px;line-height:1.65;border-spacing:0;border-radius:12px;box-shadow:0 2px 8px rgba(217,119,88,0.08);table-layout:auto;',
    th: 'background:rgba(217,119,88,0.08);padding:10px 12px;border:1px solid rgba(74,65,61,0.1);text-align:left;font-weight:bold;color:#4a413d;',
    td: 'padding:10px 12px;border:1px solid rgba(74,65,61,0.1);color:#4a413d;word-break:normal;overflow-wrap:break-word;',
    rowEven: '#ffffff',
    rowOdd: '#fefaf4',
    codeBlock: `background:#faf9f5;color:#4a413d;border-radius:12px;border-top:3px solid #d97758;box-shadow:0 4px 12px rgba(217,119,88,0.1);padding:18px;margin:20px 0;font-size:13.5px;line-height:1.55;overflow-x:auto;white-space:pre;word-break:normal;-webkit-overflow-scrolling:touch;font-family:${MONO_FONT};`,
    inlineCode: `background:rgba(217,119,88,0.1);padding:3px 6px;border-radius:4px;font-size:90%;color:#c06b4d;font-family:${MONO_FONT};`,
    image: 'max-width:100%;height:auto;border-radius:12px;display:block;margin:14px auto;box-shadow:0 4px 12px rgba(217,119,88,0.15);',
    imageWrap: '',
    strong: 'font-weight:bold;color:#c06b4d;',
    em: 'font-style:italic;color:#666666;',
    highlight: 'background:#fef4e7;color:#c06b4d;padding:1px 4px;border-radius:3px;',
    link: 'color:#d97758;text-decoration:none;border-bottom:1px solid rgba(217,119,88,0.35);',
    hr: 'margin:28px 0;height:1px;background:rgba(74,65,61,0.12);border:none;',
  },

  sspai: {
    label: '少数派（备选）',
    shortLabel: '少数派',
    description: '正红左竖线 + 衬线微质感高亮，适合科研与AI工具评测及理性观点长文',
    autoStripChineseNum: false,
    layout: 'standard',
    defaults: {
      indent: false,
      headerBg: '#FDEFEF',
      headerText: '#333333',
      h1Color: '#2d2d2d',
      h1Size: '24px',
      h2Color: '#2d2d2d',
      h2Size: '21px',
      h3Color: '#444444',
      h3Size: '18.5px',
      h4Color: '#444444',
      h4Size: '16.5px',
      font: SANS_FONT,
      spacing: '20px',
    },
    container: `max-width:677px;margin:0 auto;box-sizing:border-box;background:#FFFFFF;padding:16px;color:#333333;font-family:${SANS_FONT};`,
    paragraph: 'font-size:16px;color:#333333;line-height:1.8;margin:0 0 20px 0;letter-spacing:0.5px;text-align:justify;',
    caption: 'font-size:13px;color:#888888;line-height:1.65;margin:8px 0 20px 0;text-align:center;text-indent:0;',
    blockquote: 'border-left:4px solid #D71A1B;border-right:1px solid #f0e0e0;background:rgba(215,26,27,0.06);padding:16px 20px;margin:24px 0;border-radius:10px;font-size:15.5px;color:#5b5555;line-height:1.8;',
    callout: {
      container: 'background:rgba(215,26,27,0.05);border-left:4px solid #D71A1B;border-radius:0 10px 10px 0;margin:20px 0;color:#333333;font-size:15px;line-height:1.8;overflow:hidden;',
      header: 'display:flex;align-items:center;gap:8px;background:rgba(215,26,27,0.1);color:#D71A1B;font-weight:700;padding:9px 16px;',
      body: 'padding:12px 16px 14px;',
    },
    list: 'padding-left:1.5em;margin:16px 0;font-size:16px;line-height:1.8;color:#333333;',
    table: 'width:100%;border-collapse:separate;margin:24px 0;font-size:14px;line-height:1.7;border-spacing:0;border-radius:8px;border:1px solid #f0e0e0;table-layout:auto;',
    th: 'background:rgba(215,26,27,0.05);padding:11px 14px;border:1px solid #f0e0e0;text-align:left;font-weight:600;color:#333333;',
    td: 'padding:11px 14px;border:1px solid #f0e0e0;color:#333333;word-break:normal;overflow-wrap:break-word;',
    rowEven: '#FFFFFF',
    rowOdd: '#FFFBFB',
    codeBlock: "background:#fafafa;color:#333333;border:1px solid #f0f0f0;border-radius:8px;padding:18px;margin:22px 0;font-size:13px;line-height:1.55;overflow-x:auto;white-space:pre;word-break:normal;-webkit-overflow-scrolling:touch;font-family:'SF Mono',Consolas,monospace;",
    inlineCode: "background:rgba(215,26,27,0.06);padding:3px 6px;border-radius:4px;font-size:13px;color:#D71A1B;font-family:'SF Mono',Consolas,monospace;",
    image: 'max-width:100%;height:auto;border-radius:8px;display:block;margin:16px auto;box-shadow:0 4px 12px rgba(0,0,0,0.08);',
    imageWrap: '',
    strong: 'font-weight:700;color:#c51718;background:linear-gradient(180deg,rgba(215,26,27,0) 0%,rgba(215,26,27,0) 60%,rgba(215,26,27,0.14) 60%,rgba(215,26,27,0.14) 100%);padding:0 2px;',
    em: 'font-style:italic;color:#666666;',
    highlight: 'background:rgba(215,26,27,0.12);color:#c51718;padding:1px 4px;border-radius:3px;',
    link: 'color:#D71A1B;text-decoration:none;border-bottom:1px solid rgba(215,26,27,0.3);',
    hr: 'margin:36px auto;height:1px;background:linear-gradient(90deg,rgba(238,238,238,0) 0%,rgba(215,26,27,0.22) 18%,rgba(215,26,27,0.78) 50%,rgba(215,26,27,0.22) 82%,rgba(238,238,238,0) 100%);border:none;width:62%;',
  },

  orangeheart: {
    label: '橙心（备选）',
    shortLabel: '橙心',
    description: '经典珊瑚橙色块标题 + 浅橙表格引文，适合超长经验文章通栏阅读',
    autoStripChineseNum: false,
    layout: 'standard',
    defaults: {
      indent: false,
      headerBg: '#FFF9F9',
      headerText: 'rgb(239,112,96)',
      h1Color: '#EF7060',
      h1Size: '22px',
      h2Color: '#EF7060',
      h2Size: '19px',
      h3Color: '#EF7060',
      h3Size: '17.5px',
      h4Color: '#3f3f3f',
      h4Size: '16px',
      font: SANS_FONT,
      spacing: '18px',
    },
    container: `max-width:677px;margin:0 auto;box-sizing:border-box;background:#FFFFFF;padding:18px 16px;color:#3f3f3f;font-size:16px;line-height:1.75;font-family:${SANS_FONT};`,
    paragraph: 'font-size:15.5px;color:#3f3f3f;line-height:1.8;margin:0 0 18px 0;',
    caption: 'font-size:13px;color:#888888;line-height:1.65;margin:6px 0 18px 0;text-align:center;text-indent:0;',
    blockquote: 'margin:20px 0;display:block;font-size:14.5px;border-left:3px solid rgb(239,112,96);color:#6a737d;padding:12px 14px 12px 18px;background:#fff9f9;line-height:1.75;',
    callout: {
      container: 'margin:20px 0;border:1px solid rgba(239,112,96,0.35);border-left:4px solid rgb(239,112,96);background:#fff9f9;border-radius:4px;overflow:hidden;font-size:14.5px;line-height:1.75;color:#3f3f3f;',
      header: 'display:flex;align-items:center;gap:8px;background:rgba(239,112,96,0.12);color:rgb(220,90,74);font-weight:700;padding:8px 14px;',
      body: 'padding:12px 14px 14px;',
    },
    list: 'padding-left:1.5em;margin:14px 0 18px;font-size:15px;line-height:1.8;color:#3f3f3f;',
    table: 'border-collapse:collapse;margin:20px auto;width:100%;table-layout:auto;text-align:left;',
    th: 'font-size:13.5px;padding:9px 12px;line-height:1.5;border:1px solid rgb(239,112,96);font-weight:bold;background-color:#fff9f9;color:rgb(239,112,96);',
    td: 'font-size:13px;padding:9px 12px;line-height:1.5;border:1px solid rgb(239,112,96);color:#3f3f3f;vertical-align:top;word-break:normal;overflow-wrap:break-word;',
    rowEven: '#ffffff',
    rowOdd: '#fffcfc',
    codeBlock: `background:#282c34;color:#abb2bf;border-radius:6px;padding:14px 16px;margin:18px 0;font-size:13px;line-height:1.65;overflow-x:auto;white-space:pre;word-break:normal;-webkit-overflow-scrolling:touch;font-family:${MONO_FONT};`,
    inlineCode: `font-size:90%;padding:2px 5px;border-radius:4px;margin:0 2px;color:rgb(239,112,96);background-color:rgba(27,31,35,0.05);font-family:${MONO_FONT};`,
    image: 'max-width:100%;height:auto;margin:14px auto;display:block;border-radius:4px;',
    imageWrap: '',
    strong: 'font-weight:bold;color:rgb(239,112,96);',
    em: 'font-style:italic;color:#6a737d;',
    highlight: 'background:#ffe8e4;color:#c94a38;padding:1px 4px;border-radius:3px;',
    link: 'text-decoration:none;font-weight:bold;color:rgb(239,112,96);border-bottom:1px solid rgb(239,112,96);',
    hr: 'border:none;border-top:1px dashed rgb(239,112,96);margin:26px 0;',
  },

  classic: {
    label: '格式坊经典（原默认）',
    shortLabel: '格式坊经典',
    description: '原有红橙色排版，完整保留此前默认效果',
    autoStripChineseNum: false,
    layout: 'standard',
    defaults: {
      indent: true, headerBg: '#D94A1E', headerText: '#FFFFFF', h1Color: '#D94836', h1Size: '21px',
      h2Color: '#E25A47', h2Size: '18px', h3Color: '#D94836', h3Size: '16px',
      h4Color: '#B85A47', h4Size: '15px', font: CLASSIC_SANS_FONT,
      spacing: '1em'
    },
    container: `max-width:677px;margin:0 auto;box-sizing:border-box;background:#FFFFFF;color:#2D2D2D;font-family:${CLASSIC_SANS_FONT};`,
    paragraph: 'font-size:15px;color:#2D2D2D;line-height:1.9;margin:0 0 1em 0;',
    caption: 'font-size:13px;color:#B8B8B8;line-height:1.7;margin:6px 0 1.4em 0;text-indent:0;',
    blockquote: 'background:#F8FAFC;border:1px solid #E5E7EB;border-left:3px solid #CBD5E1;padding:14px 18px;margin:18px 0;border-radius:4px;color:#4B5563;font-size:15px;line-height:1.9;',
    callout: {
      container: 'background:#EEF6FF;border:1px solid #C7DFF2;border-left:4px solid #4A90C2;border-radius:6px;padding:0;margin:18px 0;color:#2D3D4C;font-size:15px;line-height:1.9;overflow:hidden;',
      header: 'display:flex;align-items:center;gap:8px;background:#E2F0FB;color:#2F6F9F;font-weight:700;padding:9px 18px;border-bottom:1px solid #C7DFF2;',
      body: 'padding:13px 18px 15px;'
    },
    list: 'padding-left:1.5em;margin:12px 0;font-size:15px;line-height:1.8;color:#2D2D2D;',
    table: 'width:100%;border-collapse:separate;border-spacing:0;border:1px solid #E5E6EB;border-radius:4px;margin:18px 0;font-size:14px;line-height:1.7;',
    th: 'font-weight:600;padding:10px 14px;text-align:left;border-right:1px solid rgba(255,255,255,0.15);',
    td: 'padding:10px 14px;border:1px solid #E5E6EB;',
    rowEven: '#FFFFFF', rowOdd: '#F7F8FA',
    codeBlock: "background:#1E1E2E;color:#FFFFFF;border-radius:6px;padding:14px 16px;margin:16px 0;font-size:13px;line-height:1.7;overflow-x:auto;white-space:pre;word-break:normal;-webkit-overflow-scrolling:touch;font-family:'JetBrains Mono','Fira Code','Consolas',monospace;",
    inlineCode: "background:#F7F0EE;color:#D43D2A;padding:1px 5px;border-radius:3px;font-size:0.9em;font-family:'JetBrains Mono','Fira Code','Consolas',monospace;",
    image: 'max-width:100%;height:auto;display:block;margin:18px auto 8px auto;border-radius:4px;',
    imageWrap: '', strong: 'font-weight:700;color:#D94A1E;', em: 'font-style:italic;', highlight: 'background:#FFF1EE;color:#D43D2A;padding:0 3px;border-radius:2px;',
    link: 'color:#D94A1E;text-decoration:underline;', hr: 'border:none;border-top:1px solid #E5E6EB;margin:20px 0;'
  },

  'moyu-green': {
    label: '摸鱼绿',
    shortLabel: '摸鱼绿',
    description: '高信息密度、清爽工具感，适合教程与清单',
    autoStripChineseNum: false,
    layout: 'standard',
    defaults: { indent: false, headerBg: '#059669', headerText: '#FFFFFF', h1Color: '#111827', h1Size: '24px', h2Color: '#111827', h2Size: '18px', h3Color: '#111827', h3Size: '16px', h4Color: '#374151', h4Size: '14px', font: SANS_FONT, spacing: '1em' },
    container: `max-width:677px;margin:0 auto;padding:18px 20px;box-sizing:border-box;background:#FFFFFF;color:#374151;font-family:${SANS_FONT};`,
    paragraph: 'font-size:14px;color:#374151;line-height:1.9;margin:0 0 16px 0;text-align:justify;', caption: 'font-size:12px;color:#9CA3AF;line-height:1.7;margin:7px 0 20px;text-align:center;text-indent:0;',
    blockquote: 'background:#F8FAFC;border:1px solid #E2E8F0;border-left:3px solid #94A3B8;padding:14px 18px;margin:20px 0;color:#4B5563;font-size:14px;line-height:1.85;',
    callout: {
      container: 'background:#EFF6FF;border:1px solid #BFDBFE;border-left:5px solid #2563EB;border-radius:8px;padding:0;margin:20px 0;color:#1F2937;font-size:14px;line-height:1.85;overflow:hidden;',
      header: 'display:flex;align-items:center;gap:8px;background:#DBEAFE;color:#1D4ED8;font-weight:700;padding:9px 18px;border-bottom:1px solid #BFDBFE;',
      body: 'padding:13px 18px 15px;'
    },
    list: 'padding-left:1.45em;margin:14px 0 20px;font-size:14px;line-height:1.85;color:#374151;', table: 'width:100%;border-collapse:collapse;margin:20px 0;font-size:13px;line-height:1.7;border:1px solid #D1FAE5;',
    th: 'font-weight:700;padding:10px 12px;text-align:left;border:1px solid #A7F3D0;', td: 'padding:10px 12px;border:1px solid #D1FAE5;', rowEven: '#FFFFFF', rowOdd: '#F0FDF4',
    codeBlock: "background:#111827;color:#E5E7EB;border-left:4px solid #10B981;padding:15px 17px;margin:18px 0;font-size:13px;line-height:1.7;overflow-x:auto;white-space:pre;word-break:normal;-webkit-overflow-scrolling:touch;font-family:'JetBrains Mono','Consolas',monospace;",
    inlineCode: "background:#F3F4F6;color:#1F2937;padding:2px 6px;border-radius:4px;font-size:0.9em;font-family:'JetBrains Mono','Consolas',monospace;",
    image: 'max-width:100%;height:auto;display:block;margin:0 auto;border-radius:0;', imageWrap: 'padding:6px;background:#F0FDF4;border:1px solid #D1FAE5;margin:20px 0 8px;',
    strong: 'font-weight:700;color:#059669;', em: 'font-style:italic;', highlight: 'background:linear-gradient(120deg,#A7F3D0 0%,rgba(167,243,208,0) 100%);padding:0 4px;font-weight:600;color:#111827;', link: 'color:#059669;text-decoration:underline;', hr: 'border:none;border-top:2px solid #A7F3D0;margin:26px 0;'
  }
}

export function getArticleTheme(id = 'classic') {
  return BUILT_IN_THEMES[id] || BUILT_IN_THEMES.classic
}

export function renderThemeHeading(themeId, level, content, index, overrides = {}) {
  const theme = getArticleTheme(themeId)
  const size = overrides[`h${level}Size`] || theme.defaults[`h${level}Size`]
  const color = overrides[`h${level}Color`] || theme.defaults[`h${level}Color`]
  const tag = `h${level}`

  if (themeId === 'data-report') {
    if (level === 2) {
      return `<h2 style="display:flex;align-items:center;border-bottom:3px solid #0F4C81;padding:0 0 8px 0;margin:36px 0 14px;line-height:1.3;"><span style="display:inline-block;flex-shrink:0;background:#F59E0B;color:#FFFFFF;font-size:14px;font-weight:800;padding:2px 8px;border-radius:4px;margin-right:10px;letter-spacing:1px;line-height:1.5;">${String(index).padStart(2, '0')}</span><span style="display:inline-block;font-size:${size};font-weight:bold;color:${color};letter-spacing:0.5px;">${content}</span></h2>`
    }
    if (level === 3) return `<h3 style="font-size:${size};font-weight:bold;color:${color};border-left:4px solid #F59E0B;padding:0 0 0 10px;margin:28px 0 10px;line-height:1.3;">${content}</h3>`
    if (level === 4) return `<h4 style="font-size:${size};font-weight:bold;color:${color};padding:0;margin:24px 0 8px;line-height:1.3;">${content}</h4>`
    return `<h1 style="font-size:${size};font-weight:800;color:${color};margin:24px 0 16px;line-height:1.35;">${content}</h1>`
  }

  if (themeId === 'warm-card') {
    if (level === 2) return `<h2 style="font-size:${size};font-weight:bold;color:${color};border-bottom:1px dashed rgba(74,65,61,0.3);padding:0 0 10px 0;margin:4px 0 16px;line-height:1.3;">${content}</h2>`
    if (level === 3) return `<h3 style="font-size:${size};font-weight:bold;color:${color};border-bottom:2px solid #d97758;padding:0 0 6px 0;margin:26px 0 12px;line-height:1.3;display:inline-block;">${content}</h3>`
    if (level === 4) return `<h4 style="font-size:${size};font-weight:bold;color:${color};margin:22px 0 8px;line-height:1.35;">${content}</h4>`
    return `<h1 style="font-size:${size};font-weight:bold;color:${color};margin:22px 0 14px;line-height:1.35;">${content}</h1>`
  }

  if (themeId === 'sspai') {
    if (level === 2) return `<h2 style="font-size:${size};font-weight:700;color:${color};line-height:1.45;padding:8px 0 8px 14px;border-left:4px solid #D71A1B;letter-spacing:0.01em;margin:34px 0 18px;">${content}</h2>`
    if (level === 3) return `<h3 style="font-size:${size};font-weight:700;color:${color};line-height:1.45;padding-bottom:6px;margin:26px 0 12px;">${content}</h3>`
    if (level === 4) return `<h4 style="font-size:${size};font-weight:700;color:${color};margin:20px 0 8px;line-height:1.5;">${content}</h4>`
    return `<h1 style="font-size:${size};font-weight:700;color:${color};margin:24px 0 16px;line-height:1.4;">${content}</h1>`
  }

  if (themeId === 'orangeheart') {
    if (level === 2) {
      return `<h2 style="font-size:${size};font-weight:bold;border-bottom:2px solid rgb(239,112,96);margin:28px 0 16px;padding:0;line-height:1.4;"><span style="display:inline-block;font-weight:bold;background:rgb(239,112,96);color:#FFFFFF;padding:4px 12px 2px;border-top-right-radius:4px;border-top-left-radius:4px;">${content}</span></h2>`
    }
    if (level === 3) return `<h3 style="font-size:${size};font-weight:bold;color:${color};margin:22px 0 10px;line-height:1.45;">${content}</h3>`
    if (level === 4) return `<h4 style="font-size:${size};font-weight:bold;color:${color};margin:18px 0 8px;line-height:1.5;">${content}</h4>`
    return `<h1 style="font-size:${size};font-weight:bold;color:${color};margin:24px 0 14px;line-height:1.45;">${content}</h1>`
  }

  if (themeId === 'moyu-green') {
    if (level === 1 && index === 1) return `<h1 style="font-size:${size};font-weight:800;color:#FFFFFF;background:#111827;border-bottom:5px solid #10B981;padding:20px 22px;margin:8px 0 24px;line-height:1.45;letter-spacing:.5px;">${content}</h1>`
    if (level === 1) return `<h1 style="font-size:${size};font-weight:800;color:${color};border-left:5px solid #059669;background:#F0FDF4;padding:9px 14px;margin:28px 0 15px;line-height:1.55;">${content}</h1>`
    if (level === 2) return `<h2 style="font-size:${size};font-weight:800;color:${color};border-left:5px solid #059669;background:#F0FDF4;padding:9px 14px;margin:28px 0 15px;line-height:1.55;">${content}</h2>`
  }
  if (themeId === 'red-white') {
    if (level === 1 && index === 1) return `<h1 style="font-size:${size};font-weight:800;color:#FFFFFF;background:#DC2626;border-radius:10px;padding:22px 24px;margin:8px 0 26px;line-height:1.45;box-shadow:0 6px 0 #FECACA;">${content}</h1>`
    if (level === 1) return `<h1 style="font-size:${size};font-weight:800;color:${color};display:flex;align-items:center;gap:12px;border-bottom:3px solid #DC2626;padding:0 0 12px;margin:32px 0 16px;line-height:1.5;"><span style="display:inline-block;flex-shrink:0;background:#DC2626;color:#FFFFFF;border-radius:5px;padding:5px 11px;font-size:14px;letter-spacing:1px;">${String(index - 1).padStart(2, '0')}</span><span>${content}</span></h1>`
    if (level === 2) return `<h2 style="font-size:${size};font-weight:800;color:${color};border-bottom:3px solid #DC2626;padding:0 0 12px;margin:30px 0 16px;line-height:1.5;">${content}</h2>`
  }
  if (themeId === 'moyu-ticket') {
    if (level === 1 && index === 1) return `<h1 style="font-size:${size};font-weight:900;color:${color};background:#FFFEF8;border:2px solid #1A1A1A;padding:22px 20px;margin:8px 0 28px;line-height:1.4;letter-spacing:1px;box-shadow:7px 7px 0 #A7F3D0;">${content}</h1>`
    if (level === 1) return `<h1 style="font-size:${size};font-weight:800;color:${color};border-bottom:2px solid #1A1A1A;padding:0 0 10px;margin:32px 0 16px;line-height:1.5;"><span style="display:inline-block;background:#059669;color:#FFFFFF;font-size:12px;padding:4px 10px;margin-right:10px;letter-spacing:1px;">${String(index - 1).padStart(2, '0')}</span>${content}</h1>`
    if (level === 2) return `<h2 style="font-size:${size};font-weight:800;color:${color};border-bottom:2px solid #1A1A1A;padding:0 0 10px;margin:32px 0 16px;line-height:1.5;"><span style="display:inline-block;background:#059669;color:#FFFFFF;font-size:12px;padding:4px 10px;margin-right:10px;letter-spacing:1px;">${String(index).padStart(2, '0')}</span>${content}</h2>`
  }
  if (themeId === 'olive-journal') {
    if (level === 1 && index === 1) return `<h1 style="font-size:${size};font-weight:800;color:${color};background:#FDFDF8;border:1px solid #BFC1B7;border-radius:6px;padding:24px 22px 18px;margin:4px 0 28px;line-height:1.35;box-shadow:inset 0 -5px 0 #EEEFE9;">${content}</h1>`
    if (level === 1) return `<h1 style="font-size:${size};font-weight:800;color:${color};border-bottom:1px solid #BFC1B7;padding:0 0 10px;margin:30px 0 16px;line-height:1.5;"><span style="font-size:10px;color:#ED7B2F;letter-spacing:2px;margin-right:10px;">PART ${String(index - 1).padStart(2, '0')}</span>${content}</h1>`
    if (level === 2) return `<h2 style="font-size:${size};font-weight:800;color:${color};border-bottom:1px solid #BFC1B7;padding:0 0 10px;margin:30px 0 16px;line-height:1.5;"><span style="font-size:10px;color:#ED7B2F;letter-spacing:2px;margin-right:10px;">PART ${String(index).padStart(2, '0')}</span>${content}</h2>`
  }
  const weights = { 1: 700, 2: 700, 3: 700, 4: 600 }
  const margins = { 1: '30px 0 18px', 2: '24px 0 12px', 3: '20px 0 10px', 4: '16px 0 8px' }
  const align = level === 1 ? 'text-align:center;' : ''
  const accent = themeId === 'olive-journal' && level === 3 ? 'box-shadow:inset 0 -0.5em 0 rgba(237,123,47,.18);width:fit-content;' : ''
  return `<${tag} style="font-size:${size};font-weight:${weights[level]};color:${color};margin:${margins[level]};line-height:1.7;${align}${accent}">${content}</${tag}>`
}

export function wrapArticleContainer(themeId, innerHtml) {
  const theme = getArticleTheme(themeId)
  if (theme.layout !== 'card') {
    return `<section data-gs-article-theme="${themeId}" style="${theme.container}">${innerHtml}</section>`
  }
  let parts = innerHtml.split(/(?=<h2\b)/).map(s => s.trim()).filter(Boolean)
  if (parts.length > 1 && /^(?:<hr\b[^>]*\/?>\s*)+$/i.test(parts[0])) {
    parts = parts.slice(1)
  }
  if (!parts.length) {
    return `<section data-gs-article-theme="${themeId}" style="${theme.container}"></section>`
  }
  const cards = parts.map((part, idx) => {
    const gapStyle = idx < parts.length - 1 ? 'margin-bottom:24px;' : 'margin-bottom:0;'
    return `<section style="${theme.cardStyle}${gapStyle}">${part}</section>`
  })
  return `<section data-gs-article-theme="${themeId}" style="${theme.container}">${cards.join('\n')}</section>`
}
