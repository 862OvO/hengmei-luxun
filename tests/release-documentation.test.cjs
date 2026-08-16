const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const readme = fs.readFileSync(
    path.join(root, "README.md"),
    "utf8"
);
const releaseNotes = fs.readFileSync(
    path.join(
        root,
        "docs",
        "releases",
        "v1.0.0.md"
    ),
    "utf8"
);

test(
    "README 记录稳定版本、线上地址和原型边界",
    () => {
        assert.match(readme, /v1\.0\.0/);
        assert.match(readme, /3d588a9/);
        assert.match(
            readme,
            /https:\/\/hengmei-luxun\.vercel\.app/
        );
        assert.match(
            readme,
            /prototypes\/.*不直接覆盖 `main` 稳定版/s
        );
    }
);

test(
    "README 提供稳定版和原型的独立验收命令",
    () => {
        assert.match(
            readme,
            /node scripts\/project-audit\.cjs\n/
        );
        assert.match(
            readme,
            /node scripts\/project-audit\.cjs --include-prototypes/
        );
    }
);

test(
    "v1.0.0 发布说明记录内容规模和验收结果",
    () => {
        assert.match(
            releaseNotes,
            /6 部代表作品、6 篇原创作品赏析和 18 份历史影像档案/
        );
        assert.match(
            releaseNotes,
            /自动化测试：`151\/151` 通过/
        );
        assert.match(
            releaseNotes,
            /Vercel 生产部署成功/
        );
    }
);
