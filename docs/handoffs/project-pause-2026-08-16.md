# 横眉·鲁迅文化数字展馆暂停交接

> 暂停日期：2026-08-16
>
> 项目状态：稳定版已发布，后续美化原型已独立归档
>
> 线上地址：<https://hengmei-luxun.vercel.app>
>
> GitHub Release：<https://github.com/862OvO/hengmei-luxun/releases/tag/v1.0.0>

## 一、稳定版状态

- 稳定标签：`v1.0.0`
- 稳定基线：`3d588a94e35713176946c67fb9bc97eb6f4c0981`
- 稳定版发布文档提交：`34dd075efe7c25a9cd4ad07d311b6dd747bd53e4`
- 生产分支：`main`
- Vercel 生产部署与线上验收均已通过。
- 首页、搜索、登录、收藏和管理员入口已在线确认无误。

`v1.0.0` 是可长期回退的生产基线。恢复美化工作时，不应直接覆盖该标签或在未经独立验收的情况下修改生产页面。

## 二、暂停时的后续设计资料

归档分支：

```text
archive/literary-darkroom-wip-2026-08-16
```

该分支保存：

- `docs/luxun-art-direction-redesign-plan-2026-08-01.md`：艺术方向 V2、参考分析与 AI 协作方案；
- `docs/reference-designs/`：六个文化机构与实验档案网站的参考截图；
- `prototypes/literary-darkroom-home/`：文学暗房首页的 Vite/React 原型；
- 原型真实素材、源码、锁文件、Sites 配置、QA 记录和桌面/手机验收截图。

未归档的可再生内容：

- `node_modules/`；
- `dist/`；
- Vite 缓存与运行日志。

## 三、原型当前状态

- 视觉方向：文学暗房 × 动态印刷机；
- 实现范围：首页沉浸式开篇、年代节点和代表作品入口；
- 技术栈：Vite、React；
- 已保存 1487、2037、390 和 375 宽度的视觉验收截图；
- 素材位于 `prototypes/literary-darkroom-home/public/assets/`；
- 2026-08-16 暂停前重新执行 Vite 生产构建，结果通过；
- Sites worker 测试 `4/4` 通过；
- 正式站点功能尚未迁入该原型；
- 原型没有合并到 `main`，也不属于当前 Vercel 生产入口。

## 四、恢复工作的第一步

恢复项目时，先切换到归档分支并重新安装依赖：

```powershell
git switch archive/literary-darkroom-wip-2026-08-16
cd prototypes/literary-darkroom-home
npm ci
npm run build
npm run test:sites
```

然后阅读：

1. 本交接文档；
2. `docs/luxun-art-direction-redesign-plan-2026-08-01.md`；
3. `prototypes/literary-darkroom-home/AGENTS.md`；
4. `prototypes/literary-darkroom-home/design-qa.md`。

下一轮不要立即重做全站。先审查首页原型的桌面端、手机端、动效、性能和史料授权，再决定是否建立 `design/literary-darkroom-v1.1` 分支进行正式迁移。

## 五、恢复后的建议顺序

1. 重新运行原型并完成四视口截图；
2. 核对全部历史影像和合成素材的来源与授权；
3. 修复原型中仍存在的视觉与响应式问题；
4. 只迁移首页，同时保留搜索、登录、收藏与管理员入口；
5. 本地 Playwright 验收通过后，再讨论是否合并到生产分支；
6. 首页稳定后，才按展馆板块逐页迁移。

## 六、禁止事项

- 不移动或重写 `v1.0.0` 标签；
- 不把原型依赖、构建产物或缓存提交到仓库；
- 不直接用原型覆盖稳定版首页；
- 不在来源和授权未核验时把参考网站素材用于生产；
- 不在未完成桌面端与手机端验收时推送到 `main`。
