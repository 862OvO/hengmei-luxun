import { useEffect, useState } from "react";

const navItems = [
  ["序章", "#home"],
  ["少年求学", "#chronology"],
  ["弃医从文", "#chronology"],
  ["新文化战士", "#works"],
  ["民族魂铸", "#archive"],
];

const years = [
  { year: "1881", lunar: "光绪七年", place: "浙江绍兴", position: "start" },
  { year: "1898", lunar: "戊戌年", place: "南京", position: "middle" },
  { year: "1902", lunar: "壬寅年", place: "日本仙台", position: "end" },
];

const chronology = [
  { year: "1881", title: "从新台门出发", copy: "家族、乡土与旧式教育，构成周树人最初观察世界的坐标。", image: "/assets/shaoxing-former-residence.jpg" },
  { year: "1898", title: "离开故乡，寻找新知", copy: "从矿路学堂到进化论译著，一套新的知识结构开始形成。", image: "/assets/sanwei-study.jpg" },
  { year: "1902", title: "东渡日本", copy: "在异国经验与时代震荡中，他重新思考个人与民族的关系。", image: "/assets/young-lu-xun-1903.jpg" },
];

function ArrowIcon({ direction = "right" }) {
  return (
    <svg className={`icon icon--${direction}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M14 7l5 5-5 5" />
    </svg>
  );
}

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeYear, setActiveYear] = useState(0);

  useEffect(() => {
    const close = () => window.innerWidth > 760 && setMenuOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  const goTo = (selector) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const shiftYear = (delta) => {
    setActiveYear((current) => (current + delta + years.length) % years.length);
  };

  return (
    <main className="museum-site">
      <section className="hero" id="home" aria-label="横眉·鲁迅文化数字展馆序章">
        <header className="hero-header">
          <button className="brand" onClick={() => goTo("#home")} aria-label="返回序章">
            <span className="brand__name">横眉</span>
            <span className="brand__copy"><b>鲁迅文化数字展馆</b><small>HENGMEI · LU XUN DIGITAL MUSEUM</small></span>
          </button>

          <nav className={`hero-nav ${menuOpen ? "is-open" : ""}`} aria-label="主要章节">
            {navItems.map(([label, href], index) => (
              <button className={index === 0 ? "is-active" : ""} key={label} onClick={() => goTo(href)}>{label}</button>
            ))}
          </nav>

          <button className="header-seal" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "关闭导航" : "打开导航"} aria-expanded={menuOpen}>
            <span>横</span>
          </button>
        </header>

        <div className="hero-copy">
          <h1>
            <span>在文字与</span>
            <span>时代之间，</span>
            <span>重新走近鲁迅</span>
          </h1>
          <p className="hero-intro">穿越一位文学战士的生命现场<br />理解他如何以笔为炬，照亮民族的暗夜</p>
          <div className="hero-actions">
            <button className="enter-button" onClick={() => goTo("#chronology")}>开始参观 <ArrowIcon /></button>
            <button className="source-link" onClick={() => goTo("#archive")}><span className="source-link__icon">▣</span> 查看文献出处</button>
          </div>
        </div>

        <div className="floating-seal" aria-hidden="true"><span>横</span></div>
        <div className="timeline-stage" aria-label="鲁迅早年生平时间轴">
          <div className="timeline-rail" aria-hidden="true" />
          <article className="year-block year-block--start">
            <strong>{years[0].year}</strong><span>{years[0].lunar}</span><span>{years[0].place}</span><i className="timeline-node" />
          </article>

          <figure className="archive-collage">
            <img src="/assets/timeline-collage-v2.webp" alt="旧稿纸与绍兴水乡历史影像构成的档案拼贴" />
          </figure>

          <article className={`year-block year-block--middle ${activeYear === 1 ? "is-active" : ""}`}>
            <strong>{years[1].year}</strong><span>{years[1].lunar}</span><span>{years[1].place}</span><i className="timeline-node" />
          </article>
          <article className={`year-block year-block--end ${activeYear === 2 ? "is-active" : ""}`}>
            <strong>{years[2].year}</strong><span>{years[2].lunar}</span><span>{years[2].place}</span><i className="timeline-node" />
          </article>

          <div className="timeline-controls">
            <button onClick={() => shiftYear(-1)} aria-label="上一个年份"><ArrowIcon direction="left" /></button>
            <button onClick={() => shiftYear(1)} aria-label="下一个年份"><ArrowIcon /></button>
          </div>
        </div>
      </section>

      <section className="chronology" id="chronology">
        <header className="section-heading"><span>CHRONOLOGY / 01</span><h2>从故乡出发，走入一个激荡的世纪</h2><p>沿着三组早年切片，观察一个青年如何在求学、离乡与时代震荡中重塑自己的道路。</p></header>
        <div className="chronology-grid">
          {chronology.map((item, index) => (
            <article className="chronology-card" key={item.year}>
              <figure><img src={item.image} alt={item.title} /></figure>
              <div><span>0{index + 1} / {item.year}</span><h3>{item.title}</h3><p>{item.copy}</p><button onClick={() => goTo("#archive")}>查看档案 <ArrowIcon /></button></div>
            </article>
          ))}
        </div>
      </section>

      <section className="works" id="works">
        <img src="/assets/kuangren-riji-cover.webp" alt="《狂人日记》本站原创视觉封面" />
        <div><span>REPRESENTATIVE WORK / 1918</span><h2>重新进入作品<br />仍在追问的问题</h2><p>从“吃人”的发现开始，小说把礼教秩序、群体冷漠与个体觉醒压缩进一册不安的日记。</p><button onClick={() => alert("完整作品档案将在正式站中打开。")}>打开作品档案 <ArrowIcon /></button></div>
      </section>

      <section className="archive" id="archive">
        <div><span>OPEN ARCHIVE / 06</span><h2>让材料自己说话</h2><p>影像、手迹、居所与报刊都带着来源、年代与语境，共同构成一条可以验证、可以继续追索的观看路径。</p></div>
        <img src="/assets/beijing-working-desk.jpg" alt="鲁迅在北京时期的工作空间" />
      </section>

      <footer><span>横眉 · 鲁迅文化数字展馆</span><button onClick={() => goTo("#home")}>返回序章 <ArrowIcon /></button></footer>
    </main>
  );
}
