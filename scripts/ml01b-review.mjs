import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { setTimeout as wait } from "node:timers/promises";

const origin = process.env.QA_ORIGIN ?? "http://localhost:3101";
const baseline = process.env.QA_BASELINE ?? "http://localhost:3102";
const cdp = process.env.QA_CDP ?? "http://localhost:9223";
const output = path.resolve(process.env.QA_OUTPUT ?? "docs/exec-plans/review-assets/ml-01b");
const record = process.argv.includes("--record");
await mkdir(output, { recursive: true });

async function tab(width, height, mobile = false) {
  const target = await fetch(`${cdp}/json/new?about:blank`, { method: "PUT" }).then((r) => r.json());
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let id = 0;
  const pending = new Map();
  let runtimeErrors = 0;
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === "Runtime.exceptionThrown") runtimeErrors += 1;
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    if (message.error) request.reject(new Error(message.error.message));
    else request.resolve(message.result);
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    pending.set(++id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => {
    const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
    return result.result.value;
  };
  await send("Runtime.enable");
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width, height, mobile, deviceScaleFactor: 1 });
  return {
    send, evaluate, errors: () => runtimeErrors,
    async close() {
      await fetch(`${cdp}/json/close/${target.id}`);
      socket.close();
    },
  };
}

async function navigate(page, url) {
  await page.send("Page.navigate", { url });
  await wait(800);
  await page.evaluate("document.fonts.ready.then(() => true)");
}

const bounds = `(() => {
  const systems = document.querySelector(".mn-home-systems").getBoundingClientRect();
  const track = document.querySelector(".mn-bts-scroll").getBoundingClientRect();
  return { systemsHeight: systems.height, trackTop: track.top + scrollY, trackHeight: track.height,
    pageHeight: document.documentElement.scrollHeight, viewport: innerHeight };
})()`;
const report = {};

async function recording(page, name, width, height, distance) {
  const encoder = await tab(width, height);
  try {
    await encoder.evaluate(`(() => {
      const canvas = document.createElement('canvas');
      canvas.width = ${width}; canvas.height = ${height};
      document.body.append(canvas);
      const context = canvas.getContext('2d');
      const stream = canvas.captureStream(0);
      const track = stream.getVideoTracks()[0];
      const recorder = new MediaRecorder(stream, {mimeType: 'video/webm;codecs=vp8', videoBitsPerSecond: 1100000});
      const chunks = [];
      recorder.ondataavailable = (event) => chunks.push(event.data);
      recorder.start();
      window.frame = async (source) => {
        const frame = new Image(); frame.src = source;
        await frame.decode();
        context.drawImage(frame, 0, 0);
        track.requestFrame();
      };
      window.finish = () => new Promise((resolve) => {
        recorder.onstop = () => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result.split(',')[1]);
          reader.readAsDataURL(new Blob(chunks, {type: 'video/webm'}));
        };
        recorder.stop();
      });
    })()`);
    const speed = name === "mobile" ? 470 : 625;
    for (const direction of [1, -1]) {
      for (let traversed = 0; traversed <= distance; traversed += speed / 8) {
        const started = Date.now();
        await page.evaluate(`scrollTo({top: ${direction === 1 ? traversed : distance - traversed}, behavior: 'instant'})`);
        const { data } = await page.send("Page.captureScreenshot", { format: "jpeg", quality: 73 });
        await encoder.evaluate(`frame('data:image/jpeg;base64,${data}')`);
        await wait(Math.max(0, 125 - (Date.now() - started)));
      }
      await wait(500);
    }
    const video = await encoder.evaluate("finish()");
    assert.ok(video.length > 10000, "Recording contains video frames");
    await writeFile(path.join(output, `${name}-homepage.webm`), Buffer.from(video, "base64"));
  } finally {
    await encoder.close();
  }
}

