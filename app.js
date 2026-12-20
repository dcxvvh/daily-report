/**
 * 每日简报与收藏看板 · 纯原生前端交互逻辑
 *
 * 配置提示：
 * 如需为 GitHub Pages 预设默认后端地址，直接修改下方 DEFAULT_API_URL 常量即可。
 * 用户也可在网页右上角「设置」弹窗中随时修改并缓存至 localStorage。
 */

const DEFAULT_API_URL = '';

const STORAGE_KEYS = {
  API_URL: 'daily_briefing_api_url',
  TOKEN: 'daily_briefing_token',
  THEME: 'daily_briefing_theme',
  MOCK_MODE: 'daily_briefing_mock_mode',
  PREFERENCE: 'daily_briefing_preference'
};

const CONTENT_TABS = ['AI 大事件', '前沿 GIS', '嵌入式与工科 DIY'];
const STARRED_TAB = '收藏总目录';

/* ==========================================================================
   Mock 演示数据（未配置真实后端时一键体验完整早报与交互）
   ========================================================================== */

const MOCK_ITEMS = [
  // 2026-12-19 AI 大事件
  {
    row: 2,
    sheet: 'AI 大事件',
    date: '2026-12-19',
    tier: '头条',
    category: '推理架构',
    title: '稀疏注意力与动态路由联合优化：长上下文推理延迟下降 42%',
    summary: '【arXiv 预印本】【GitHub 6.8k Stars】新方法在 128K 上下文窗口下通过可学习块级路由器跳过低权重 KV 缓存读取，在几乎不损失长文本检索准确率的前提下显著降低显存带宽压力，单张消费级显卡即可流畅运行本地长文档分析。',
    url: 'https://arxiv.org/',
    liked: true,
    starred: true,
    note: '后续可对照本地长上下文基准测试 KV 跳过阈值。'
  },
  {
    row: 3,
    sheet: 'AI 大事件',
    date: '2026-12-19',
    tier: '拓展',
    category: '代码智能体',
    title: '多阶段测试驱动的代码修复代理在真实仓库基准上突破 64%',
    summary: '【ICLR 2026 投稿】【GitHub 4.2k Stars】研究团队引入增量补丁回滚与调用图定位，减少大仓库重构时的幻觉改动，并开源了轻量化本地沙盒评测脚本。',
    url: 'https://github.com/',
    liked: false,
    starred: false,
    note: ''
  },
  {
    row: 4,
    sheet: 'AI 大事件',
    date: '2026-12-19',
    tier: '拓展',
    category: '端侧模型',
    title: 'INT4 量化视觉语言模型实现浏览器 WebGPU 离线实时解析',
    summary: '【GitHub 11.3k Stars】无需后端服务器即可在桌面端浏览器完成截图理解与结构化表格提取，冷启动耗时控制在 4 秒以内。',
    url: 'https://github.com/',
    liked: false,
    starred: false,
    note: ''
  },
  {
    row: 5,
    sheet: 'AI 大事件',
    date: '2026-12-19',
    tier: '拓展',
    category: '反共识',
    title: '反思基准测试过拟合：小规模精选人工评测为何重新受到重视',
    summary: '【社区热议 · Hacker News 812 赞】多位研究者指出公开榜单数据污染严重，与其盲目追逐总分，不如构建贴近个人工作流的私有回归测试集。',
    url: 'https://news.ycombinator.com/',
    liked: false,
    starred: false,
    note: ''
  },
  {
    row: 6,
    sheet: 'AI 大事件',
    date: '2026-12-19',
    tier: '拓展',
    category: '工作流',
    title: '将 LLM 工具调用收敛为确定性状态机的工程实践总结',
    summary: '【工程博客】通过把自由文本规划拆分为带校验的状态转移节点，显著降低多步任务中的重复调用与静默失败率。',
    url: 'https://example.com/workflow',
    liked: false,
    starred: false,
    note: ''
  },

  // 2026-12-19 前沿 GIS
  {
    row: 2,
    sheet: '前沿 GIS',
    date: '2026-12-19',
    tier: '头条',
    category: '高光谱遥感',
    title: '物理约束光谱解混网络提升裸土有机质与黏粒反演泛化能力',
    summary: '【Remote Sensing of Environment · SCI 一区】结合辐射传输先验与少量地面采样点微调，跨区域迁移误差相比纯数据驱动模型下降 18.6%，在干旱与半湿润过渡带表现尤其稳健。',
    url: 'https://www.sciencedirect.com/',
    liked: true,
    starred: true,
    note: '迁移到西部矿区与农田高光谱数据时可重点验证先验权重。'
  },
  {
    row: 3,
    sheet: '前沿 GIS',
    date: '2026-12-19',
    tier: '拓展',
    category: '云原生 GIS',
    title: 'GeoParquet 1.1 与 DuckDB 空间索引联合查询提速 5 倍',
    summary: '【GitHub 23.5k Stars】单机即可对千万级矢量地块进行毫秒级范围裁剪与属性聚合，大幅简化科研数据预处理管线。',
    url: 'https://duckdb.org/',
    liked: false,
    starred: false,
    note: ''
  },
  {
    row: 4,
    sheet: '前沿 GIS',
    date: '2026-12-19',
    tier: '拓展',
    category: '时序监测',
    title: '多源 SAR 与光学融合重建云雨区全年连续植被指数曲线',
    summary: '【ISPRS Journal · SCI 一区】提出自适应时间权重插值策略，有效缓解南方梅雨季影像缺失造成的物候峰谷偏移。',
    url: 'https://www.sciencedirect.com/',
    liked: false,
    starred: false,
    note: ''
  },
  {
    row: 5,
    sheet: '前沿 GIS',
    date: '2026-12-19',
    tier: '拓展',
    category: '开源工具',
    title: '轻量级 Web 瓦片服务器支持动态高光谱假彩色波段组合',
    summary: '【GitHub 2.9k Stars】基于 COG 按需读取范围块，无需预先切图即可在浏览器中实时切换 SWIR/NIR 波段比值渲染。',
    url: 'https://github.com/',
    liked: false,
    starred: false,
    note: ''
  },
  {
    row: 6,
    sheet: '前沿 GIS',
    date: '2026-12-19',
    tier: '拓展',
    category: '跨领域探索',
    title: '城市微气候街景热舒适度与行人路线规划的结合实验',
    summary: '【arXiv 预印本】利用高分辨率 DEM 与太阳高度角估算逐小时阴影覆盖率，为夏季步行导航提供低热暴露替代路径。',
    url: 'https://arxiv.org/',
    liked: false,
    starred: false,
    note: ''
  },

  // 2026-12-19 嵌入式与工科 DIY
  {
    row: 2,
    sheet: '嵌入式与工科 DIY',
    date: '2026-12-19',
    tier: '头条',
    category: '快充与电源',
    title: '开源多口 280W 氮化镓桌面充电器四层板散热与走线复盘',
    summary: '【GitHub 3.4k Stars】作者详细公开了大电流母线铜厚选型、NTC 热敏采样布局与协议芯片 I2C 抗干扰实测波形，附带完整的嘉立创打样 BOM 与 3D 外壳文件。',
    url: 'https://github.com/',
    liked: true,
    starred: false,
    note: ''
  },
  {
    row: 3,
    sheet: '嵌入式与工科 DIY',
    date: '2026-12-19',
    tier: '拓展',
    category: '光学与传感',
    title: '鱼眼镜头全天空成像畸变标定与辐射定标简易暗室搭建',
    summary: '【Hackaday 精选】使用低成本积分球替代件与 OpenCV 棋盘格联合标定法，将边缘天顶角重投影误差压至 0.4 像素以内。',
    url: 'https://hackaday.com/',
    liked: false,
    starred: false,
    note: ''
  },
  {
    row: 4,
    sheet: '嵌入式与工科 DIY',
    date: '2026-12-19',
    tier: '拓展',
    category: 'MCU 开发',
    title: '基于 Rust Embassy 异步框架的 STM32 低功耗采样节点实践',
    summary: '【GitHub 5.9k Stars】相比传统 RTOS 减少约 35% RAM 占用，并提供更直观的 DMA 回调生命周期约束。',
    url: 'https://github.com/',
    liked: false,
    starred: false,
    note: ''
  },
  {
    row: 5,
    sheet: '嵌入式与工科 DIY',
    date: '2026-12-19',
    tier: '拓展',
    category: '仪表工具',
    title: '口袋级 USB-C PD 协议抓包与纹波分析开源固件更新',
    summary: '【GitHub 1.8k Stars】新增 PPS 阶跃响应记录模式，便于排查快充握手异常与负载瞬态跌落问题。',
    url: 'https://github.com/',
    liked: false,
    starred: false,
    note: ''
  },
  {
    row: 6,
    sheet: '嵌入式与工科 DIY',
    date: '2026-12-19',
    tier: '拓展',
    category: '结构设计',
    title: '免支撑 3D 打印卡扣公差对照表与 PETG 退火实测',
    summary: '【社区经验 · 460 赞】对比常见喷嘴直径在悬垂与滑槽结构上的间隙表现，适合桌面电子外壳快速迭代。',
    url: 'https://example.com/3d-tolerance',
    liked: false,
    starred: false,
    note: ''
  },

  // 2026-12-18 历史往期（用于验证日期切换与收藏按日期分组）
  {
    row: 7,
    sheet: 'AI 大事件',
    date: '2026-12-18',
    tier: '头条',
    category: '信息检索',
    title: '混合稀疏与稠密索引在个人知识库中的召回率实测对比',
    summary: '【GitHub 8.1k Stars】在中文专业术语与缩写混杂的语料中，BM25 加轻量向量重排比纯语义检索显著减少漏召回。',
    url: 'https://github.com/',
    liked: false,
    starred: true,
    note: '值得参考用于个人论文库检索。'
  },
  {
    row: 7,
    sheet: '前沿 GIS',
    date: '2026-12-18',
    tier: '头条',
    category: '地球引擎',
    title: 'Google Earth Engine 批量导出大型影像网格的断点续传模式',
    summary: '【技术笔记】利用确定性任务哈希与目录清单比对，避免长时导出队列失败后整批重跑。',
    url: 'https://developers.google.com/earth-engine',
    liked: false,
    starred: false,
    note: ''
  },
  {
    row: 7,
    sheet: '嵌入式与工科 DIY',
    date: '2026-12-18',
    tier: '头条',
    category: '焊接工艺',
    title: '桌面热风枪与低温锡膏焊接 QFN 封装芯片的良率优化',
    summary: '【社区笔记】总结钢网开口比例微调与预热斜率控制经验，降低无铅封装桥连返修率。',
    url: 'https://example.com/qfn-soldering',
    liked: false,
    starred: false,
    note: ''
  }
];

