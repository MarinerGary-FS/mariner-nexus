import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const origin = process.env.QA_ORIGIN ?? "http://localhost:3000";
const cdpOrigin = process.env.QA_CDP ?? "http://127.0.0.1:9223";
const outputDirectory = path.resolve("docs/exec-plans/review-assets/ml-01");
const checkpoints = [0, 0.25, 0.5, 0.75, 1];
const viewports = [
  { name: "desktop", width: 1440, height: 1000, mobile: false },
  { name: "tablet", width: 1024, height: 900, mobile: false },
  { name: "mobile", width: 390, height: 844, mobile: true },
];

async function openTarget(url) {
  return fetch(`${cdpOrigin}/json/new?${encodeURIComponent(url)}`, { method: "PUT" }).then((response) => response.json());
}

async function connect(target) {
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let id = 0;
  const pending = new Map();
  const events = [];
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (!message.id) {
      events.push(message);
      return;
    }
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    if (message.error) request.reject(new Error(message.error.message));
    else request.resolve(message.result);
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const messageId = ++id;
    pending.set(messageId, { resolve, reject });
    socket.send(JSON.stringify({ id: messageId, method, params }));
  });
  return { events, send, socket };
}

await mkdir(outputDirectory, { recursive: true });
const report = [];

for (const viewport of viewports) {
  const target = await openTarget(`${origin}/`);
  const { events, send, socket } = await connect(target);
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Log.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: viewport.width,
    height: viewport.height,
    deviceScaleFactor: 1,
    mobile: viewport.mobile,
  });
  await send("Page.navigate", { url: `${origin}/` });
  await new Promise((resolve) => setTimeout(resolve, 800));
  await send("Runtime.evaluate", { expression: "document.fonts.ready", awaitPromise: true });
  await send("Runtime.evaluate", {
    expression: `(() => {
      window.__ml01Performance = { cls: 0, shifts: [], longTasks: [] };
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) if (!entry.hadRecentInput) {
          window.__ml01Performance.cls += entry.value;
          window.__ml01Performance.shifts.push({
            value: entry.value,
            stage: document.querySelector('.mn-bts')?.dataset.stage,
            sources: entry.sources?.map((source) => source.node?.className || source.node?.tagName || null),
          });
        }
      }).observe({ type: 'layout-shift', buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) window.__ml01Performance.longTasks.push(entry.duration);
      }).observe({ type: 'longtask', buffered: true });
    })()`,
  });

  for (const checkpoint of checkpoints) {
    const position = await send("Runtime.evaluate", {
      expression: `(() => {
        const root = document.querySelector('.mn-bts');
        const track = root.querySelector('.mn-bts-scroll');
        const top = scrollY + root.getBoundingClientRect().top;
        const travel = Math.max(0, track.getBoundingClientRect().height - innerHeight);
        window.scrollTo(0, top + (travel * ${checkpoint}));
        return { top, travel };
      })()`,
      returnByValue: true,
    });
    await new Promise((resolve) => setTimeout(resolve, 1250));
    const state = await send("Runtime.evaluate", {
      expression: `(() => {
        const root = document.querySelector('.mn-bts');
        return {
          stage: root.dataset.stage,
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          focused: document.activeElement?.tagName ?? null,
        };
      })()`,
      returnByValue: true,
    });
    const screenshot = await send("Page.captureScreenshot", { format: "png", fromSurface: true });
    const percentage = String(Math.round(checkpoint * 100)).padStart(3, "0");
    const filename = `${viewport.name}-${percentage}.png`;
    await writeFile(path.join(outputDirectory, filename), Buffer.from(screenshot.data, "base64"));
    report.push({
      viewport: viewport.name,
      checkpoint: Math.round(checkpoint * 100),
      ...state.result.value,
      position: position.result.value,
      file: filename,
    });
  }

  await send("Runtime.evaluate", {
    expression: `(() => {
      const root = document.querySelector('.mn-bts');
      const top = scrollY + root.getBoundingClientRect().top;
      window.scrollTo(0, top + (root.querySelector('.mn-bts-scroll').getBoundingClientRect().height * 0.5));
      root.querySelector('.mn-bts-flow button').focus();
      return true;
    })()`,
  });
  await new Promise((resolve) => setTimeout(resolve, 200));
  const keyboardState = await send("Runtime.evaluate", {
    expression: `(() => {
      const root = document.querySelector('.mn-bts');
      const focused = document.activeElement;
      const style = getComputedStyle(focused);
      return {
        stage: root.dataset.stage,
        activeElement: focused?.textContent?.trim().replace(/\\s+/g, ' '),
        outlineStyle: style.outlineStyle,
        outlineWidth: style.outlineWidth,
      };
    })()`,
    returnByValue: true,
  });
  report.push({ viewport: viewport.name, keyboard: keyboardState.result.value });
  const performanceState = await send("Runtime.evaluate", {
    expression: "window.__ml01Performance",
    returnByValue: true,
  });
  report.push({ viewport: viewport.name, performance: performanceState.result.value });

  const runtimeErrors = events.filter((event) =>
    event.method === "Runtime.exceptionThrown" ||
    (event.method === "Log.entryAdded" && ["error", "warning"].includes(event.params?.entry?.level))
  );
  report.push({ viewport: viewport.name, runtimeErrors: runtimeErrors.length });
  await fetch(`${cdpOrigin}/json/close/${target.id}`);
  socket.close();
}

