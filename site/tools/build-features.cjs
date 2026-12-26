/* 生成云雀官网「功能二级页」feature-*.html —— 新建页时改数据后运行 node tools/build-features.cjs 即可重新生成 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const LOGO = 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, 'assets/logo.png')).toString('base64');
const QR = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(ROOT, 'assets/wechat-qr-small.jpg')).toString('base64');
const pad = (n) => String(n).padStart(2, '0');
const WX = require('./wx-widget.cjs');

/* ---------------- 界面仿真小组件（全部用 em，放大时统一放大字号即可） ---------------- */
const MENU = ['概览', '评论区获客', '直播间获客', '粉丝群获客', '采集粉丝', '线索私信', '其他功能', '用户留痕'];
function sm(idx) {
  return MENU.map((n, i) => `<b${i === idx ? ' class="on"' : ''}>${n}</b>`).join('');
}
function win(title, idx, main) {
  return `<div class="appwin"><div class="aw-bar"><i></i><i></i><i></i><span>${title}</span></div><div class="aw-body"><div class="aw-side">${sm(idx)}</div><div class="aw-main">${main}</div></div></div>`;
}
const tool = (ph, btn) => `<div class="aw-tool"><span class="inp">${ph}</span><span class="btn2">${btn || '搜索'}</span></div>`;
const kpis = (items) => `<div class="aw-kpis">${items.map(([k, v]) => `<div class="aw-kpi"><em>${k}</em><b>${v}</b></div>`).join('')}</div>`;
const row = (txt, pill, av, cls) => `<div class="aw-row"><span class="av ${av || ''}"></span><span class="txt">${txt}</span>${pill ? `<span class="pill ${cls || ''}">${pill}</span>` : ''}</div>`;
const chips = (items, on) => `<div class="aw-chips">${items.map((c, i) => `<span class="aw-chip${(on === undefined ? i === 0 : i === on) ? ' on' : ''}">${c}</span>`).join('')}</div>`;
const table = (head, rows) => `<table class="aw-table"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const chat = (title, idx, convs, msgs) =>
  win(title, idx,
    `<div class="aw-chat"><div class="aw-conv">${convs.map((c, i) => `<div class="aw-crow${i === 0 ? ' on' : ''}"><span class="av ${['', 'b', 'c'][i % 3]}"></span><span>${c}</span></div>`).join('')}</div>` +
    `<div class="aw-msg">${msgs.map((m) => `<div class="aw-bubble${m[0] ? ' me' : ''}">${m[1]}</div>`).join('')}</div></div>`);

/* ---------------- 页面数据 ---------------- */
const FEATURES = [
  {
    key: 'comment', label: '评论区获客', short: '监控作品下的新评论，关键词命中自动入库，再送去私信和互动。',
    eyebrow: '核心获客渠道 · 7×24 无人值守',
    h1: '评论区获客，<br>问价的人<em>收进线索</em>',
    lead: '监控作品下的新评论，关键词命中后自动入库，再送去私信和互动。',
    steps: [
      {
        title: '获取作品', sub: '把目标作品采进来', desc: '作者主页、作品链接、关键词三种方式采集，先批量采进来，再统一筛选。',
        ui: win('云雀 · 评论区获客 · 获取作品', 1,
          tool('输入作者主页 / 作品链接 / 关键词', '采集') + chips(['作者主页', '作品链接', '关键词', '批量导入']) +
          row('@美妆阿May · 主页共 126 个作品', '已采集') +
          row('@穿搭日记 · 粘贴作品链接 8 条', '已采集', 'b') +
          row('关键词「鲜花」· 搜到 86 个作品', '待采集', 'c', 'y')),
      },
      {
        title: '筛选作品', sub: '留下值得监控的作品', desc: '按点赞、评论、收藏和发布时间过滤，达到门槛的作品才进监控库。',
        ui: win('云雀 · 评论区获客 · 筛选作品', 1,
          tool('按点赞 / 评论 / 收藏 / 发布时间筛选', '筛选') + chips(['点赞 ≥ 1w', '评论 ≥ 300', '收藏 ≥ 500', '近 30 天']) +
          row('@美妆阿May · 23.4w 赞 · 4,120 评论', '保留') +
          row('@穿搭日记 · 8.1w 赞 · 1,860 评论', '保留', 'b') +
          row('@好物研究所 · 1.2w 赞 · 96 评论', '未达门槛', 'c', 'y')),
      },
      {
        title: '作品监控库', sub: '新评论按词进入线索', desc: '作品挂进监控库后 24 小时盯新评论，命中关键词的评论自动入库。',
        ui: win('云雀 · 评论区获客 · 作品监控库', 1,
          kpis([['监控中作品', '128'], ['今日新评论', '2,431'], ['命中线索', '46']]) +
          row('@美妆阿May · 23.4w 赞 作品', '监控中') +
          row('@穿搭日记 · 8.1w 赞 作品', '监控中', 'b') +
          row('「多少钱 / 求链接」命中 3 条', '新线索', 'c', 'g')),
      },
      {
        title: '评论区线索', sub: '问价的人集中在一处', desc: '按分组查看、导出，或一键送去私信、点赞、大表情和关注。',
        ui: win('云雀 · 评论区获客 · 评论区线索', 1, table(['用户', '来源作品', '命中关键词', '状态'], [
          ['@小满鲜花', '@美妆阿May', '多少钱', '待触达'],
          ['@山野露营', '@穿搭日记', '求链接', '已私信'],
          ['@阿梨', '@好物研究所', '怎么卖', '已入库'],
        ])),
      },
      {
        title: '评论区留痕', sub: '评论区先留一句', desc: '按作品批量留痕，客户还没私信就先看到你；留过的自动核对，不重复留。',
        ui: win('云雀 · 评论区获客 · 评论区留痕', 1,
          chips(['按作品批量留痕', '话术随机组合', '已留自动跳过']) +
          row('@美妆阿May · 已留痕 32 条', '留痕中') +
          row('@穿搭日记 · 已留痕 18 条', '完成', 'b', 'g') +
          row('今日留痕新增 256 条', '统计', 'c')),
      },
    ],
  },
  {
    key: 'live', label: '直播间获客', short: '多直播间并行监控，弹幕关键词、进场、礼物多维命中，命中即触达。',
    eyebrow: '直播间获客 · 开播就盯',
    h1: '直播间里，<br>想买的人<em>当场接住</em>',
    lead: '多直播间并行监控，关键词、进场、礼物多维命中，弹幕可导出，也能直接送去私信。',
    steps: [
      {
        title: '预添加直播间', sub: '把要盯的直播间加进来', desc: '按主播名或房间链接添加，开播自动进入监控，多账号可同时盯多个房间。',
        ui: win('云雀 · 直播间获客 · 预添加直播间', 2,
          tool('输入主播名 / 直播间链接', '添加') + chips(['按主播名', '按房间链接', '多账号并行']) +
          row('@鲜花基地 · 每晚 20:00 开播', '直播中', '', 'g') +
          row('@山野露营装备 · 房间 6821…', '已添加', 'b') +
          row('@家居好物馆 · 未开播', '等待中', 'c', 'y')),
      },
      {
        title: '筛选直播间', sub: '只留下值得盯的场次', desc: '按人气、在线人数、品类过滤，把精力集中在更容易出单的直播间。',
        ui: win('云雀 · 直播间获客 · 筛选直播间', 2,
          tool('按人气 / 在线人数 / 品类筛选', '筛选') + chips(['在线 ≥ 500', '人气榜前 100', '家居 / 美妆']) +
          row('@鲜花基地 · 在线 1,286', '保留') +
          row('@山野露营装备 · 在线 2,340', '保留', 'b') +
          row('@小透明直播间 · 在线 32', '已过滤', 'c', 'y')),
      },
      {
        title: '弹幕监控', sub: '关键词 / 进场 / 礼物多维命中', desc: '弹幕实时滚动，命中词自动标记；进场和刷礼物的用户也单独记下来。',
        ui: win('云雀 · 直播间获客 · 弹幕监控', 2,
          kpis([['监控房间', '6'], ['今日弹幕', '8,940'], ['命中用户', '112']]) +
          row('「怎么买」· @小北 命中', '高意向', '', 'g') +
          row('「多少钱」· @阿杰 命中', '高意向', 'b', 'g') +
          row('送出「小心心」×10 · @乐乐', '礼物', 'c', 'y')),
      },
      {
        title: '弹幕线索', sub: '命中的人导出或直接触达', desc: '命中弹幕可导出成表格，也能直接送去私信和关注，散场后照样跟进。',
        ui: win('云雀 · 直播间获客 · 弹幕线索', 2,
          chips(['导出表格', '送去私信', '顺手关注']) +
          row('@小北 · 命中「怎么买」', '待触达', '', 'y') +
          row('@阿杰 · 命中「多少钱」', '已私信', 'b', 'g') +
          row('@乐乐 · 刷礼物用户', '已关注', 'c')),
      },
    ],
  },
  {
    key: 'fangroup', label: '粉丝群获客', short: '实时监控目标账号的粉丝群，多群消息放在一起看，关键词命中的人单独成库。',
    eyebrow: '粉丝群获客 · 精准池子',
    h1: '粉丝群里，<br>有需求的人<em>单独成库</em>',
    lead: '实时监控目标账号的粉丝群，多群消息放在一起看，关键词命中的人自动进入粉丝群线索。',
    steps: [
      {
        title: '选择粉丝群', sub: '先圈定要盯的群', desc: '按目标账号或群名称勾选要监控的粉丝群，选好的进监控列表。',
        ui: win('云雀 · 粉丝群获客 · 选择粉丝群', 3,
          tool('搜索群名称 / 目标账号', '搜索') + chips(['鲜花团购 ①群', '鲜花团购 ②群', '露营装备群']) +
          row('鲜花团购 ①群 · 486 人', '已选', '', 'g') +
          row('鲜花团购 ②群 · 512 人', '已选', 'b', 'g') +
          row('露营装备交流群 · 233 人', '未选', 'c')),
      },
      {
        title: '多群消息监控', sub: '所有群消息放在一个窗口', desc: '多个粉丝群的消息汇总到一起，按时间倒序排列，关键词自动高亮。',
        ui: win('云雀 · 粉丝群获客 · 多群监控', 3,
          row('鲜花团购 ①群 · @小满：这个怎么卖？', '命中', '', 'g') +
          row('鲜花团购 ②群 · @阿梨：求链接', '命中', 'b', 'g') +
          row('露营装备群 · @老周：晚上好', '普通', 'c')),
      },
      {
        title: '命中入库', sub: '关键词命中的单独成库', desc: '命中词的用户自动进入粉丝群线索，重复的自动去重，不会重复触达。',
        ui: win('云雀 · 粉丝群获客 · 粉丝群线索', 3,
          kpis([['监控群数', '12'], ['今日命中', '38'], ['入库线索', '36']]) +
          row('@小满 · 命中「怎么卖」', '新线索', '', 'g') +
          row('@阿梨 · 命中「求链接」', '新线索', 'b', 'g') +
          row('@乐乐 · 已在库中', '已去重', 'c', 'y')),
      },
      {
        title: '线索触达', sub: '导出，或直接送去私信', desc: '粉丝群线索可导出表格，也可直接送去私信和大表情触达。',
        ui: win('云雀 · 粉丝群获客 · 线索触达', 3,
          chips(['导出表格', '送去私信', '大表情触达']) +
          row('@小满 · 鲜花团购 ①群', '待触达', '', 'y') +
          row('@阿梨 · 鲜花团购 ②群', '已私信', 'b', 'g') +
          row('@阿杰 · 鲜花团购 ①群', '已触达', 'c', 'g')),
      },
    ],
  },
  {
    key: 'collect', label: '采集主播粉丝', short: '按主播主页把粉丝、关注分别采成两份名单，再送进线索私信和大表情触达。',
    eyebrow: '采集主播粉丝 · 对标名单',
    h1: '对标主播的粉丝，<br>变成你的<em>线索名单</em>',
    lead: '输入主播主页，把粉丝和关注分别采成两份名单，再送进线索私信和大表情触达。',
    steps: [
      {
        title: '输入主播主页', sub: '对标谁就采谁', desc: '输入对标主播主页，或直接粘贴主页链接，解析出粉丝、关注与作品数。',
        ui: win('云雀 · 采集主播粉丝 · 输入主页', 4,
          tool('粘贴主播主页链接', '解析') +
          kpis([['粉丝', '128.6w'], ['关注', '312'], ['作品', '486']]) +
          row('@美妆阿May · 主页已解析', '可采集', '', 'g')),
      },
      {
        title: '采粉丝 / 采关注', sub: '粉丝和关注分开采', desc: '按主播主页采集粉丝列表与关注列表，可按评论、地区等维度过滤。',
        ui: win('云雀 · 采集主播粉丝 · 开始采集', 4,
          chips(['采粉丝', '采关注', '按评论过滤', '按地区过滤'], 1) +
          row('@小满鲜花 · 粉丝名单', '已采', '', 'g') +
          row('@山野露营 · 关注名单', '已采', 'b', 'g') +
          row('本次共采集 4,280 条', '统计', 'c')),
      },
      {
        title: '分库存放', sub: '粉丝一份，关注一份', desc: '两份名单分开存放，可导出，也可送进线索私信和大表情触达。',
        ui: win('云雀 · 采集主播粉丝 · 名单库', 4,
          kpis([['粉丝库', '4,280'], ['关注库', '312'], ['已私信', '1,860']]) +
          row('粉丝库 · 4,280 人', '可导出', '', 'g') +
          row('关注库 · 312 人', '可导出', 'b') +
          row('已选 500 人 · 送去私信', '触达', 'c', 'y')),
      },
    ],
  },
  {
    key: 'reach', label: '线索私信', short: '四个渠道的线索统一汇总，配好话术和卡片，批量私信、点赞、大表情、关注一起跑。',
    eyebrow: '线索私信 · 自动触达',
    h1: '线索进池，<br>私信自动<em>送到人</em>',
    lead: '四个渠道的线索统一汇总，配好话术和卡片，批量私信、点赞、大表情、关注一起跑。',
    steps: [
      {
        title: '线索池', sub: '四个渠道的线索汇总在这里', desc: '评论区、直播间、粉丝群、采集粉丝的线索统一进入线索池，去重后统一排队。',
        ui: win('云雀 · 线索私信 · 线索池', 5,
          kpis([['今日线索', '386'], ['待触达', '128'], ['已私信', '1,204']]) +
          row('评论区线索 · @小满鲜花', '待触达', '', 'y') +
          row('直播间线索 · @山野露营', '待触达', 'b', 'y') +
          row('粉丝群线索 · @阿梨', '已私信', 'c', 'g')),
      },
      {
        title: '配置话术', sub: '话术和卡片提前配好', desc: '私信话术、卡片与发送间隔按账号配置，支持随机间隔和话术轮换。',
        ui: win('云雀 · 线索私信 · 话术与卡片', 5,
          row('你好，看到你在评论区问价，发你一份详细资料', '模板 1') +
          row('这是产品卡片，点开就能看，有问题随时问我', '卡片', 'b') +
          chips(['随机间隔', '话术轮换', '按账号配置'], 0)),
      },
      {
        title: '批量触达', sub: '私信、点赞、大表情、关注一起跑', desc: '选好线索批量发送，支持带图片和卡片，发送进度与结果都有记录。',
        ui: win('云雀 · 线索私信 · 批量触达', 5,
          kpis([['任务进度', '68%'], ['已发送', '385'], ['失败', '3']]) +
          row('私信 · 已发送 268 条', '进行中', '', 'y') +
          row('点赞 / 关注 · 已发送 117 条', '完成', 'b', 'g') +
          row('大表情 · 待发送 54 条', '排队中', 'c')),
      },
      {
        title: '自动回复', sub: '有人回就自动接上', desc: '收到回复后按话术自动接上，主动来问的人不会漏掉。',
        ui: chat('云雀 · 线索私信 · 自动回复', 5, ['@小满鲜花', '@山野露营', '@阿梨'], [
          [true, '你好，看到你在评论区问价，发你一份详细资料'],
          [false, '多少钱？怎么用？'],
          [true, '月卡 498，30 天全功能，我发你卡片，点开就能看'],
          [false, '好的，发我看看'],
        ]),
      },
    ],
  },
  {
    key: 'other', label: '其他功能', short: '自动养号、卡片管理、自动回复、敏感词处理、账号聚合、数据导出，与获客任务分开配置。',
    eyebrow: '其他功能 · 基本功',
    h1: '获客之外，<br>这些<em>基本功</em>也做齐了',
    lead: '自动养号、卡片管理、自动回复、敏感词处理、账号聚合、数据导出，和获客任务分开配置、互不打扰。',
    cards: [
      ['卡片管理', '官网和微信号做成卡片，私信触达时直接带出去，不用客户再多问一句。'],
      ['自动养号', '观看、点赞、评论、收藏按概率执行，和获客任务分开跑，不互相打扰。'],
      ['自动回复', '有人回私信就自动接上，按账号勾选后开始，回复走已配置的话术。'],
      ['敏感词处理', '发出去之前先改词：替换敏感词和变体，处理完再进入发送。'],
      ['账号聚合', '多个账号的未读私信合成一个收件箱，集中查看、集中回复。'],
      ['数据导出', '线索、弹幕、名单支持导出成表格，方便交给团队做二次跟进。'],
    ],
    steps: [
      {
        title: '账号聚合', sub: '多个账号的私信合成一个收件箱', desc: '把多个账号的未读私信汇总到同一页，按账号筛选、集中回复，不用来回切号。',
        ui: win('云雀 · 其他功能 · 账号聚合', 6,
          chips(['全部账号', '账号 A', '账号 B', '账号 C'], 0) +
          row('账号 A · @小满鲜花：多少钱？', '未读', '', 'y') +
          row('账号 B · @山野露营：求链接', '未读', 'b', 'y') +
          row('账号 C · @阿梨：已回复', '已读', 'c', 'g')),
      },
      {
        title: '自动养号', sub: '日常活跃和获客任务分开跑', desc: '观看、点赞、评论、收藏按概率执行，按账号独立开关，不影响获客任务。',
        ui: win('云雀 · 其他功能 · 自动养号', 6,
          kpis([['养号账号', '8'], ['今日浏览', '1,240'], ['今日点赞', '186']]) +
          row('账号 A · 浏览 30 条 / 点赞 6 条', '运行中', '', 'g') +
          row('账号 B · 评论 2 条 / 收藏 3 条', '运行中', 'b', 'g') +
          row('账号 C · 已暂停', '已暂停', 'c', 'y')),
      },
    ],
  },
  {
    key: 'trace', label: '用户留痕', short: '评论区先留一句，客户还没私信就先看到你；留过的位置自动核对，不重复。',
    eyebrow: '用户留痕 · 评论区先露脸',
    h1: '评论区留痕，<br>客户还没私信<em>先看到你</em>',
    lead: '评论区先留一句，客户还没私信就先看到你；留过的位置自动核对，避免重复留痕。',
    steps: [
      {
        title: '选择作品', sub: '先挑要留痕的位置', desc: '从作品库或监控库里勾选要留痕的作品，可以一次多选。',
        ui: win('云雀 · 用户留痕 · 选择作品', 7,
          tool('搜索作品 / 按监控库筛选', '搜索') + chips(['全部作品', '监控库', '已留痕']) +
          row('@美妆阿May · 23.4w 赞', '待留痕', '', 'y') +
          row('@穿搭日记 · 8.1w 赞', '待留痕', 'b', 'y') +
          row('@好物研究所 · 1.2w 赞', '已留痕', 'c', 'g')),
      },
      {
        title: '批量留痕', sub: '评论区先留一句', desc: '按话术模板批量留痕，内容随机组合，避免重复刷屏。',
        ui: win('云雀 · 用户留痕 · 批量留痕', 7,
          row('话术模板：同款我这边有，需要可以看一下主页', '模板 1') +
          row('今日已留痕 96 条', '进行中', 'b', 'y') +
          row('失败 0 条', '正常', 'c', 'g')),
      },
      {
        title: '留痕记录', sub: '留过的自动核对', desc: '每条留痕都有记录，重复的作品自动跳过，不重复留痕。',
        ui: win('云雀 · 用户留痕 · 留痕记录', 7,
          row('@美妆阿May · 已留痕 32 条', '完成', '', 'g') +
          row('@穿搭日记 · 已留痕 18 条', '完成', 'b', 'g') +
          row('@好物研究所 · 已跳过（留过）', '去重', 'c', 'y')),
      },
    ],
  },
  {
    key: 'support', label: '专业售后', short: '一对一指导、远程协助、版本更新、售后答疑，从安装到跑通都有人带。',
    eyebrow: '专业售后 · 买了有人管',
    h1: '不止给卡密，<br>还带你<em>跑出线索</em>',
    lead: '从下载安装、卡密激活到任务配置，客服一步步带你跑通；使用中遇到问题，随时找客服。',
    cards: [
      ['一对一指导', '从下载安装、卡密激活到任务配置，客服一步步带你走完整个流程。'],
      ['远程协助', '遇到卡点可以直接请客服远程看，或按你的截图定位问题。'],
      ['版本更新', '客户端版本持续迭代，已开通的时长内可直接升级到新版本。'],
      ['售后答疑', '使用中遇到问题，通过客服微信反馈，工作时间内尽快回复。'],
    ],
    faq: [
      ['电脑需要什么系统？', '提供 Windows 版桌面客户端，6.1.5 版本约 110 MB。下载后双击安装，按提示下一步即可。'],
      ['卡密怎么用？', '打开「云雀·获客工作台」登录后，在卡密激活处粘贴卡密并激活，对应时长立刻生效。'],
      ['付款后多久能拿到卡密？', '客服核对到账后确认，下单页面会自动弹出卡密；高峰期请稍等，急用可直接联系客服。'],
      ['Mac 能用吗？', '目前只提供 Windows 版，Mac 版还在排期中，开放会在官网公布。'],
    ],
  },
];

const NAV = [{ label: '首页', href: 'index.html', key: 'home' }]
  .concat(FEATURES.map((f) => ({ label: f.label, href: `feature-${f.key}.html`, key: f.key })));

const RAIL = [{ label: '首页', href: 'index.html', key: 'home' }, { label: '账号聚合', href: 'feature-other.html#accounts', key: 'accounts' }]
  .concat(FEATURES.map((f) => ({ label: f.label, href: `feature-${f.key}.html`, key: f.key })));

/* ---------------- 公共 CSS ---------------- */
const CSS = `
  :root {
    --bg: #ffffff; --bg-soft: #f6f9ff; --bg-tint: #eff6ff;
    --ink: #0f172a; --text: #334155; --muted: #64748b; --dim: #94a3b8;
    --line: #e6edf7; --blue: #2563eb; --blue-deep: #1d4ed8; --green: #059669;
    --grad: linear-gradient(100deg, #2563eb 0%, #4f46e5 55%, #7c3aed 100%);
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { margin: 0; background: #fff; color: var(--text); line-height: 1.65; overflow-x: hidden;
    font-family: system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; -webkit-font-smoothing: antialiased; }
  a { color: inherit; text-decoration: none; }
  img { max-width: 100%; display: block; }
  .wrap { width: min(1240px, calc(100% - 40px)); margin: 0 auto; }
  section { padding: clamp(52px, 6vw, 86px) 0; position: relative; }
  .sec-soft { background: var(--bg-soft); }
  .tag { display: inline-flex; align-items: center; gap: 7px; font-size: 12.5px; font-weight: 600; color: var(--blue);
    background: var(--bg-tint); border: 1px solid #dbeafe; padding: 5px 13px; border-radius: 999px; }
  .tag .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--blue); }

  /* 页头 */
  header { position: sticky; top: 0; z-index: 60; background: rgba(255, 255, 255, .9); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); border-bottom: 1px solid var(--line); }
  .nav { height: 64px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
  .logo { display: flex; align-items: center; gap: 9px; font-weight: 800; font-size: 18px; color: var(--ink); letter-spacing: .01em; flex: none; }
  .logo img { width: 42px; height: 32px; object-fit: contain; flex: none; margin-right: -2px; }
  .logo small { font-size: 11px; font-weight: 500; color: var(--dim); margin-left: 2px; letter-spacing: .08em; }
  .nav-links { display: flex; align-items: center; gap: 15px; font-size: 13px; color: var(--muted); white-space: nowrap; }
  .nav-links a:hover { color: var(--blue); }
  .nav-links a.on { color: var(--blue); font-weight: 700; }
  .nav-btn { border: 0; background: transparent; font: inherit; color: var(--muted); cursor: pointer; padding: 0; }
  .nav-btn:hover { color: var(--blue); }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer; white-space: nowrap;
    font-size: 14px; font-weight: 600; padding: 11px 22px; border-radius: 10px; transition: .18s; border: 0; }
  .btn-primary { background: var(--blue); color: #fff; box-shadow: 0 8px 22px rgba(37, 99, 235, .28); }
  .btn-primary:hover { background: var(--blue-deep); transform: translateY(-1px); }
  .btn-ghost { border: 1px solid #d6e2f3; background: #fff; color: var(--ink); }
  .btn-ghost:hover { border-color: var(--blue); color: var(--blue); }
  .btn-sm { padding: 8px 16px; font-size: 13px; }
  .btn-lg { padding: 13px 26px; font-size: 15px; }
  @media (max-width: 1000px) { .nav-links { display: none; } }

  /* 左侧锚点 */
  .rail { display: none; }
  @media (min-width: 1500px) {
    .rail { display: flex; flex-direction: column; gap: 2px; position: fixed; left: 16px; top: 108px; width: 112px; z-index: 40; }
    .rail-title { font-size: 10.5px; color: var(--dim); letter-spacing: .1em; margin: 0 0 6px 6px; }
    .rail a { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--muted); padding: 5px 6px; border-radius: 7px; line-height: 1.35; }
    .rail a i { width: 5px; height: 5px; border-radius: 50%; background: #cbd5e1; flex: none; }
    .rail a:hover { color: var(--blue); background: var(--bg-soft); }
    .rail a.on { color: var(--blue); font-weight: 700; }
    .rail a.on i { background: var(--blue); box-shadow: 0 0 0 3px rgba(37, 99, 235, .14); }
  }

  /* hero */
  .fhero { padding: 58px 0 52px; background: linear-gradient(180deg, #f3f8ff 0%, #ffffff 86%); overflow: hidden; }
  .fhero::before { content: ""; position: absolute; width: 440px; height: 440px; border-radius: 50%; background: rgba(59, 130, 246, .14); filter: blur(80px); top: -190px; left: -110px; pointer-events: none; }
  .crumb { display: flex; align-items: center; gap: 8px; font-size: 12.5px; color: var(--dim); margin-bottom: 18px; flex-wrap: wrap; }
  .crumb a:hover { color: var(--blue); }
  .fe-tag { display: inline-flex; align-items: center; font-size: 12.5px; font-weight: 600; color: var(--blue); background: var(--bg-tint); border: 1px solid #dbeafe; padding: 5px 13px; border-radius: 999px; }
  .fhero h1 { font-size: clamp(32px, 3.9vw, 54px); line-height: 1.16; margin: 18px 0 16px; color: var(--ink); letter-spacing: -.01em; }
  .fhero h1 em { font-style: normal; color: var(--blue); }
  .fhero .lead { font-size: 16.5px; color: var(--muted); max-width: 620px; margin: 0 0 28px; }
  .fhero-actions { display: flex; gap: 12px; flex-wrap: wrap; }

  /* 板块标题 */
  .sec-head { max-width: 780px; margin-bottom: 40px; }
  .sec-head.center { margin-left: auto; margin-right: auto; text-align: center; }
  .sec-head h2 { font-size: clamp(26px, 2.9vw, 38px); line-height: 1.25; margin: 14px 0 12px; color: var(--ink); letter-spacing: -.01em; }
  .sec-head h2 .em { color: var(--blue); }
  .sec-head p { color: var(--muted); margin: 0; font-size: 15.5px; }

  /* 步骤图文 */
  .showcase { display: flex; flex-direction: column; gap: clamp(42px, 5vw, 66px); }
  .show-row { display: grid; grid-template-columns: minmax(0, 1.08fr) minmax(0, .92fr); gap: clamp(26px, 4vw, 54px); align-items: center; scroll-margin-top: 90px; }
  .show-row.flip .show-img-col { order: 2; }
  .show-row.flip .show-text-col { order: 1; }
  .show-frame { position: relative; cursor: zoom-in; border-radius: 18px; padding: 14px; background: linear-gradient(180deg, #f8fbff, #eef4ff); border: 1px solid var(--line); transition: .2s; }
  .show-frame:hover { box-shadow: 0 24px 60px rgba(15, 23, 42, .12); transform: translateY(-2px); border-color: #bfdbfe; }
  .show-frame:focus-visible { outline: 3px solid rgba(37, 99, 235, .35); outline-offset: 3px; }
  .zoom-hint { position: absolute; right: 12px; bottom: 12px; font-size: 11px; font-weight: 600; color: #fff; background: rgba(15, 23, 42, .62); padding: 4px 9px; border-radius: 6px; letter-spacing: .03em; pointer-events: none; }
  .show-num { font-size: 13px; font-weight: 800; color: var(--blue); letter-spacing: .12em; }
  .show-text-col h3 { font-size: clamp(23px, 2.4vw, 30px); margin: 6px 0 6px; color: var(--ink); line-height: 1.25; }
  .show-lead { margin: 0 0 12px; font-size: 16px; font-weight: 700; color: var(--blue); }
  .show-text-col .desc { margin: 0; font-size: 14.5px; color: var(--muted); line-height: 1.9; }
  @media (max-width: 860px) {
    .show-row, .show-row.flip { grid-template-columns: 1fr; }
    .show-row.flip .show-img-col, .show-row.flip .show-text-col { order: 0; }
  }

  /* 卡片 */
  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 18px; }
  .card { background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 22px 20px; transition: .2s; }
  .card:hover { border-color: #bfdbfe; box-shadow: 0 14px 36px rgba(37, 99, 235, .10); transform: translateY(-3px); }
  .card h3 { font-size: 16.5px; margin: 0 0 8px; color: var(--ink); }
  .card p { margin: 0; font-size: 13.8px; color: var(--muted); line-height: 1.8; }

  /* 更多功能 */
  .xgrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
  .xcard { display: block; background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 20px; transition: .2s; }
  .xcard:hover { border-color: #bfdbfe; box-shadow: 0 14px 36px rgba(37, 99, 235, .10); transform: translateY(-2px); }
  .xcard h3 { margin: 0 0 6px; font-size: 16px; color: var(--ink); }
  .xcard p { margin: 0 0 10px; font-size: 13.5px; color: var(--muted); line-height: 1.75; }
  .xcard .more { font-size: 13px; font-weight: 700; color: var(--blue); }

  /* FAQ */
  .faq { max-width: 860px; margin: 0 auto; display: flex; flex-direction: column; gap: 10px; }
  .qa { background: #fff; border: 1px solid var(--line); border-radius: 14px; padding: 0 20px; }
  .qa summary { list-style: none; cursor: pointer; padding: 16px 0; font-size: 15px; font-weight: 600; color: var(--ink); display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .qa summary::-webkit-details-marker { display: none; }
  .qa summary::after { content: "+"; flex: none; width: 24px; height: 24px; border-radius: 50%; background: var(--bg-tint); color: var(--blue); display: grid; place-items: center; font-weight: 700; font-size: 15px; line-height: 1; }
  .qa[open] summary::after { content: "−"; background: var(--blue); color: #fff; }
  .qa p { margin: 0 0 18px; font-size: 14px; color: var(--muted); line-height: 1.9; }

  /* CTA */
  .cta2 { background: linear-gradient(135deg, #1d4ed8, #2563eb 55%, #4f46e5); color: #fff; text-align: center; }
  .cta2 h2 { font-size: clamp(24px, 2.9vw, 36px); margin: 0 0 12px; line-height: 1.3; }
  .cta2 p { margin: 0 0 24px; color: rgba(255, 255, 255, .84); font-size: 15px; }
  .cta2 .btn-primary { background: #fff; color: var(--blue); box-shadow: 0 12px 30px rgba(2, 6, 23, .25); }
  .cta2 .btn-primary:hover { background: #f1f5f9; }
  .cta2 .btn-ghost { background: transparent; border-color: rgba(255, 255, 255, .45); color: #fff; }
  .cta2 .btn-ghost:hover { border-color: #fff; color: #fff; }

  /* 页脚 */
  footer { border-top: 1px solid var(--line); background: #fff; }
  .foot { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding: 22px 0; font-size: 13px; color: var(--muted); }
  .foot-links { display: flex; gap: 18px; flex-wrap: wrap; align-items: center; }
  .foot-links a:hover, .foot-links button:hover { color: var(--blue); }

  /* 客服弹窗 */
  .modal-mask { position: fixed; inset: 0; background: rgba(15, 23, 42, .58); -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px); z-index: 200; display: none; align-items: center; justify-content: center; padding: 20px; }
  .modal-mask.open { display: flex; }
  .modal-card { background: #fff; border-radius: 20px; padding: 28px 24px 24px; width: min(400px, 100%); box-shadow: 0 30px 80px rgba(2, 6, 23, .35); position: relative; text-align: center; }
  .modal-close { position: absolute; top: 12px; right: 12px; border: 0; background: #f1f5f9; width: 32px; height: 32px; border-radius: 50%; font-size: 15px; cursor: pointer; color: var(--muted); line-height: 1; }
  .modal-close:hover { background: #e2e8f0; color: var(--ink); }
  .modal-card h3 { margin: 0 0 6px; font-size: 20px; color: var(--ink); }
  .modal-card p { margin: 0 0 16px; font-size: 13.5px; color: var(--muted); }
  .qr-frame { width: 216px; margin: 0 auto; padding: 12px; background: #fff; border: 1px solid #e2e8f0; border-radius: 18px; box-shadow: 0 18px 44px rgba(15, 23, 42, .10); }
  .qr-frame img { width: 100%; height: auto; aspect-ratio: 1 / 1; object-fit: contain; border-radius: 10px; display: block; }
  .qr-tip { margin-top: 14px; font-size: 12.5px; color: var(--dim); line-height: 1.7; }

  /* 点击放大弹层 */
  .zoom-mask { position: fixed; inset: 0; z-index: 300; background: rgba(15, 23, 42, .78); -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); display: none; align-items: center; justify-content: center; padding: 24px; overflow: auto; }
  .zoom-mask.open { display: flex; }
  .zoom-inner { width: min(880px, 100%); background: #fff; border-radius: 20px; padding: 18px; box-shadow: 0 30px 90px rgba(2, 6, 23, .5); }
  .zoom-inner .appwin { font-size: 17px; box-shadow: none; border-radius: .7em; }
  .zoom-cap { margin: 12px 4px 2px; font-size: 13px; color: var(--muted); text-align: center; }
  .zoom-close { position: fixed; top: 16px; right: 20px; width: 38px; height: 38px; border-radius: 50%; border: 0; background: rgba(255, 255, 255, .18); color: #fff; font-size: 17px; cursor: pointer; line-height: 1; }
  .zoom-close:hover { background: rgba(255, 255, 255, .3); }

  /* 界面仿真窗口（em 基准，放大时只改 font-size） */
  .appwin { font-size: 12px; background: #fff; border: 1px solid var(--line); border-radius: 1.1em; overflow: hidden; box-shadow: 0 1.4em 3.4em rgba(15, 23, 42, .10); color: var(--muted); text-align: left; }
  .aw-bar { display: flex; align-items: center; gap: .42em; padding: .62em .9em; background: #f8fafc; border-bottom: 1px solid var(--line); }
  .aw-bar i { width: .62em; height: .62em; border-radius: 50%; background: #fda4af; }
  .aw-bar i:nth-child(2) { background: #fcd34d; }
  .aw-bar i:nth-child(3) { background: #86efac; }
  .aw-bar span { margin-left: .5em; font-size: .9em; color: var(--dim); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .aw-body { display: flex; min-height: 15em; }
  .aw-side { width: 7.6em; flex: none; background: #f8fafc; border-right: 1px solid var(--line); padding: .8em .6em; display: flex; flex-direction: column; gap: .28em; }
  .aw-side b { font-size: .86em; font-weight: 500; color: var(--muted); padding: .38em .55em; border-radius: .5em; white-space: nowrap; }
  .aw-side b.on { background: #dbeafe; color: var(--blue); font-weight: 700; }
  .aw-main { flex: 1; min-width: 0; padding: .92em; display: flex; flex-direction: column; gap: .55em; }
  .aw-tool { display: flex; gap: .5em; align-items: center; }
  .aw-tool .inp { flex: 1; height: 2em; border: 1px solid var(--line); border-radius: .5em; background: #fff; font-size: .86em; color: var(--dim); display: flex; align-items: center; padding: 0 .7em; min-width: 0; white-space: nowrap; overflow: hidden; }
  .aw-tool .btn2 { height: 2.3em; padding: 0 .85em; border-radius: .5em; background: var(--blue); color: #fff; font-size: .86em; font-weight: 600; display: flex; align-items: center; flex: none; }
  .aw-row { display: flex; align-items: center; gap: .55em; padding: .48em .62em; border: 1px solid #eef2f7; border-radius: .66em; background: #fff; font-size: .9em; color: #334155; }
  .aw-row .av { width: 1.3em; height: 1.3em; border-radius: 50%; background: linear-gradient(135deg, #93c5fd, #2563eb); flex: none; }
  .aw-row .av.b { background: linear-gradient(135deg, #c4b5fd, #7c3aed); }
  .aw-row .av.c { background: linear-gradient(135deg, #6ee7b7, #059669); }
  .aw-row .txt { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .aw-row .pill { font-size: .78em; padding: .1em .55em; border-radius: 99em; background: #eff6ff; color: var(--blue); border: 1px solid #dbeafe; flex: none; white-space: nowrap; }
  .aw-row .pill.g { background: #ecfdf5; color: var(--green); border-color: #d1fae5; }
  .aw-row .pill.y { background: #fffbeb; color: #d97706; border-color: #fde68a; }
  .aw-kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: .5em; }
  .aw-kpi { border: 1px solid #eef2f7; border-radius: .66em; padding: .5em .66em; min-width: 0; }
  .aw-kpi em { font-style: normal; font-size: .78em; color: var(--dim); display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .aw-kpi b { font-size: 1.16em; color: var(--ink); display: block; }
  .aw-chips { display: flex; flex-wrap: wrap; gap: .4em; }
  .aw-chip { font-size: .82em; padding: .18em .66em; border-radius: 99em; background: #f1f5f9; color: var(--muted); white-space: nowrap; }
  .aw-chip.on { background: var(--blue); color: #fff; }
  .aw-table { width: 100%; border-collapse: collapse; font-size: .86em; }
  .aw-table th { text-align: left; color: var(--dim); font-weight: 600; padding: .3em .5em; border-bottom: 1px solid #eef2f7; white-space: nowrap; }
  .aw-table td { padding: .45em .5em; border-bottom: 1px solid #f4f7fb; color: #334155; }
  .aw-chat { display: flex; gap: .8em; min-height: 15em; }
  .aw-conv { width: 8.4em; flex: none; border-right: 1px solid var(--line); padding-right: .6em; display: flex; flex-direction: column; gap: .3em; }
  .aw-crow { display: flex; align-items: center; gap: .4em; font-size: .82em; padding: .35em .4em; border-radius: .5em; color: var(--muted); white-space: nowrap; overflow: hidden; }
  .aw-crow.on { background: #eff6ff; color: var(--blue); font-weight: 700; }
  .aw-crow .av { width: 1.1em; height: 1.1em; border-radius: 50%; background: linear-gradient(135deg, #93c5fd, #2563eb); flex: none; }
  .aw-crow .av.b { background: linear-gradient(135deg, #c4b5fd, #7c3aed); }
  .aw-crow .av.c { background: linear-gradient(135deg, #6ee7b7, #059669); }
  .aw-msg { flex: 1; display: flex; flex-direction: column; gap: .5em; justify-content: flex-end; }
  .aw-bubble { max-width: 82%; font-size: .86em; padding: .5em .72em; border-radius: .9em; background: #f1f5f9; color: #334155; line-height: 1.5; }
  .aw-bubble.me { align-self: flex-end; background: var(--blue); color: #fff; }
  @media (max-width: 560px) { .aw-side { display: none; } .zoom-inner .appwin { font-size: 11px; } }
`;

/* ---------------- 模板片段 ---------------- */
function headerHtml(activeKey) {
  const links = NAV.map((n) => `<a href="${n.href}" data-keep-sc${n.key === activeKey ? ' class="on"' : ''}>${n.label}</a>`).join('\n      ');
  return `<header>
  <div class="wrap nav">
    <a class="logo" href="index.html" data-keep-sc>
      <img src="${LOGO}" alt="云雀 logo">
      云雀 <small>YUNQUE</small>
    </a>
    <nav class="nav-links">
      ${links}
      <button type="button" class="nav-btn" data-open-wechat>联系客服</button>
    </nav>
    <a class="btn btn-primary btn-sm" href="shop.html" data-keep-sc>自助下单</a>
  </div>
</header>`;
}
function railHtml(activeKey) {
  return `<aside class="rail" aria-label="功能导航">
  <div class="rail-title">功能导航</div>
  ${RAIL.map((n) => `<a href="${n.href}" data-keep-sc${n.key === activeKey ? ' class="on"' : ''}><i></i>${n.label}</a>`).join('\n  ')}
</aside>`;
}
function footerHtml() {
  return `<footer>
  <div class="wrap foot">
    <span>© 2026 云雀 · 抖音智能获客系统 · 本软件仅供合法营销用途</span>
    <div class="foot-links">
      <a href="index.html" data-keep-sc>首页</a>
      <a href="shop.html" data-keep-sc>自助下单</a>
      <a href="download.html" data-keep-sc>Windows 版</a>
      <button type="button" class="nav-btn" data-open-wechat>联系客服</button>
    </div>
  </div>
</footer>`;
}
function modalHtml() {
  return `<div class="modal-mask" id="wechatModal" aria-hidden="true">
  <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="wechatModalTitle">
    <button type="button" class="modal-close" data-close-modal aria-label="关闭">✕</button>
    <h3 id="wechatModalTitle">添加客服微信</h3>
    <p>扫码或长按识别二维码，备注「云雀」</p>
    <div class="qr-frame"><img id="modalQr" src="${QR}" alt="客服微信二维码"></div>
    <div class="qr-tip">开通账号 · Windows 版 · 使用答疑<br>付款遇到问题也可以直接问客服</div>
  </div>
</div>
<div class="zoom-mask" id="zoomMask" aria-hidden="true">
  <button class="zoom-close" id="zoomClose" aria-label="关闭放大">✕</button>
  <div class="zoom-inner" id="zoomInner"></div>
</div>`;
}
const SCRIPT = `
(function () {
  'use strict';
  function sharecode() { try { return new URLSearchParams(window.location.search).get('sharecode') || ''; } catch (e) { return ''; } }
  var sc = sharecode();
  if (sc) {
    document.querySelectorAll('a[data-keep-sc]').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (href.indexOf('http') === 0 || href.indexOf('#') === 0) return;
      var hash = '';
      var hi = href.indexOf('#');
      if (hi > -1) { hash = href.slice(hi); href = href.slice(0, hi); }
      a.setAttribute('href', href + (href.indexOf('?') === -1 ? '?' : '&') + 'sharecode=' + encodeURIComponent(sc) + hash);
    });
  }

  /* 客服二维码弹窗 */
  var modal = document.getElementById('wechatModal');
  function openWechat() {
    if (!modal) return;
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeWechat() {
    if (!modal) return;
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-open-wechat]')) { e.preventDefault(); openWechat(); return; }
    if (e.target.closest('[data-close-modal]')) { closeWechat(); return; }
    if (e.target === modal) closeWechat();
  });

  /* 点击放大 */
  var zoomMask = document.getElementById('zoomMask');
  var zoomInner = document.getElementById('zoomInner');
  function openZoom(frame) {
    var w = frame.querySelector('.appwin');
    if (!w || !zoomInner || !zoomMask) return;
    var title = frame.getAttribute('data-title') || '';
    zoomInner.innerHTML = '';
    zoomInner.appendChild(w.cloneNode(true));
    if (title) {
      var cap = document.createElement('div');
      cap.className = 'zoom-cap';
      cap.textContent = title;
      zoomInner.appendChild(cap);
    }
    zoomMask.classList.add('open'); zoomMask.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeZoom() {
    if (!zoomMask) return;
    zoomMask.classList.remove('open'); zoomMask.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  document.addEventListener('click', function (e) {
    var f = e.target.closest('[data-zoom]');
    if (f) { openZoom(f); return; }
    if (e.target.closest('#zoomClose') || e.target === zoomMask) closeZoom();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeZoom(); closeWechat(); }
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute('data-zoom')) {
      e.preventDefault(); openZoom(document.activeElement);
    }
  });

  /* 左侧锚点高亮 */
  var railLinks = Array.prototype.slice.call(document.querySelectorAll('.rail a'));
  var rows = Array.prototype.slice.call(document.querySelectorAll('.show-row[id]'));
  if (railLinks.length && rows.length && 'IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        railLinks.forEach(function (a) { a.classList.remove('on'); });
        var cur = document.querySelector('.rail a[data-row="' + id + '"]');
        if (cur) cur.classList.add('on');
      });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
    rows.forEach(function (r) { obs.observe(r); });
  }
})();
`;

/* ---------------- 组装页面 ---------------- */
function buildPage(f) {
  const showcase = f.steps ? `
  <section class="showsec" id="screenshots">
    <div class="wrap">
      <div class="sec-head center">
        <span class="tag"><span class="dot"></span> 界面预览</span>
        <h2>${f.label}<span class="em"> · 界面示意</span></h2>
        <p>按软件里的真实顺序画的界面示意 · 点击任意一张可放大查看</p>
      </div>
      <div class="showcase">
${f.steps.map((s, i) => `        <div class="show-row${i % 2 ? ' flip' : ''}" id="row-${i + 1}">
          <div class="show-img-col">
            <div class="show-frame" data-zoom data-title="${pad(i + 1)} · ${s.title}" role="button" tabindex="0" aria-label="放大查看 ${s.title}">
              ${s.ui}
              <span class="zoom-hint">点击放大</span>
            </div>
          </div>
          <div class="show-text-col">
            <div class="show-num">${pad(i + 1)}</div>
            <h3>${s.title}</h3>
            <p class="show-lead">${s.sub}</p>
            <p class="desc">${s.desc}</p>
          </div>
        </div>`).join('\n')}
      </div>
    </div>
  </section>` : '';

  const cards = f.cards ? `
  <section class="${f.steps ? 'sec-soft' : ''}" id="cards">
    <div class="wrap">
      <div class="sec-head${f.steps ? '' : ' center'}">
        <span class="tag"><span class="dot"></span> 功能一览</span>
        <h2>${f.key === 'support' ? '买完有人带，<span class="em">问题有人管</span>' : '一次配好，<span class="em">长期能用</span>'}</h2>
        ${f.key === 'support' ? '' : '<p>下面这些都和获客任务分开配置，互不打扰。</p>'}
      </div>
      <div class="cards">
${f.cards.map(([t, d]) => `        <div class="card"${t === '账号聚合' ? ' id="accounts"' : ''}><h3>${t}</h3><p>${d}</p></div>`).join('\n')}
      </div>
    </div>
  </section>` : '';

  const faq = f.faq ? `
  <section id="faq">
    <div class="wrap">
      <div class="sec-head center">
        <span class="tag"><span class="dot"></span> 常见问题</span>
        <h2>先看这几条，<span class="em">省得再问</span></h2>
      </div>
      <div class="faq">
${f.faq.map(([q, a], i) => `        <details class="qa"${i === 0 ? ' open' : ''}>
          <summary>${i + 1}. ${q}</summary>
          <p>${a}</p>
        </details>`).join('\n')}
      </div>
    </div>
  </section>` : '';

  const others = FEATURES.filter((x) => x.key !== f.key).slice(0, 4);
  const xsec = `
  <section class="sec-soft" id="more">
    <div class="wrap">
      <div class="sec-head">
        <span class="tag"><span class="dot"></span> 更多功能</span>
        <h2>${f.label}只是其中一块，<span class="em">全链路都在云雀</span></h2>
      </div>
      <div class="xgrid">
${others.map((o) => `        <a class="xcard" href="feature-${o.key}.html" data-keep-sc><h3>${o.label}</h3><p>${o.short}</p><span class="more">查看详情 →</span></a>`).join('\n')}
      </div>
    </div>
  </section>`;

  // 同页锚点高亮：把当前页 rail 链接额外挂上 data-row 供滚动高亮使用（导航本身仍是跳到页面顶部）
  const rail = railHtml(f.key).replace(`href="feature-${f.key}.html"`, `href="#top" data-row="row-1"`);

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${f.label} · 云雀获客官网</title>
<link rel="icon" type="image/png" href="${LOGO}">
<meta name="description" content="云雀 · ${f.label}：${f.short}">
<script async src="https://cdn.jsdelivr.net/npm/@tencent-ai/workbuddy-analytics@latest/lib/analytics.global.js"></script>
<style>${CSS}${WX.CSS}</style>
</head>
<body>
${headerHtml(f.key)}
${rail}
<main id="top">
  <section class="fhero">
    <div class="wrap">
      <div class="crumb"><a href="index.html" data-keep-sc>首页</a><span>/</span><span>功能详情</span><span>/</span><span>${f.label}</span></div>
      <div class="fe-tag">${f.eyebrow}</div>
      <h1>${f.h1}</h1>
      <p class="lead">${f.lead}</p>
      <div class="fhero-actions">
        <button type="button" class="btn btn-primary btn-lg" data-open-wechat>微信咨询 · 立即开通</button>
        <a class="btn btn-ghost btn-lg" href="shop.html" data-keep-sc>自助下单</a>
      </div>
    </div>
  </section>
${showcase}
${cards}
${faq}
${xsec}
  <section class="cta2">
    <div class="wrap">
      <h2>${f.label}跑起来，明天就开始自动获客</h2>
      <p>加微信获取 Windows 版 + 卡密，一对一帮你部署到能出线索</p>
      <div class="fhero-actions" style="justify-content:center;">
        <button type="button" class="btn btn-primary btn-lg" data-open-wechat>添加微信 · 立即开通</button>
        <a class="btn btn-ghost btn-lg" href="index.html" data-keep-sc>返回首页</a>
      </div>
    </div>
  </section>
</main>
${footerHtml()}
${modalHtml()}
${WX.HTML}
<script>${SCRIPT}</script>
<script>${WX.JS}</script>
</body>
</html>
`;
}

/* ---------------- 输出 ---------------- */
let written = 0;
for (const f of FEATURES) {
  const html = buildPage(f);
  const file = path.join(ROOT, `feature-${f.key}.html`);
  fs.writeFileSync(file, html, 'utf8');
  written++;
  console.log('written', `feature-${f.key}.html`, html.length, 'chars');
}
console.log('done:', written, 'feature pages');
