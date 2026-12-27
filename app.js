import { CHARACTERS, ACTIVITIES, SCRIPT, drawCharacter } from "./characters.js";

const $ = (id) => document.getElementById(id);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const pick = (list) => list[Math.floor(Math.random() * list.length)];

// ---- What the parent chose, kept in this browser only ------------------------
const settings = { childName: "", level: "tiny", speed: "0.9", minutes: "10", autoListen: false, voices: {}, ...load("settings", {}) };
if (settings.speed === "0.8") settings.speed = "0.9"; // the old "Slow" dragged the words out
let log = load("log", []);
function load(key, fallback) { try { return JSON.parse(localStorage.getItem(`santa-talk:${key}`)) ?? fallback; } catch { return fallback; } }
function save(key, value) { try { localStorage.setItem(`santa-talk:${key}`, JSON.stringify(value)); } catch { /* storage is full or blocked: carry on */ } }

function note(who, text, alert = false) {
  log.push({ at: Date.now(), who, text, alert });
  log = log.slice(-300);
  save("log", log);
  if (alert) $("flag").hidden = false;
}

// ---- State -------------------------------------------------------------------
let ai = { ready: false, reason: "no-key" };
let who = null, activity = "chat", history = [], now = null; // now = the question on screen
let queue = [], missed = 0, stars = 0;
let playedMs = 0, talkingSince = 0;
let turn = 0; // goes up whenever the child moves on, so late replies and speech are dropped

const setState = (s) => { document.body.dataset.state = s; $("mic").setAttribute("aria-label", s === "listening" ? "Stop listening" : "Talk"); };
function show(screen) {
  for (const id of ["home", "talk", "done"]) $(id).hidden = id !== screen;
  document.body.dataset.screen = screen;
}
const timeIsUp = () => Number(settings.minutes) > 0 && playedMs + (talkingSince ? Date.now() - talkingSince : 0) >= settings.minutes * 60_000;

// ---- Speaking ----------------------------------------------------------------
let voices = [];
const synth = window.speechSynthesis;
// Apple lists joke voices and old robotic ones among the real ones.
const ODD = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;
const quality = (v) => (/natural|premium/i.test(v.name + v.voiceURI) ? 0 : /enhanced|google/i.test(v.name + v.voiceURI) ? 1 : 2);
const loadVoices = () => {
  voices = (synth?.getVoices() ?? []).filter((v) => /^en/i.test(v.lang) && !ODD.test(v.name)).sort((a, b) => quality(a) - quality(b));
};
loadVoices();
synth?.addEventListener?.("voiceschanged", loadVoices);

function voiceFor(c) {
  const chosen = voices.find((v) => v.voiceURI === settings.voices[c.id]);
  if (chosen) return chosen;
  for (const name of c.voices) {
    const v = voices.find((x) => x.name.includes(name));
    if (v) return v;
  }
  return voices.find((v) => /^en[-_]US/i.test(v.lang)) ?? voices[0] ?? null;
}

const EMOJI = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\uFE0F\u200D\u20E3]/gu;
const speakable = (t) => t.replace(EMOJI, " ").replace(/\s+/g, " ").trim();

const quiet = () => { if (synth?.speaking || synth?.pending) synth.cancel(); };

let sounding = null; // a reference stops the browser dropping the utterance halfway
function say(text, onWord, speaker = who) {
  return new Promise((resolve) => {
    const words = speakable(text);
    if (!synth || !words) return resolve();
    const u = (sounding = new SpeechSynthesisUtterance(words));
    const voice = voiceFor(speaker);
    if (voice) u.voice = voice;
    u.lang = voice?.lang ?? "en-US";
    u.rate = Number(settings.speed);
    if (onWord) u.onboundary = (e) => { if (e.name !== "sentence") onWord(words.slice(0, e.charIndex).split(" ").length - 1); };
    // Some browsers never report the end; don't leave the child stuck.
    const giveUp = setTimeout(finish, 6000 + words.length * 300);
    function finish() { clearTimeout(giveUp); resolve(); }
    // Others "end" at once without a sound: leave time to read the words instead.
    let started = false;
    u.onstart = () => { started = true; };
    u.onend = u.onerror = (e) => (started || e.error === "interrupted" || e.error === "canceled" ? finish() : setTimeout(finish, 400 + words.length * 35));
    synth.speak(u);
  });
}