/* ==========================================================================
   应用状态
   ========================================================================== */

const state = {
  apiUrl: '',
  token: '',
  isMock: false,
  dates: [],
  activeDate: '',
  activeTab: CONTENT_TABS[0],
  items: [],
  preference: '',
  isPrefOpen: false,
  openNoteKeys: new Set(),
  loading: false,
  toastTimer: null
};

/* ==========================================================================
   DOM 引用
   ========================================================================== */

const els = typeof document === 'undefined' ? {} : {
  authView: document.getElementById('auth-view'),
  authForm: document.getElementById('auth-form'),
  authApiUrl: document.getElementById('auth-api-url'),
  authToken: document.getElementById('auth-token'),
  authError: document.getElementById('auth-error'),
  authSubmitBtn: document.getElementById('auth-submit-btn'),
  mockEnterBtn: document.getElementById('mock-enter-btn'),

  appView: document.getElementById('app-view'),
  issueDate: document.getElementById('issue-date'),
  modePill: document.getElementById('mode-pill'),
  dateSelect: document.getElementById('date-select'),
  refreshBtn: document.getElementById('refresh-btn'),
  settingsBtn: document.getElementById('settings-btn'),
  themeBtn: document.getElementById('theme-btn'),
  tabs: Array.from(document.querySelectorAll('.tab')),
  starredCount: document.getElementById('starred-count'),

  sectionTitle: document.getElementById('section-title'),
  sectionMeta: document.getElementById('section-meta'),
  loadingState: document.getElementById('loading-state'),
  errorState: document.getElementById('error-state'),
  errorMessage: document.getElementById('error-message'),
  retryBtn: document.getElementById('retry-btn'),
  emptyState: document.getElementById('empty-state'),
  emptyMessage: document.getElementById('empty-message'),
  briefingList: document.getElementById('briefing-list'),
  preferenceDisplay: document.getElementById('preference-display'),
  preferenceToggleBtn: document.getElementById('preference-toggle-btn'),
  preferenceToggleLabel: document.getElementById('preference-toggle-label'),
  preferenceDrawer: document.getElementById('preference-drawer'),
  preferenceForm: document.getElementById('preference-form'),
  preferenceInput: document.getElementById('preference-input'),
  preferenceCancelBtn: document.getElementById('preference-cancel-btn'),
  syncStatus: document.getElementById('sync-status'),

  settingsModal: document.getElementById('settings-modal'),
  settingsCloseBtn: document.getElementById('settings-close-btn'),
  settingsForm: document.getElementById('settings-form'),
  settingsApiUrl: document.getElementById('settings-api-url'),
  settingsToken: document.getElementById('settings-token'),
  settingsError: document.getElementById('settings-error'),
  settingsMockBtn: document.getElementById('settings-mock-btn'),
  logoutBtn: document.getElementById('logout-btn'),

  toast: document.getElementById('toast')
};

