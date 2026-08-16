import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentFile = fileURLToPath(import.meta.url);
const projectRoot = path.resolve(
    path.dirname(currentFile),
    ".."
);
const servicePath = path.join(
    projectRoot,
    "assets",
    "js",
    "search-service.js"
);

const serviceSource = (
    await fs.readFile(servicePath, "utf8")
).replace(
    /^import\s*\{[\s\S]*?\}\s*from\s*"\.\/content-service\.js";\s*/,
    [
        "const getContentDetailUrl = () => '';",
        "const getContentTypeLabel = (value) => value;",
        "const loadAllPublishedContents = async () => ({",
        "    data: [],",
        "    usedFallback: false,",
        "    sources: []",
        "});"
    ].join("\n")
);

const serviceModule = await import(
    `data:text/javascript;base64,${Buffer
        .from(serviceSource)
        .toString("base64")}`
);

const { searchRecords } = serviceModule;

function createRecord(overrides = {}) {
    return {
        id: "article-1",
        content_type: "articles",
        slug: "kuangren-analysis",
        title: "《狂人日记》作品赏析",
        summary: "从文本细读进入作品。",
        body: "",
        metadata: {},
        updated_at: "2026-08-15T00:00:00Z",
        ...overrides
    };
}

test(
    "搜索摘要移除 Markdown 标记与链接地址",
    () => {
        const [result] = searchRecords(
            [
                createRecord({
                    summary: "",
                    body: [
                        "## 作品导读",
                        "",
                        "从[作品档案](detail.html?type=articles&id=kuangren)重新进入文本。",
                        "",
                        "> 追问谁有资格定义正常。"
                    ].join("\n")
                })
            ],
            "作品导读"
        );

        assert.match(result.snippet, /作品导读/);
        assert.match(result.snippet, /作品档案/);
        assert.doesNotMatch(
            result.snippet,
            /##|\]\(|detail\.html|type=articles/
        );
    }
);

test(
    "仅命中机器字段时回退到可读摘要",
    () => {
        const [result] = searchRecords(
            [
                createRecord({
                    metadata: {
                        related_links: [
                            {
                                label: "作品档案",
                                url: "detail.html?type=articles&id=kuangren"
                            }
                        ]
                    }
                })
            ],
            "type=articles"
        );

        assert.equal(
            result.snippet,
            "从文本细读进入作品。"
        );
        assert.doesNotMatch(
            result.snippet,
            /detail\.html|type=articles|https?:\/\//
        );
    }
);

test(
    "可读元数据仍可作为摘要来源",
    () => {
        const [result] = searchRecords(
            [
                createRecord({
                    summary: "",
                    metadata: {
                        themes: [
                            "伦理结构",
                            "启蒙叙事"
                        ],
                        source_url:
                            "https://example.com/archive"
                    }
                })
            ],
            "伦理结构"
        );

        assert.match(
            result.snippet,
            /伦理结构/
        );
        assert.doesNotMatch(
            result.snippet,
            /https?:\/\//
        );
    }
);
