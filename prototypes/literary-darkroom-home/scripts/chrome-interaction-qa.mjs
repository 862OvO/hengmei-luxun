const endpoint = process.env.CHROME_QA_ENDPOINT ?? "http://127.0.0.1:9223";
const pages = await fetch(`${endpoint}/json`).then((response) => response.json());
const page = pages.find((candidate) => candidate.type === "page" && candidate.url.includes("127.0.0.1:4178"));

if (!page) throw new Error("Prototype page was not found in the Chrome QA session.");

const socket = new WebSocket(page.webSocketDebuggerUrl);
const pending = new Map();
const browserErrors = [];
let sequence = 0;

socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(message.error.message));
    else resolve(message.result);
  }
  if (message.method === "Runtime.exceptionThrown") browserErrors.push(message.params.exceptionDetails.text);
  if (message.method === "Log.entryAdded" && message.params.entry.level === "error") {
    browserErrors.push(`${message.params.entry.text} ${message.params.entry.url ?? ""}`.trim());
  }
});

await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++sequence;
  pending.set(id, { resolve, reject });
  socket.send(JSON.stringify({ id, method, params }));
});

const evaluate = async (expression) => {
  const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
};

await send("Runtime.enable");
await send("Log.enable");
await send("Page.enable");
await send("Page.reload", { ignoreCache: true });
await new Promise((resolve) => setTimeout(resolve, 1200));

const initial = await evaluate(`({
  title: document.title,
  navButtons: document.querySelectorAll('.hero-nav button').length,
  menuToggle: Boolean(document.querySelector('.header-seal')),
  horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth,
  archiveImageLoaded: Boolean(document.querySelector('.archive-collage img')?.complete),
  scrollY: window.scrollY
})`);

await evaluate(`document.querySelector('.enter-button')?.click()`);
await new Promise((resolve) => setTimeout(resolve, 900));
const afterPrimaryAction = await evaluate(`({ scrollY: window.scrollY, chronologyTop: document.querySelector('#chronology')?.getBoundingClientRect().top })`);

const result = { initial, afterPrimaryAction, browserErrors };
console.log(JSON.stringify(result, null, 2));

if (
  initial.title !== "横眉｜鲁迅文化数字展馆" ||
  initial.navButtons !== 5 ||
  initial.horizontalOverflow ||
  !initial.archiveImageLoaded ||
  afterPrimaryAction.scrollY < 400 ||
  browserErrors.length
) {
  process.exitCode = 1;
}

socket.close();