/* ==========================================================================
   纯函数工具（同步便于本地 Node 单元测试）
   ========================================================================== */

function itemKey(item) {
  return item.sheet + '::' + item.row;
}

/**
 * 提取摘要开头连续的 【...】 徽章标签，并从正文移除避免重复显示
 * 示例："【arXiv 预印本】【GitHub 6.8k Stars】摘要正文"
 * -> { badges: ["arXiv 预印本", "GitHub 6.8k Stars"], text: "摘要正文" }
 */
function extractBadges(summary) {
  const raw = String(summary || '').trim();
  const badges = [];
  let rest = raw;

  const leadingPattern = /^【([^】]+)】\s*/;
  let match = rest.match(leadingPattern);
  while (match) {
    const label = match[1].trim();
    if (label) badges.push(label);
    rest = rest.slice(match[0].length);
    match = rest.match(leadingPattern);
  }

  return {
    badges: badges,
    text: rest.trim()
  };
}

function formatIssueDate(dateStr) {
  if (!dateStr) return '—';
  const match = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return String(dateStr);
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const dt = new Date(y, m - 1, d);
  const wd = isNaN(dt.getTime()) ? '' : weekdays[dt.getDay()];
  return y + '年' + match[2] + '月' + match[3] + '日' + (wd ? ' · ' + wd : '');
}

function escapeHtml(str) {
  return String(str === undefined || str === null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSafeUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
}

function isHeadlineItem(item, indexInTab) {
  if (item.tier && item.tier.indexOf('头条') !== -1) return true;
  return indexInTab === 0;
}

function formatTimeNow() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return '同步于 ' + hh + ':' + mm;
}

/* ==========================================================================
   精致 15px 线性单色 SVG 图标
   ========================================================================== */

const ICONS = {
  like: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
  note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>'
};

/* ==========================================================================
   本地存储与主题管理
   ========================================================================== */

function getStored(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val === null ? fallback : val;
  } catch (e) {
    return fallback;
  }
}

function setStored(key, val) {
  try {
    localStorage.setItem(key, val);
  } catch (e) {}
}

function removeStored(key) {
  try {
    localStorage.removeItem(key);
  } catch (e) {}
}

function toggleTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const next = isDark ? 'light' : 'dark';
  if (next === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  setStored(STORAGE_KEYS.THEME, next);
}

/* ==========================================================================
   Toast 轻量提示
   ========================================================================== */

function showToast(message) {
  if (state.toastTimer) clearTimeout(state.toastTimer);
  els.toast.textContent = message;
  els.toast.hidden = false;
  state.toastTimer = setTimeout(function () {
    els.toast.hidden = true;
  }, 2800);
}