function drawLine(text, showing) {
  const line = $("line");
  line.replaceChildren();
  const spans = [];
  for (const word of text.split(/\s+/)) {
    const span = document.createElement("span");
    span.textContent = word;
    line.append(span);
    if (speakable(word)) spans.push(span);
  }
  if (showing) {
    const big = document.createElement("span");
    big.className = "show";
    big.textContent = showing;
    line.append(big);
  }
  return spans;
}

async function speakLine(text, showing) {
  const mine = turn;
  const spans = drawLine(text, showing);
  setState("speaking");
  quiet();
  await say(text, (i) => { if (mine === turn) spans.forEach((s, k) => s.classList.toggle("now", k === i)); });
  if (mine !== turn) return false;
  spans.forEach((s) => s.classList.remove("now"));
  return true;
}

// ---- Listening ---------------------------------------------------------------
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let ear = null;

function listen() {
  if (!Recognition || !now || document.body.dataset.state === "thinking") return;
  quiet();
  const mine = ++turn;
  const rec = (ear = new Recognition());
  rec.lang = "en-US";
  rec.interimResults = true;
  let heard = "", problem = "", finished = false, silence, limit;
  // Safari can keep listening after the child has stopped, or never report the end.
  const stop = () => { try { rec.stop(); } catch { /* already stopped */ } setTimeout(finish, 1500); };
  rec.onresult = (e) => {
    heard = Array.from(e.results, (r) => r[0].transcript).join(" ").trim();
    if (mine === turn) $("heard").textContent = heard;
    clearTimeout(silence);
    silence = setTimeout(stop, 2200);
  };
  rec.onerror = (e) => { problem = e.error; };
  rec.onend = finish;
  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(silence); clearTimeout(limit);
    if (ear === rec) ear = null;
    if (mine !== turn) return;
    if (heard) return answer(heard, "voice");
    setState("idle");
    if (["not-allowed", "service-not-allowed", "audio-capture", "network"].includes(problem)) {
      micProblem = problem;
      $("heard").textContent = "👆 Tap a picture!";
    } else {
      $("heard").textContent = "👂 Tap and talk!";
    }
  }
  $("heard").textContent = "👂 …";
  setState("listening");
  limit = setTimeout(stop, 12_000);
  try { rec.start(); } catch { finish(); }
}
let micProblem = "";

function hush() {
  turn++;
  quiet();
  if (ear) { ear.abort(); ear = null; }
}

// ---- The conversation ----------------------------------------------------------
async function present(next) {
  now = next;
  $("choices").replaceChildren();
  $("heard").textContent = "";
  history.push({ role: "assistant", text: next.show ? `${next.say} ${next.show}` : next.say });
  note(who.name, next.show ? `${next.say} ${next.show}` : next.say, next.tellGrownup);
  if (next.mood === "excited" || next.mood === "silly") hop();
  drawChoices(next.choices);
  if (!(await speakLine(next.say, next.show))) return;
  if (next.last) return finishPlay();
  setState("idle");
  if (settings.autoListen && Recognition && !micProblem) listen();
}

function drawChoices(choices) {
  $("choices").replaceChildren(...choices.map((c) => {
    const b = document.createElement("button");
    b.className = "choice";
    const pic = document.createElement("span");
    pic.textContent = c.emoji;
    b.append(pic, c.word);
    b.onclick = async () => {
      if (document.body.dataset.state === "thinking" || now?.last) return;
      hush();
      const mine = turn;
      b.classList.add("picked");
      setState("thinking");
      await say(c.word); // hear the word, so it can be copied
      if (mine === turn) answer(c.word, "tap");
    };
    return b;
  }));
}

function hop() {
  const s = $("stage");
  s.classList.remove("hop");
  void s.offsetWidth;
  s.classList.add("hop");
}

function addStar() {
  stars++;
  const lit = ((stars - 1) % 5) + 1;
  drawStars(lit);
  if (lit === 5) { hop(); confetti(); }
}
function drawStars(lit) {
  $("stars").innerHTML = Array.from({ length: 5 }, (_, i) => `<i class="${i < lit ? "on" : ""}">⭐</i>`).join("");
  $("stars").setAttribute("aria-label", `${lit} stars`);
}

