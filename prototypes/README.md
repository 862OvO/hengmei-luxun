# 设计原型区

`prototypes/` 用于保存稳定版之后继续美化网站的独立实验项目，不属于当前生产站点的部署入口。

## 当前原型

### `literary-darkroom-home`

- 方向：鲁迅文化数字展馆“文学暗房”首页。
- 技术：Vite、React。
- 状态：源码、公开素材、构建产物和视觉验收截图均已保留，可作为下一轮美化工作的起点。
- 隔离原则：原型中的改动不会自动进入根目录稳定版；确认设计方向并完成单独验收后，再选择性迁移。

原型首页使用 Vite 根路径：

- `/assets/lu-xun-seal-1915.jpg` 对应 `literary-darkroom-home/public/assets/lu-xun-seal-1915.jpg`。
- `/src/main.jsx` 对应 `literary-darkroom-home/src/main.jsx`。

这两个引用属于原型自身，并非稳定版根目录的缺失资源。

## 验收命令

稳定版验收默认保留但跳过实验原型：

```powershell
node scripts/project-audit.cjs
```

需要继续设计原型时，可将其一并纳入本地资源检查：

```powershell
node scripts/project-audit.cjs --include-prototypes
```

## 后续美化约定

1. 在原型目录内独立迭代，不直接覆盖稳定版页面。
2. 保留素材来源、授权信息、桌面端与手机端验收截图。
3. 原型达到可迁移状态后，先列出与稳定版的差异，再分模块迁移和验收。
4. 不提交 `node_modules/`；依赖应通过锁文件重新安装。