/* ==========================================================================
   API 通信（GET 拉取 + text/plain POST 避开 CORS OPTIONS 预检）
   ========================================================================== */

function normalizeApiUrl(url) {
  return String(url || '').trim();
}

async function fetchBriefingData(apiUrl, token) {
  const cleanUrl = normalizeApiUrl(apiUrl);
  const sep = cleanUrl.indexOf('?') === -1 ? '?' : '&';
  const endpoint = cleanUrl + sep + 'action=getAll&token=' + encodeURIComponent(token);

  const response = await fetch(endpoint, {
    method: 'GET',
    cache: 'no-store'
  });

  if (!response.ok) {
    throw new Error('网络请求失败（HTTP ' + response.status + '）');
  }

  const data = await response.json();
  if (!data || data.ok !== true) {
    if (data && data.error === 'UNAUTHORIZED') {
      const err = new Error('访问口令不正确或未授权，请检查 ACCESS_TOKEN。');
      err.code = 'UNAUTHORIZED';
      throw err;
    }
    throw new Error((data && (data.message || data.error)) || '后端返回异常');
  }
  return data;
}

async function postItemUpdate(payload) {
  const cleanUrl = normalizeApiUrl(state.apiUrl);
  const body = JSON.stringify({
    token: state.token,
    sheet: payload.sheet,
    row: payload.row,
    action: payload.action,
    value: payload.value
  });

  const response = await fetch(cleanUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8'
    },
    body: body
  });

  if (!response.ok) {
    throw new Error('HTTP ' + response.status);
  }

  const data = await response.json();
  if (!data || data.ok !== true) {
    throw new Error((data && (data.message || data.error)) || '同步失败');
  }
  return data;
}

async function postPreferenceUpdate(newPref) {
  const cleanUrl = normalizeApiUrl(state.apiUrl);
  const body = JSON.stringify({
    token: state.token,
    action: 'preference',
    value: newPref
  });

  const response = await fetch(cleanUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8'
    },
    body: body
  });

  if (!response.ok) {
    throw new Error('HTTP ' + response.status);
  }

  const data = await response.json();
  if (!data || data.ok !== true) {
    throw new Error((data && (data.message || data.error)) || '同步失败');
  }
  return data;
}

/* ==========================================================================
   视图切换与数据加载
   ========================================================================== */

function showAuthView(prefillError) {
  els.appView.hidden = true;
  els.authView.hidden = false;
  els.authApiUrl.value = state.apiUrl || DEFAULT_API_URL;
  els.authToken.value = state.token || '';
  if (prefillError) {
    els.authError.textContent = prefillError;
    els.authError.hidden = false;
  } else {
    els.authError.hidden = true;
  }
}

function showAppView() {
  els.authView.hidden = true;
  els.appView.hidden = false;
  els.modePill.hidden = !state.isMock;
}

function loadMockData() {
  state.isMock = true;
  setStored(STORAGE_KEYS.MOCK_MODE, '1');
  const cloned = MOCK_ITEMS.map(function (it) {
    return Object.assign({}, it);
  });
  const dateSet = {};
  cloned.forEach(function (it) {
    if (it.date) dateSet[it.date] = true;
  });
  state.dates = Object.keys(dateSet).sort(function (a, b) {
    return b.localeCompare(a);
  });
  state.items = cloned;
  state.preference = getStored(STORAGE_KEYS.PREFERENCE, '');
  state.activeDate = state.dates[0] || '';
  state.loading = false;
  els.syncStatus.textContent = '本地演示数据（刷新重置）';
  showAppView();
  renderAll();
}

async function loadLiveData(showSpinner) {
  state.isMock = false;
  removeStored(STORAGE_KEYS.MOCK_MODE);
  showAppView();

  if (showSpinner) {
    state.loading = true;
    renderStates();
  }
  els.refreshBtn.classList.add('is-spinning');

  try {
    const data = await fetchBriefingData(state.apiUrl, state.token);
    state.dates = Array.isArray(data.dates) ? data.dates : [];
    state.items = Array.isArray(data.items) ? data.items : [];
    if (typeof data.preference === 'string') {
      state.preference = data.preference;
      setStored(STORAGE_KEYS.PREFERENCE, data.preference);
    } else {
      state.preference = getStored(STORAGE_KEYS.PREFERENCE, '');
    }
    if (!state.activeDate || state.dates.indexOf(state.activeDate) === -1) {
      state.activeDate = state.dates[0] || '';
    }
    state.loading = false;
    els.errorState.hidden = true;
    els.syncStatus.textContent = formatTimeNow();
    renderAll();
  } catch (err) {
    state.loading = false;
    if (err && err.code === 'UNAUTHORIZED') {
      showAuthView(err.message);
      return;
    }
    els.briefingList.innerHTML = '';
    els.emptyState.hidden = true;
    els.loadingState.hidden = true;
    els.errorMessage.textContent = err.message || '加载失败，请检查接口地址与网络。';
    els.errorState.hidden = false;
    els.syncStatus.textContent = '同步失败';
  } finally {
    els.refreshBtn.classList.remove('is-spinning');
  }
}

/* ==========================================================================
   渲染逻辑
   ========================================================================== */

function getStarredCount() {
  return state.items.filter(function (it) {
    return it.starred === true;
  }).length;
}