async function answer(text, how) {
  const mine = ++turn;
  setState("thinking");
  $("heard").textContent = how === "voice" ? `“${text}”` : "";
  note(settings.childName || "Child", how === "tap" ? `${text} (tapped)` : text);
  history.push({ role: "user", text, how });
  addStar();
  await advance(mine, (wrapUp) => scriptedReply(text, wrapUp));
}

async function advance(mine, scripted) {
  const wrapUp = timeIsUp();
  let next = null;
  if (ai.ready) {
    next = await askClaude(wrapUp);
    if (mine !== turn) return;
  } else {
    await wait(350);
    if (mine !== turn) return;
  }
  next ??= scripted(wrapUp);
  if (wrapUp) next.last = true;
  present(next);
}

async function askClaude(wrapUp) {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ character: who.id, activity: startActivity, childName: settings.childName, level: settings.level, history, wrapUp }),
      signal: AbortSignal.timeout(30_000),
    });
    const data = await res.json();
    lastProblem = data.ok ? "" : data.reason;
    if (data.ok) return data;
    if (["no-key", "bad-key", "no-model", "rejected"].includes(data.reason)) ai = { ...ai, ready: false, reason: data.reason };
  } catch { lastProblem = "offline"; /* the built-in script answers instead */ }
  return null;
}
let lastProblem = ""; // why the latest live answer failed, for the grown-ups' page
let startActivity = "chat"; // the one the conversation opened with; later changes are in the history

// ---- Built-in script: used with no key, and whenever Claude can't answer --------
function nextQuestion() {
  if (!queue.length) {
    queue = [...(activity === "chat" ? SCRIPT[who.id] : SCRIPT[activity])].sort(() => Math.random() - 0.5);
    if (queue.length > 1 && queue[0].say === now?.source?.say) queue.push(queue.shift());
  }
  missed = 0;
  return queue.shift();
}
const ask = (item, before = "") => ({ say: `${before} ${item.say}`.trim(), show: item.show, choices: item.choices, source: item, mood: "happy" });

function scriptedReply(text, wrapUp) {
  if (wrapUp) return { say: who.bye, choices: [{ emoji: "👋", word: "bye bye" }, { emoji: "🤗", word: "a big hug" }, { emoji: "😘", word: "love you" }], mood: "happy" };
  // Speech recognition writes "2" for "two", and often "to" or "for" when a child counts.
  const NUMBERS = { 1: "one", 2: "two", 3: "three", 4: "four", 5: "five", ...(activity === "count" && { to: "two", too: "two", tree: "three", for: "four", won: "one" }) };
  const said = ` ${text.toLowerCase().replace(/[a-z]+|\d+/g, (w) => (Object.hasOwn(NUMBERS, w) ? NUMBERS[w] : w)).replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ").trim()} `;
  if (/ (hurts?|ouch|scared|afraid|sick|sad|help me|hit me|bleeding) /.test(said)) {
    return { say: "Oh no. I am sorry. Please tell a grown-up now.", choices: [{ emoji: "👩", word: "mommy" }, { emoji: "👨", word: "daddy" }, { emoji: "🤗", word: "a hug" }], mood: "caring", tellGrownup: true };
  }
  const strip = (w) => w.toLowerCase().replace(/^(a|an|the|go|in the|under the) /, "").replace(/s$/, "");
  const item = now?.source;
  const hit = item?.choices.find((c) => said.includes(` ${c.word.toLowerCase()} `)) ?? item?.choices.find((c) => said.includes(` ${strip(c.word)}`));
  if (hit && item.answer && hit.word !== item.answer && missed++ < 2) return { ...ask(item, hit.reply), mood: "caring" };
  if (hit) return { ...ask(nextQuestion(), hit.reply), mood: "excited" };
  if (item && missed++ < 1) return { ...ask(item, `Ooh! Let's say it together: ${item.answer ?? pick(item.choices).word}!`), mood: "caring" };
  return ask(nextQuestion(), pick(["I like talking with you!", "Wow! Thank you!", "That is nice!"]));
}

