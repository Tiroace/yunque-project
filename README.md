# 云雀获客官网 · 项目交付包

> 本仓库把 2026-12-25 ～ 2026-12-26 这次对话里「云雀获客官网」从 0 到上线的全部东西交出来：
> **改了什么、工作流是什么、用了哪些账号与权限、源码在哪、怎么继续改**。

## 线上地址

| 用途 | 地址 |
|---|---|
| 主站（WorkBuddy 托管，功能全在这） | https://yunque-07079.app.workbuddy.host/?sharecode=POIAKE35VJ |
| 干净入口（GitHub Pages，不含 workbuddy 字样） | https://tiroace.github.io/yunque/ |
| 订单管理页（需要管理密钥，密钥不在本仓库） | https://yunque-07079.app.workbuddy.host/admin.html?sharecode=POIAKE35VJ |

## 这是什么产品

**云雀 · 抖音全自动获客系统**：评论区获客、直播间获客、粉丝群获客、采集主播粉丝，线索自动入库并私信触达。
当前首屏广告语：**装一个云雀，抖音上的客户自动找上门。**

## 仓库结构

```
README.md                    本文件
docs/
  01-对话与交付记录.md        按时间线：你提了什么 → 我做了什么 → 结果
  02-改了什么-变更清单.md      最终状态清单：页面 / 数据库 / 接口 / 价格 / 文案 / 已撤回项
  03-工作流.md                架构图 + 日常修改、发布、验证的完整 SOP
  04-云数据库与接口.md         4 张表、9 个 RPC、状态机、安全模型
  05-权限与账号.md             用过哪些账号/权限/密钥，哪些没碰，哪些已脱敏
site/                        官网源码（当前线上版本，yunque-v2 目录）
  index.html                 首页（首屏、五步上手、对比、四路获客、演示、线索、流程、其他功能、未开放、FAQ、预约表单、客服微信）
  shop.html                  自助下单（试用卡免费领 / 7 天卡 ¥198 / 月卡 ¥498）
  download.html              Windows 版下载（跳蓝奏云）
  feature-*.html             8 个功能二级页（由 tools/build-features.cjs 生成）
  admin.html                 订单管理页（输入管理密钥后使用）
  tools/build-features.cjs   二级页生成器（改 FEATURES 数据后重新生成）
  tools/wx-widget.cjs        全站悬浮客服组件（CSS/HTML/JS 共用模块）
  assets/                    logo、收款码、客服二维码（小图/大图）
archive/visual-builder.html  同一次对话里的早期产物：单文件可视化拖拽搭建器
```

## 本仓库**没有**放的东西（出于安全，刻意排除）

- 云数据库管理员密钥（存在云库 `app_settings.admin_key`，不在任何前端文件里）
- 卡密池明文（500 张卡密只存在云数据库 `cards` 表；本地导出的 `data/cards.json`、`data/seed-sql.json` 未上传）
- GitHub / WorkBuddy 的登录凭据、Cloud 内部资源 ID
- 原始微信二维码截图（带微信昵称与地区，仅使用裁剪后的方形二维码）

## 快速开始（改内容）

1. 改文案/样式：直接编辑 `site/index.html`、`site/shop.html` 等。
2. 改功能二级页：编辑 `site/tools/build-features.cjs` 里的 `FEATURES` 数据，运行 `node site/tools/build-features.cjs` 重新生成 8 个 `site/feature-*.html`。
3. 改悬浮客服：编辑 `site/tools/wx-widget.cjs`（二级页重新生成即生效；`index / shop / download` 三页里是已注入的副本，需要同步替换或重新注入）。
4. 上线：用 WorkBuddy 的发布能力把 `site/` 重新发布到应用 `wbapp_Lv1hBsElFDrpEJOpuyb9eM`（详见 `docs/03-工作流.md`）。
5. 详细规则、数据库、权限：看 `docs/` 下对应文档。