const target = await openTarget(`${origin}/`);
const { send, socket } = await connect(target);
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await send("Page.navigate", { url: `${origin}/` });
await new Promise((resolve) => setTimeout(resolve, 900));
await send("Runtime.evaluate", { expression: "document.querySelector('.mn-bts').scrollIntoView()" });
await new Promise((resolve) => setTimeout(resolve, 300));
const reducedScreenshot = await send("Page.captureScreenshot", { format: "png", fromSurface: true });
await writeFile(path.join(outputDirectory, "mobile-reduced-motion.png"), Buffer.from(reducedScreenshot.data, "base64"));
await fetch(`${cdpOrigin}/json/close/${target.id}`);
socket.close();

const noJsTarget = await openTarget(`${origin}/`);
const { send: noJsSend, socket: noJsSocket } = await connect(noJsTarget);
await noJsSend("Page.enable");
await noJsSend("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
await noJsSend("Emulation.setScriptExecutionDisabled", { value: true });
await noJsSend("Page.navigate", { url: `${origin}/` });
await new Promise((resolve) => setTimeout(resolve, 900));
const noJsState = await noJsSend("Runtime.evaluate", {
  expression: `(() => ({
    enhanced: document.querySelector('.mn-bts').dataset.enhanced,
    visibleSteps: [...document.querySelectorAll('.mn-bts-flow li')].filter((item) => getComputedStyle(item).opacity === '1').length,
    resolutionVisible: getComputedStyle(document.querySelector('.mn-bts-resolution')).opacity,
    top: document.querySelector('.mn-bts').getBoundingClientRect().top + scrollY,
  }))()`,
  returnByValue: true,
});
const noJsScreenshot = await noJsSend("Page.captureScreenshot", {
  format: "png",
  fromSurface: true,
  captureBeyondViewport: true,
  clip: { x: 0, y: noJsState.result.value.top, width: 390, height: 844, scale: 1 },
});
await writeFile(path.join(outputDirectory, "mobile-no-javascript.png"), Buffer.from(noJsScreenshot.data, "base64"));
report.push({ viewport: "mobile", noJavaScript: noJsState.result.value });
await fetch(`${cdpOrigin}/json/close/${noJsTarget.id}`);
noJsSocket.close();

await writeFile(path.join(outputDirectory, "checkpoint-report.json"), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