// ---- Moving around ---------------------------------------------------------------
async function visit(c) {
  hush();
  who = c; history = []; queue = []; now = null; activity = startActivity = "chat";
  $("talk").dataset.who = c.id;
  $("stage").innerHTML = drawCharacter(c.id);
  $("line").textContent = "";
  $("choices").replaceChildren();
  $("heard").textContent = "";
  $("mic").hidden = !Recognition;
  markActivity();
  drawStars(stars % 5);
  show("talk");
  talkingSince ||= Date.now();
  setState("thinking");
  if (timeIsUp()) return finishPlay();
  // A greeting that never waits for the network, then the first question.
  const mine = turn;
  const first = ai.ready ? askClaude(false) : null;
  if (!first) return present(ask(nextQuestion(), c.hello));
  if (!(await speakLine(c.hello))) return;
  setState("thinking");
  const next = await first;
  if (mine === turn) present(next ?? ask(nextQuestion()));
}

function goHome() {
  hush();
  if (talkingSince) { playedMs += Date.now() - talkingSince; talkingSince = 0; }
  now = null;
  show("home");
  setState("idle");
}

function finishPlay() {
  hush();
  if (talkingSince) { playedMs += Date.now() - talkingSince; talkingSince = 0; }
  $("doneFigure").innerHTML = drawCharacter(who.id);
  show("done");
}

function changeActivity(id) {
  if (id === activity) return;
  hush();
  activity = id; queue = [];
  markActivity();
  history.push({ role: "user", how: "switch", text: id });
  setState("thinking");
  advance(turn, (wrapUp) => (wrapUp ? scriptedReply("", true) : ask(nextQuestion(), "Okay! Let's play!")));
}
const markActivity = () => { for (const b of $("activities").children) b.setAttribute("aria-pressed", b.dataset.id === activity); };

// ---- Confetti ----------------------------------------------------------------------
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = $("confetti"), ctx = cv.getContext("2d");
  cv.width = innerWidth; cv.height = innerHeight;
  const bits = Array.from({ length: 90 }, () => ({ x: Math.random() * cv.width, y: -Math.random() * cv.height * 0.5, v: 3 + Math.random() * 4, r: Math.random() * 6, c: pick(["#f2c14b", "#d8453d", "#57ab6b", "#6fb1e0", "#ef8fb4"]) }));
  const start = performance.now();
  (function frame(t) {
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (t - start > 3000) return;
    for (const b of bits) {
      b.y += b.v; b.r += 0.08;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r); ctx.fillStyle = b.c; ctx.fillRect(-7, -4, 14, 8); ctx.restore();
    }
    requestAnimationFrame(frame);
  })(start);
}

// ---- Grown-ups -----------------------------------------------------------------------
function onHold(button, action) {
  let timer;
  const start = () => { button.classList.add("holding"); clearTimeout(timer); timer = setTimeout(() => { stop(); action(); }, 1200); };
  const stop = () => { clearTimeout(timer); button.classList.remove("holding"); };
  button.addEventListener("pointerdown", start);
  for (const e of ["pointerup", "pointerleave", "pointercancel", "blur", "keyup"]) button.addEventListener(e, stop);
  button.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && !e.repeat) start(); });
  button.addEventListener("contextmenu", (e) => e.preventDefault());
}

const REASONS = {
  "web-copy": "This web copy never sends anything to Claude. Live conversation only works on the computer.",
  "no-key": "No Claude API key is set up yet. README.md shows how to add one.",
  "bad-key": "The API key was not accepted. Check it in the .env file, then restart.",
  "no-model": "This API key can't use the chosen model. Check MODEL in the .env file.",
  "rejected": "Claude turned the request down. This is often because the account has no credit. The black window has the details.",
  "busy": "Claude is busy or a limit was reached. Try again in a minute.",
  "offline": "This computer can't reach Claude. Check the internet connection.",
};
async function refreshAi() {
  try {
    const res = await fetch("/api/status");
    // The web copy for tablets is only files: there is no server.mjs behind it to ask.
    ai = res.ok && res.headers.get("content-type")?.includes("json") ? await res.json() : { ready: false, reason: "web-copy" };
  } catch { ai = { ready: false, reason: "offline" }; }
  $("aiStatus").className = ai.ready && !lastProblem ? "status on" : "status";
  $("aiStatus").textContent = ai.ready && lastProblem
    ? `Live conversation is set up, but the last answer failed, so the built-in questions took over. ${REASONS[lastProblem] ?? ""}`
    : ai.ready ? "Live conversation is on. What your child says is sent to Claude as text to get each answer."
    : `The characters are using their built-in questions. ${REASONS[ai.reason] ?? ""}`;
}

