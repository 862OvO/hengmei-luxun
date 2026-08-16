const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const auditScript = path.join(
    root,
    "scripts",
    "project-audit.cjs"
);

function runAudit(argumentsList = []) {
    return spawnSync(
        process.execPath,
        [auditScript, ...argumentsList],
        {
            cwd: root,
            encoding: "utf8"
        }
    );
}

test(
    "稳定版验收默认保留但跳过实验原型",
    () => {
        const result = runAudit();

        assert.equal(
            result.status,
            0,
            result.stdout + result.stderr
        );
        assert.match(
            result.stdout,
            /验收范围：稳定版（prototypes\/ 按设计档案保留）/
        );
        assert.match(
            result.stdout,
            /自动验收通过/
        );
    }
);

test(
    "可选模式按各原型根目录解析 Vite 资源",
    () => {
        const result = runAudit([
            "--include-prototypes"
        ]);

        assert.equal(
            result.status,
            0,
            result.stdout + result.stderr
        );
        assert.match(
            result.stdout,
            /验收范围：稳定版 \+ prototypes\/ 实验原型/
        );
        assert.doesNotMatch(
            result.stdout,
            /本地资源不存在：prototypes\//
        );
    }
);

test(
    "原型区记录稳定版隔离与后续迁移约定",
    () => {
        const readme = fs.readFileSync(
            path.join(
                root,
                "prototypes",
                "README.md"
            ),
            "utf8"
        );

        assert.match(
            readme,
            /不属于当前生产站点的部署入口/
        );
        assert.match(
            readme,
            /--include-prototypes/
        );
        assert.match(
            readme,
            /分模块迁移和验收/
        );
    }
);