function renderDateSelect() {
  els.issueDate.textContent = state.activeTab === STARRED_TAB
    ? '跨期收藏档案'
    : formatIssueDate(state.activeDate);

  els.dateSelect.disabled = state.dates.length === 0;
  els.dateSelect.innerHTML = state.dates.map(function (d) {
    const selected = d === state.activeDate ? ' selected' : '';
    return '<option value="' + escapeHtml(d) + '"' + selected + '>' + escapeHtml(d) + '</option>';
  }).join('');
}

function renderTabs() {
  els.starredCount.textContent = String(getStarredCount());
  els.tabs.forEach(function (tabEl) {
    const isActive = tabEl.dataset.tab === state.activeTab;
    tabEl.classList.toggle('is-active', isActive);
    tabEl.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });
}

function renderStates() {
  if (state.loading) {
    els.loadingState.hidden = false;
    els.errorState.hidden = true;
    els.emptyState.hidden = true;
    els.briefingList.innerHTML = '';
    return true;
  }
  els.loadingState.hidden = true;
  return false;
}

function renderEntryHtml(item, displayIndex, options) {
  const isStarredView = options && options.isStarredView;
  const isHeadline = !isStarredView && isHeadlineItem(item, displayIndex);
  const idxText = String(displayIndex + 1).padStart(2, '0');
  const key = itemKey(item);
  const parsed = extractBadges(item.summary);
  const hasUrl = isSafeUrl(item.url);
  const isNoteOpen = state.openNoteKeys.has(key);

  const tierPart = isHeadline
    ? ' · <span class="entry-tier-label">头条</span>'
    : '';
  const catPart = item.category
    ? ' · ' + escapeHtml(item.category)
    : '';
  const sheetPart = isStarredView
    ? '<span class="entry-sheet-tag">' + escapeHtml(item.sheet) + '</span>'
    : '';

  const badgesHtml = parsed.badges.length > 0
    ? '<div class="entry-badges">' + parsed.badges.map(function (b) {
        return '<span class="meta-badge">' + escapeHtml(b) + '</span>';
      }).join('') + '</div>'
    : '';

  const titleInner = hasUrl
    ? '<a class="entry-title-link" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(item.title) + '</a>'
    : escapeHtml(item.title);

  const noteDisplayHtml = item.note
    ? '<div class="entry-note-display"><span class="entry-note-label">备注</span>' + escapeHtml(item.note) + '</div>'
    : '';

  const sourceLinkHtml = hasUrl
    ? '<a class="source-link" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">阅读原文' + ICONS.external + '</a>'
    : '';

  return (
    '<article class="entry' + (isHeadline ? ' is-headline' : '') + '" data-key="' + escapeHtml(key) + '" data-sheet="' + escapeHtml(item.sheet) + '" data-row="' + item.row + '">' +
      '<div class="entry-eyebrow">' +
        '<span class="entry-index">' + idxText + '</span>' +
        tierPart +
        catPart +
        sheetPart +
      '</div>' +
      '<h3 class="entry-title">' + titleInner + '</h3>' +
      badgesHtml +
      '<p class="entry-summary">' + escapeHtml(parsed.text) + '</p>' +
      noteDisplayHtml +
      '<div class="entry-actions">' +
        '<button type="button" class="action-btn js-like' + (item.liked ? ' is-liked' : '') + '" aria-pressed="' + (item.liked ? 'true' : 'false') + '">' +
          ICONS.like +
          '<span>' + (item.liked ? '已赞' : '点赞') + '</span>' +
        '</button>' +
        '<button type="button" class="action-btn js-star' + (item.starred ? ' is-starred' : '') + '" aria-pressed="' + (item.starred ? 'true' : 'false') + '">' +
          ICONS.star +
          '<span>' + (item.starred ? '已收藏' : '收藏') + '</span>' +
        '</button>' +
        '<button type="button" class="action-btn js-note-toggle' + (item.note ? ' has-note' : '') + '" aria-expanded="' + (isNoteOpen ? 'true' : 'false') + '">' +
          ICONS.note +
          '<span>' + (item.note ? '编辑备注' : '备注') + '</span>' +
        '</button>' +
        sourceLinkHtml +
      '</div>' +
      '<div class="note-drawer' + (isNoteOpen ? ' is-open' : '') + '">' +
        '<form class="note-form js-note-form">' +
          '<textarea class="note-input" rows="1" placeholder="记录你的追问或想法…">' + escapeHtml(item.note || '') + '</textarea>' +
          '<div class="note-form-actions">' +
            '<span class="note-shortcut-hint">Ctrl + Enter 保存</span>' +
            '<button type="button" class="note-cancel-btn js-note-cancel">取消</button>' +
            '<button type="submit" class="note-save-btn">保存</button>' +
          '</div>' +
        '</form>' +
      '</div>' +
    '</article>'
  );
}