const APPLE = /iPad|iPhone/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
function voiceNote() {
  if (!Recognition) return APPLE
    ? "This browser can't listen, so only the pictures work. Open this page in Safari to talk."
    : "This browser can't listen, so only the pictures work. Use Microsoft Edge or Chrome to talk.";
  if (micProblem === "network") return "The browser's speech service could not be reached, so only the pictures work right now.";
  if (micProblem) return APPLE
    ? "The microphone or speech recognition is off. In iPad Settings, turn on General > Keyboard > Enable Dictation. In Safari, tap the page menu beside the web address and allow the microphone. Then reload this page."
    : "The microphone is blocked or missing. Allow it from the icon beside the web address, then reload this page.";
  return APPLE
    ? "Safari turns speech into text, and may use Apple's online service to do it."
    : "Your browser turns speech into text, and may use its maker's online service (Microsoft or Google) to do it.";
}

function openSettings() {
  for (const k of ["childName", "level", "speed", "minutes"]) $(k).value = settings[k];
  $("autoListen").checked = settings.autoListen;
  $("flag").hidden = true;
  $("voiceNote").textContent = voiceNote();
  drawVoices();
  drawLog();
  refreshAi();
  $("settings").showModal();
}
function drawVoices() {
  $("voices").replaceChildren(...CHARACTERS.map((c) => {
    const row = document.createElement("div"), label = document.createElement("label"), list = document.createElement("select"), play = document.createElement("button");
    for (const v of voices) list.add(new Option(`${v.name.replace(/^Microsoft | Online \(Natural\)| - English.*$/g, "")} (${v.lang.replace("_", "-")})${quality(v) === 0 ? " ★" : ""}`, v.voiceURI));
    list.value = voiceFor(c)?.voiceURI ?? "";
    const hear = () => { quiet(); say(`${c.hello} What do you like?`, null, c); };
    list.onchange = () => { settings.voices = { ...settings.voices, [c.id]: list.value }; save("settings", settings); hear(); };
    play.type = "button"; play.className = "plain"; play.textContent = "▶"; play.onclick = hear;
    play.setAttribute("aria-label", `Hear ${c.name}`);
    label.append(c.name, list);
    row.append(label, play);
    return row;
  }));
}
function drawLog() {
  $("log").replaceChildren(...(log.length ? log : [{ who: "", text: "Nothing yet." }]).map((l) => {
    const p = document.createElement("p");
    if (l.who) { const b = document.createElement("b"); b.textContent = `${l.who}: `; p.append(b); }
    p.append(l.text);
    if (l.alert) { p.className = "alert"; p.append(" (Your child may have said they were hurt, scared or upset. Please check with them.)"); }
    return p;
  }));
  $("log").scrollTop = $("log").scrollHeight;
}

for (const k of ["childName", "level", "speed", "minutes"]) $(k).addEventListener("change", () => { settings[k] = $(k).value.trim(); save("settings", settings); });
$("autoListen").addEventListener("change", () => { settings.autoListen = $("autoListen").checked; save("settings", settings); });
$("clearLog").onclick = () => { log = []; save("log", log); drawLog(); };
$("settings").addEventListener("close", quiet);
onHold($("parents"), openSettings);
onHold($("unlock"), () => { playedMs = 0; talkingSince = 0; show("home"); setState("idle"); });

// ---- Start -----------------------------------------------------------------------------
$("windows").replaceChildren(...CHARACTERS.map((c) => {
  const b = document.createElement("button");
  b.className = "window";
  b.innerHTML = `<div class="pane">${drawCharacter(c.id, { crop: true })}</div><div class="sill"></div>`;
  b.lastChild.textContent = c.name;
  b.onclick = () => visit(c);
  return b;
}));
$("activities").replaceChildren(...ACTIVITIES.map((a) => {
  const b = document.createElement("button");
  b.dataset.id = a.id;
  b.innerHTML = `<span>${a.emoji}</span>${a.name}`;
  b.onclick = () => changeActivity(a.id);
  return b;
}));
$("back").onclick = goHome;
$("mic").onclick = () => { if (now?.last) return; ear ? ear.stop() : listen(); };
$("again").onclick = async () => {
  if (!now || now.last || document.body.dataset.state === "thinking") return;
  hush();
  if (await speakLine(now.say, now.show)) setState("idle");
};
setState("idle");
refreshAi();