for (const [name, width, height] of [["desktop", 1440, 1000], ["tablet", 1024, 900], ["mobile", 390, 844]]) {
  const page = await tab(width, height, name === "mobile");
  try {
    await navigate(page, baseline);
    const original = await page.evaluate(bounds);
    await navigate(page, origin);
    const revised = await page.evaluate(bounds);
    await page.evaluate(`window.reviewPerf = {cls: 0, longTasks: 0};
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) if (!entry.hadRecentInput) reviewPerf.cls += entry.value;
      }).observe({type:'layout-shift', buffered:true});
      new PerformanceObserver(list => { reviewPerf.longTasks += list.getEntries().length; })
        .observe({type:'longtask', buffered:true});`);
    const checkpoints = [];
    for (const direction of ["down", "up"]) {
      const fractions = direction === "down" ? [0, .25, .5, .75, 1] : [1, .75, .5, .25, 0];
      for (const fraction of fractions) {
        await page.evaluate(`scrollTo({top: ${revised.trackTop + (revised.trackHeight - (name === "mobile" ? 300 : 0)) * fraction}, behavior: 'instant'})`);
        await wait(850);
        const state = await page.evaluate(`({
          act: document.querySelector('.mn-bts').dataset.stage,
          caption: document.querySelector('.mn-bts-caption').textContent,
          submit: document.querySelector('.mn-bts-submit').textContent,
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
        })`);
        assert.equal(state.overflow, 0);
        assert.ok(state.submit.includes("Submit inquiry"));
        if (direction === "down") {
          const { data } = await page.send("Page.captureScreenshot", { format: "png" });
          await writeFile(path.join(output, `${name}-${fraction * 100}.png`), Buffer.from(data, "base64"));
        }
        checkpoints.push({ direction, percent: fraction * 100, ...state });
      }
    }
    const keyboard = await page.evaluate(`(() => {
      const node = document.querySelector('.mn-bts-flow button');
      if (getComputedStyle(node).display === 'none') return 'inline workflow text';
      node.focus();
      return { focused: document.activeElement === node, outline: getComputedStyle(node).outlineWidth,
        visible: getComputedStyle(node.closest('.mn-bts-operation')).opacity };
    })()`);
    if (typeof keyboard === "object") {
      assert.equal(keyboard.focused, true);
      assert.equal(keyboard.visible, "1");
      await page.send("Input.dispatchKeyEvent", { type: "keyDown", key: " ", code: "Space", text: " ", windowsVirtualKeyCode: 32 });
      await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: " ", code: "Space", windowsVirtualKeyCode: 32 });
      await wait(150);
      assert.equal(await page.evaluate("document.activeElement.getAttribute('aria-pressed')"), "true");
      await page.evaluate("document.activeElement.blur()");
      assert.deepEqual(checkpoints.slice(0, 5).map(({ act }) => act), checkpoints.slice(5).reverse().map(({ act }) => act));
    }
    const perf = await page.evaluate("reviewPerf");
    const nexus = await page.evaluate(`(() => {
      const options = [...document.querySelectorAll('.mn-home-nexus button')];
      const transform = options.find((option) => option.textContent.includes('Transform what exists'));
      transform?.click();
      return Boolean(transform);
    })()`);
    assert.equal(nexus, true);
    await wait(900);
    assert.equal(await page.evaluate(`[...document.querySelectorAll('.mn-home-nexus button')]
      .find(option => option.textContent.includes('Transform what exists')).getAttribute('aria-pressed')`), "true");
    await navigate(page, origin);
    report[name] = { original, revised, checkpoints, keyboard, perf, runtimeErrors: page.errors() };
    await writeFile(path.join(output, "report.json"), JSON.stringify(report, null, 2) + "\n");
    if (record && name !== "tablet") await recording(page, name, width, height, revised.pageHeight - height);
  } finally {
    await page.close();
  }
}

for (const mode of ["reduced-motion", "no-javascript"]) {
  const page = await tab(390, 844, true);
  try {
    if (mode === "reduced-motion") await page.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    else await page.send("Emulation.setScriptExecutionDisabled", { value: true });
    await navigate(page, origin);
    const state = await page.evaluate(`({
      enhanced: document.querySelector('.mn-bts').dataset.enhanced,
      steps: [...document.querySelectorAll('.mn-bts-flow li p')].filter(node => node.getBoundingClientRect().height > 1).length,
      outcome: document.querySelector('.mn-bts-resolution h3').textContent
    })`);
    assert.equal(state.enhanced, "false");
    assert.equal(state.steps, 5);
    report[mode] = state;
  } finally {
    await page.close();
  }
}
await writeFile(path.join(output, "report.json"), JSON.stringify(report, null, 2) + "\n");
