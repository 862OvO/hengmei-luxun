const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "concept-home.html"), "utf8");
const stableHome = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "assets/css/concept-home.css"), "utf8");
const js = fs.readFileSync(path.join(root, "assets/js/concept-home.js"), "utf8");

test("概念首页与现行首页保持物理隔离", () => {
    assert.match(html, /assets\/css\/concept-home\.css/);
    assert.match(html, /assets\/js\/concept-home\.js/);
    assert.doesNotMatch(html, /assets\/css\/home\.css/);
    assert.doesNotMatch(stableHome, /concept-home\.css|concept-home\.js/);
});

test("概念首页建立八幕叙事并提供完整展馆目录", () => {
    assert.equal((html.match(/data-scene-index=/g) || []).length, 8);
    for (const page of ["biography", "works", "relations", "quotes", "history", "articles", "gallery"]) {
        assert.match(html, new RegExp(`href="${page}\\.html"`));
    }
});

test("首屏使用真实肖像并摆脱右侧档案卡模板", () => {
    assert.match(html, /09-lu-xun-1930\.jpg/);
    assert.match(html, /17-luxun-signature\.png/);
    assert.match(css, /\.concept-portrait\s*\{/);
    assert.match(css, /mix-blend-mode:\s*screen/);
    assert.doesNotMatch(html, /hero-card|archive-card/);
});

test("数字阅览桌完整呈现三册作品封面", () => {
    for (const cover of ["kuangren-riji", "a-q-zhengzhuan", "yecao"]) {
        assert.match(html, new RegExp(`${cover}-cover\\.webp`));
    }
    assert.match(css, /\.concept-books img\s*\{[^}]*height:\s*auto/s);
});

test("融合现行首页的实用入口、史料证据与访客回响", () => {
    assert.match(html, /href="search\.html">全馆检索/);
    assert.match(html, /class="concept-hero-facts"/);
    assert.match(html, /03-young-lu-xun-1903\.jpg/);
    assert.match(html, /13-luxun-study-1928\.jpg/);
    assert.match(html, /data-scene="今日回响"/);
    assert.match(html, /href="messages\.html"/);
});

test("交互层提供菜单、章节感知、时间线和关系筛选", () => {
    assert.match(js, /setMenu/);
    assert.match(js, /menu\.classList\.toggle\('is-open'/);
    assert.match(html, /data-menu aria-hidden="true" inert/);
    assert.match(js, /IntersectionObserver/);
    assert.match(js, /data-route-node/);
    assert.match(js, /activateNetwork/);
    assert.match(js, /prefers-reduced-motion/);
    assert.match(js, /loadPublicMessages\(1, 3\)/);
    assert.match(html, /data-concept-messages/);
});

test("移动端拥有独立构图且尊重减少动态效果偏好", () => {
    assert.match(css, /@media \(max-width: 760px\)/);
    assert.match(css, /scroll-snap-type:\s*x mandatory/);
    assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
    assert.doesNotMatch(css, /inset-top/);
});