function renderList() {
  if (renderStates()) return;

  els.errorState.hidden = true;
  els.sectionTitle.textContent = state.activeTab;

  if (state.activeTab === STARRED_TAB) {
    const starredItems = state.items
      .filter(function (it) {
        return it.starred === true;
      })
      .sort(function (a, b) {
        if (b.date !== a.date) return b.date.localeCompare(a.date);
        return a.row - b.row;
      });

    els.sectionMeta.textContent = '共 ' + starredItems.length + ' 篇';

    if (starredItems.length === 0) {
      els.briefingList.innerHTML = '';
      els.emptyMessage.textContent = '尚未收藏任何简报。点击任意条目下方的「收藏」即可归档至此。';
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;

    // 收藏总目录按日期轻量分组
    const groups = {};
    const groupOrder = [];
    starredItems.forEach(function (it) {
      const d = it.date || '未知日期';
      if (!groups[d]) {
        groups[d] = [];
        groupOrder.push(d);
      }
      groups[d].push(it);
    });

    let html = '';
    groupOrder.forEach(function (dateKey) {
      html += '<div class="date-group-header">' + escapeHtml(dateKey) + '</div>';
      groups[dateKey].forEach(function (it, idx) {
        html += renderEntryHtml(it, idx, { isStarredView: true });
      });
    });
    els.briefingList.innerHTML = html;
    resizeOpenNoteInputs();
    return;
  }

  // 常规栏目视图（不重复显示每条日期，日期已在报头展示）
  const filtered = state.items
    .filter(function (it) {
      return it.sheet === state.activeTab && (!state.activeDate || it.date === state.activeDate);
    })
    .sort(function (a, b) {
      const aHead = a.tier && a.tier.indexOf('头条') !== -1 ? 0 : 1;
      const bHead = b.tier && b.tier.indexOf('头条') !== -1 ? 0 : 1;
      if (aHead !== bHead) return aHead - bHead;
      return a.row - b.row;
    });

  els.sectionMeta.textContent = filtered.length + ' 条';

  if (filtered.length === 0) {
    els.briefingList.innerHTML = '';
    els.emptyMessage.textContent = '该日期暂无「' + state.activeTab + '」简报。';
    els.emptyState.hidden = false;
    return;
  }

  els.emptyState.hidden = true;
  els.briefingList.innerHTML = filtered.map(function (it, idx) {
    return renderEntryHtml(it, idx, { isStarredView: false });
  }).join('');
  resizeOpenNoteInputs();
}

function autoResizeNoteInput(textarea) {
  if (!textarea) return;
  textarea.style.height = 'auto';
  textarea.style.height = Math.max(textarea.scrollHeight, 24) + 'px';
}

function resizeOpenNoteInputs() {
  if (!els.briefingList) return;
  const inputs = els.briefingList.querySelectorAll('.note-drawer.is-open .note-input');
  inputs.forEach(function (ta) {
    autoResizeNoteInput(ta);
  });
}

function renderPreference() {
  if (!els.preferenceDisplay) return;
  const text = String(state.preference || '').trim();
  if (text) {
    els.preferenceDisplay.textContent = text;
    els.preferenceDisplay.classList.remove('is-empty');
    if (els.preferenceToggleLabel) els.preferenceToggleLabel.textContent = '编辑偏好';
    if (els.preferenceToggleBtn) els.preferenceToggleBtn.classList.add('has-note');
  } else {
    els.preferenceDisplay.textContent = '暂无偏好备注。例如：以后多推一些有关 Gemini 的内容。';
    els.preferenceDisplay.classList.add('is-empty');
    if (els.preferenceToggleLabel) els.preferenceToggleLabel.textContent = '添加偏好';
    if (els.preferenceToggleBtn) els.preferenceToggleBtn.classList.remove('has-note');
  }
  if (els.preferenceInput && !state.isPrefOpen) {
    els.preferenceInput.value = state.preference || '';
  }
}

function setPreferenceDrawerOpen(open) {
  state.isPrefOpen = open;
  if (els.preferenceDrawer) {
    els.preferenceDrawer.classList.toggle('is-open', open);
  }
  if (els.preferenceToggleBtn) {
    els.preferenceToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (open && els.preferenceInput) {
    els.preferenceInput.value = state.preference || '';
    autoResizeNoteInput(els.preferenceInput);
    setTimeout(function () {
      autoResizeNoteInput(els.preferenceInput);
      els.preferenceInput.focus();
      const len = els.preferenceInput.value.length;
      els.preferenceInput.setSelectionRange(len, len);
    }, 60);
  }
}

async function saveGlobalPreference(newPref) {
  state.preference = newPref;
  setStored(STORAGE_KEYS.PREFERENCE, newPref);
  setPreferenceDrawerOpen(false);
  renderPreference();

  if (state.isMock) {
    showToast(newPref ? '推送偏好已保存（演示模式）' : '推送偏好已清空');
    return;
  }

  try {
    await postPreferenceUpdate(newPref);
    els.syncStatus.textContent = formatTimeNow();
    showToast(newPref ? '推送偏好已同步至表格' : '推送偏好已清空');
  } catch (err) {
    showToast('已保存到本地（同步至表格需更新 Apps Script 后端）');
  }
}

function renderAll() {
  renderDateSelect();
  renderTabs();
  renderList();
  renderPreference();
}

/* ==========================================================================
   乐观更新与失败回滚
   ========================================================================== */

function findItem(sheet, row) {
  for (let i = 0; i < state.items.length; i++) {
    if (state.items[i].sheet === sheet && state.items[i].row === row) {
      return state.items[i];
    }
  }
  return null;
}

async function applyOptimisticUpdate(item, action, newValue) {
  const field = action === 'like' ? 'liked' : (action === 'star' ? 'starred' : 'note');
  const prevValue = item[field];

  // 1. 立即更新前端状态与界面
  item[field] = newValue;
  if (action === 'note') {
    state.openNoteKeys.delete(itemKey(item));
  }
  renderTabs();
  renderList();

  if (action === 'like') {
    showToast(newValue ? '已点赞' : '已取消点赞');
  } else if (action === 'star') {
    showToast(newValue ? '已加入收藏总目录' : '已取消收藏');
  } else if (action === 'note') {
    showToast(newValue ? '备注已保存' : '备注已清空');
  }

  // Mock 模式仅本地更新
  if (state.isMock) {
    return;
  }

  // 2. 后台异步同步至 Apps Script，失败自动回滚
  try {
    await postItemUpdate({
      sheet: item.sheet,
      row: item.row,
      action: action,
      value: newValue
    });
    els.syncStatus.textContent = formatTimeNow();
  } catch (err) {
    item[field] = prevValue;
    renderTabs();
    renderList();
    showToast('同步失败，已回滚（' + (err.message || '网络异常') + '）');
  }
}

/* ==========================================================================
   事件绑定
   ========================================================================== */

function bindEvents() {
  // 主题切换
  els.themeBtn.addEventListener('click', toggleTheme);

  // 首次认证提交
  els.authForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const apiUrl = normalizeApiUrl(els.authApiUrl.value);
    const token = String(els.authToken.value || '').trim();

    if (!isSafeUrl(apiUrl)) {
      els.authError.textContent = '请输入有效的 https:// Apps Script /exec 接口地址。';
      els.authError.hidden = false;
      return;
    }
    if (!token) {
      els.authError.textContent = '请输入访问口令（ACCESS_TOKEN）。';
      els.authError.hidden = false;
      return;
    }

    els.authError.hidden = true;
    els.authSubmitBtn.disabled = true;
    els.authSubmitBtn.textContent = '正在验证…';

    try {
      const data = await fetchBriefingData(apiUrl, token);
      state.apiUrl = apiUrl;
      state.token = token;
      state.isMock = false;
      setStored(STORAGE_KEYS.API_URL, apiUrl);
      setStored(STORAGE_KEYS.TOKEN, token);
      removeStored(STORAGE_KEYS.MOCK_MODE);

      state.dates = Array.isArray(data.dates) ? data.dates : [];
      state.items = Array.isArray(data.items) ? data.items : [];
      if (typeof data.preference === 'string') {
        state.preference = data.preference;
        setStored(STORAGE_KEYS.PREFERENCE, data.preference);
      } else {
        state.preference = getStored(STORAGE_KEYS.PREFERENCE, '');
      }
      state.activeDate = state.dates[0] || '';
      els.syncStatus.textContent = formatTimeNow();
      showAppView();
      renderAll();
      showToast('连接成功');
    } catch (err) {
      els.authError.textContent = err.message || '连接失败，请确认已部署为「任何人」可访问。';
      els.authError.hidden = false;
    } finally {
      els.authSubmitBtn.disabled = false;
      els.authSubmitBtn.textContent = '验证并进入早报';
    }
  });

  // 一键 Mock 演示模式
  els.mockEnterBtn.addEventListener('click', function () {
    loadMockData();
    showToast('已进入 Mock 演示模式');
  });

  // 日期下拉切换
  els.dateSelect.addEventListener('change', function () {
    state.activeDate = els.dateSelect.value;
    if (state.activeTab === STARRED_TAB) {
      state.activeTab = CONTENT_TABS[0];
    }
    renderAll();
  });

  // Tab 切换
  els.tabs.forEach(function (tabEl) {
    tabEl.addEventListener('click', function () {
      const target = tabEl.dataset.tab;
      if (state.activeTab === target) return;
      state.activeTab = target;
      renderAll();
    });
  });

  // 刷新按钮
  els.refreshBtn.addEventListener('click', function () {
    if (state.isMock) {
      loadMockData();
      showToast('演示数据已重置');
    } else {
      loadLiveData(false);
    }
  });

  // 重试按钮
  els.retryBtn.addEventListener('click', function () {
    loadLiveData(true);
  });

  // 设置弹窗
  els.settingsBtn.addEventListener('click', function () {
    els.settingsApiUrl.value = state.apiUrl || DEFAULT_API_URL;
    els.settingsToken.value = state.token || '';
    els.settingsError.hidden = true;
    els.settingsModal.hidden = false;
  });

  els.settingsCloseBtn.addEventListener('click', function () {
    els.settingsModal.hidden = true;
  });

  els.settingsModal.addEventListener('click', function (e) {
    if (e.target === els.settingsModal) {
      els.settingsModal.hidden = true;
    }
  });

  els.settingsMockBtn.addEventListener('click', function () {
    els.settingsModal.hidden = true;
    loadMockData();
    showToast('已切换至 Mock 演示模式');
  });

  els.settingsForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const apiUrl = normalizeApiUrl(els.settingsApiUrl.value);
    const token = String(els.settingsToken.value || '').trim();

    if (!isSafeUrl(apiUrl) || !token) {
      els.settingsError.textContent = '请填写有效的接口地址和口令。';
      els.settingsError.hidden = false;
      return;
    }

    state.apiUrl = apiUrl;
    state.token = token;
    setStored(STORAGE_KEYS.API_URL, apiUrl);
    setStored(STORAGE_KEYS.TOKEN, token);
    els.settingsModal.hidden = true;
    await loadLiveData(true);
  });

  els.logoutBtn.addEventListener('click', function () {
    removeStored(STORAGE_KEYS.API_URL);
    removeStored(STORAGE_KEYS.TOKEN);
    removeStored(STORAGE_KEYS.MOCK_MODE);
    state.apiUrl = '';
    state.token = '';
    state.isMock = false;
    state.items = [];
    state.dates = [];
    els.settingsModal.hidden = true;
    showAuthView('');
  });

  // ESC 关闭设置弹窗
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !els.settingsModal.hidden) {
      els.settingsModal.hidden = true;
    }
  });

  // 简报条目操作委托
  els.briefingList.addEventListener('click', function (e) {
    const entryEl = e.target.closest('.entry');
    if (!entryEl) return;
    const sheet = entryEl.dataset.sheet;
    const row = Number(entryEl.dataset.row);
    const item = findItem(sheet, row);
    if (!item) return;

    if (e.target.closest('.js-like')) {
      applyOptimisticUpdate(item, 'like', !item.liked);
      return;
    }

    if (e.target.closest('.js-star')) {
      applyOptimisticUpdate(item, 'star', !item.starred);
      return;
    }

    if (e.target.closest('.js-note-toggle')) {
      const key = itemKey(item);
      const drawer = entryEl.querySelector('.note-drawer');
      const toggleBtn = entryEl.querySelector('.js-note-toggle');
      if (state.openNoteKeys.has(key)) {
        state.openNoteKeys.delete(key);
        if (drawer) drawer.classList.remove('is-open');
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
      } else {
        state.openNoteKeys.add(key);
        if (drawer) {
          drawer.classList.add('is-open');
          const input = drawer.querySelector('.note-input');
          if (input) {
            autoResizeNoteInput(input);
            setTimeout(function () {
              autoResizeNoteInput(input);
              input.focus();
              const len = input.value.length;
              input.setSelectionRange(len, len);
            }, 60);
          }
        }
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
      }
      return;
    }

    if (e.target.closest('.js-note-cancel')) {
      const key = itemKey(item);
      state.openNoteKeys.delete(key);
      const drawer = entryEl.querySelector('.note-drawer');
      const toggleBtn = entryEl.querySelector('.js-note-toggle');
      if (drawer) drawer.classList.remove('is-open');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });

  els.briefingList.addEventListener('input', function (e) {
    if (e.target.classList.contains('note-input')) {
      autoResizeNoteInput(e.target);
    }
  });

  els.briefingList.addEventListener('keydown', function (e) {
    if (!e.target.classList.contains('note-input')) return;
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      const form = e.target.closest('.js-note-form');
      if (form) {
        if (typeof form.requestSubmit === 'function') {
          form.requestSubmit();
        } else {
          form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        }
      }
      return;
    }
    if (e.key === 'Escape') {
      const entryEl = e.target.closest('.entry');
      if (!entryEl) return;
      const item = findItem(entryEl.dataset.sheet, Number(entryEl.dataset.row));
      if (item) state.openNoteKeys.delete(itemKey(item));
      const drawer = entryEl.querySelector('.note-drawer');
      const toggleBtn = entryEl.querySelector('.js-note-toggle');
      if (drawer) drawer.classList.remove('is-open');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });

  els.briefingList.addEventListener('submit', function (e) {
    const form = e.target.closest('.js-note-form');
    if (!form) return;
    e.preventDefault();
    const entryEl = form.closest('.entry');
    if (!entryEl) return;
    const item = findItem(entryEl.dataset.sheet, Number(entryEl.dataset.row));
    if (!item) return;

    const input = form.querySelector('.note-input');
    const newNote = input ? String(input.value || '').trim() : '';
    applyOptimisticUpdate(item, 'note', newNote);
  });

  // 页面底部全局推送偏好备注事件
  if (els.preferenceToggleBtn) {
    els.preferenceToggleBtn.addEventListener('click', function () {
      setPreferenceDrawerOpen(!state.isPrefOpen);
    });
  }

  if (els.preferenceCancelBtn) {
    els.preferenceCancelBtn.addEventListener('click', function () {
      setPreferenceDrawerOpen(false);
    });
  }

  if (els.preferenceInput) {
    els.preferenceInput.addEventListener('input', function () {
      autoResizeNoteInput(els.preferenceInput);
    });
    els.preferenceInput.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (els.preferenceForm) {
          if (typeof els.preferenceForm.requestSubmit === 'function') {
            els.preferenceForm.requestSubmit();
          } else {
            els.preferenceForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
          }
        }
        return;
      }
      if (e.key === 'Escape') {
        setPreferenceDrawerOpen(false);
      }
    });
  }

  if (els.preferenceForm) {
    els.preferenceForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const newPref = els.preferenceInput ? String(els.preferenceInput.value || '').trim() : '';
      saveGlobalPreference(newPref);
    });
  }
}

/* ==========================================================================
   启动入口
   ========================================================================== */

function initApp() {
  if (typeof document === 'undefined') return;

  bindEvents();

  state.apiUrl = getStored(STORAGE_KEYS.API_URL, DEFAULT_API_URL);
  state.token = getStored(STORAGE_KEYS.TOKEN, '');
  const savedMock = getStored(STORAGE_KEYS.MOCK_MODE, '') === '1';

  if (state.apiUrl && state.token && !savedMock) {
    loadLiveData(true);
  } else if (savedMock) {
    loadMockData();
  } else {
    showAuthView('');
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    extractBadges: extractBadges,
    formatIssueDate: formatIssueDate,
    isSafeUrl: isSafeUrl,
    isHeadlineItem: isHeadlineItem
  };
} else {
  initApp();
}
