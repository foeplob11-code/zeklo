// ZEKLO site: words in two languages, and the game list read from catalog.json.
// Everything from the catalog goes in as text, never as markup.
"use strict";

const WORDS = {
  ko: {
    skip: "본문으로 건너뛰기", home: "ZEKLO 처음으로", nav: "사이트 안내",
    nav_games: "게임", nav_launcher: "런처", nav_safety: "안전", nav_faq: "질문",
    hero_title: "만든 게임을\n그냥 나눠 줍니다.",
    hero_lead: "ZEKLO를 깔면 게임을 받고, 업데이트하고, 바로 켤 수 있어요. 돈 낼 일도, 광고도, 가입도 없습니다.",
    get_launcher: "ZEKLO 받기", get_mac: "맥용 ZEKLO 받기", get_win: "윈도우용 ZEKLO 받기",
    games_title: "게임", loading: "목록을 불러오는 중이에요.",
    offline: "게임 목록을 불러오지 못했어요. 잠시 뒤에 다시 열어 주세요.",
    games_count: n => `지금 받을 수 있는 게임 ${n}개`,
    launcher_title: "ZEKLO가 하는 일",
    does_1: "받다가 끊겨도 이어서 받아요.",
    does_2: "새 버전이 나오면 알아서 업데이트해요. 게임을 하는 동안에는 끝날 때까지 기다려요.",
    does_3: "받은 파일이 망가지지 않았는지 언제든 검사할 수 있어요.",
    does_4: "게임마다 플레이 시간과 바뀐 내용을 보여 줘요.",
    does_5: "게임을 지워도 세이브는 남아요.",
    shot_alt: "ZEKLO 런처 화면. 위에 노란 띠가 있고, 가운데에 게임 그림이 비스듬한 판으로 나뉘어 있고, 아래에 게임 이름과 설치 버튼이 있다.",
    download_title: "내려받기",
    mac_req: "macOS 11 이상, 애플 실리콘과 인텔 맥", win_req: "윈도우 10, 11 (64비트)",
    dl_button: "설치 파일 받기", soon: "준비 중이에요. 올라오면 여기에 생겨요.",
    meta: (v, size) => `버전 ${v}, ${size}`,
    hero_meta_mac: (v, size) => `맥용 설치 파일, 버전 ${v}, ${size}`,
    hero_meta_win_soon: "윈도우용은 준비 중이에요. 맥용은 지금 받을 수 있어요.",
    hero_meta_none: "설치 파일을 곧 올릴게요.",
    safety_title: "받는 파일은 이렇게 확인해요",
    safety_lead: "파일을 올려 둔 서버가 누군가에게 뚫리더라도 가짜 게임이 깔리지 않게 만들었어요.",
    check_1: "서명된 목록",
    check_1_text: "게임 목록에는 ZEKLO만 가진 열쇠로 서명이 붙어 있어요. 서명이 맞지 않거나 예전 목록으로 바꿔치기되면 런처는 그 목록을 쓰지 않아요.",
    check_2: "파일마다 지문",
    check_2_text: "게임 파일과 그림의 SHA-256 값이 서명된 목록 안에 적혀 있어요. 받은 파일과 하나라도 다르면 설치하지 않고 지워요.",
    check_3: "암호화된 연결",
    check_3_text: "HTTPS로만 받아요. 암호화되지 않은 주소로 넘기려 하면 멈춰요.",
    check_4: "게임 폴더 안에서만",
    check_4_text: "압축을 풀 때 게임 폴더 밖을 가리키는 파일과 링크는 받지 않아요. ZEKLO가 만들지 않은 폴더는 덮어쓰거나 지우지 않아요.",
    check_5: "모으지 않아요",
    check_5_text: "계정이 없어요. 런처도 이 사이트도 방문 분석이나 사용 기록을 따로 모으지 않고, 쿠키도 쓰지 않아요. 파일을 올려 둔 서버에는 보통의 접속 기록이 남을 수 있어요.",
    key_label: "서명 공개 열쇠",
    faq_title: "자주 묻는 것",
    q_free: "정말 무료인가요?",
    a_free: "네. 게임을 팔지도, 광고를 붙이지도, 후원을 받지도 않아요. 가입할 것도 없어요.",
    q_mac: "맥에서 확인되지 않은 개발자라는 경고가 떠요.",
    a_mac: "아직 애플 개발자 서명을 받지 않아서 그래요. 설치 파일을 한 번 연 다음, 시스템 설정의 개인정보 보호 및 보안에서 아래쪽의 '그래도 열기'를 누르면 됩니다. 받은 파일이 진짜인지 걱정되면 내려받기 칸의 SHA-256 값과 맞춰 보세요. 터미널에서 shasum -a 256 파일이름 으로 볼 수 있어요.",
    q_windows: "윈도우에서도 되나요?",
    a_windows: "윈도우 10과 11용을 준비하고 있어요. 올라오면 내려받기 칸에 바로 생겨요.",
    q_zip: "런처 없이 게임만 받을 수 있나요?",
    a_zip: "네. 게임마다 있는 'zip 파일로 받기'를 누르면 바로 받아요. 다만 업데이트는 직접 다시 받아야 해요.",
    q_save: "게임을 지우면 세이브도 지워지나요?",
    a_save: "아니요. 세이브는 게임 폴더 밖에 따로 있어서, 지웠다가 다시 깔아도 이어서 할 수 있어요.",
    q_where: "게임은 어디에 깔리나요?",
    a_where: "맥은 ~/Library/Application Support/ZEKLO, 윈도우는 %LOCALAPPDATA%\\ZEKLO 안에 깔려요. 런처 설정에서 게임 폴더를 바꿀 수 있어요.",
    foot_line: "만든 게임을 그냥 나눠 줍니다.",
    foot_privacy: "이 사이트는 쿠키와 방문 분석을 쓰지 않아요.",
    released: d => `${d} 출시`,
    note_title: v => `${v}에서 바뀐 것`,
    in_launcher: "ZEKLO에서 바로 설치할 수 있어요.",
    zip: "zip 파일로 받기",
    no_build: "이 컴퓨터에서 돌아가는 파일은 아직 없어요.",
    lang_button: "EN", lang_label: "Switch to English",
  },
  en: {
    skip: "Skip to content", home: "ZEKLO home", nav: "Site",
    nav_games: "Games", nav_launcher: "Launcher", nav_safety: "Safety", nav_faq: "Questions",
    hero_title: "We make games\nand give them away.",
    hero_lead: "Install ZEKLO to download, update and start every game. Nothing to pay, no ads, no sign-up.",
    get_launcher: "Get ZEKLO", get_mac: "Get ZEKLO for Mac", get_win: "Get ZEKLO for Windows",
    games_title: "Games", loading: "Loading the game list.",
    offline: "The game list didn't load. Please try again in a moment.",
    games_count: n => n === 1 ? "1 game to download now" : `${n} games to download now`,
    launcher_title: "What ZEKLO does",
    does_1: "Picks up where it left off if a download is cut.",
    does_2: "Updates games on its own when a new version is out, and waits while you're playing.",
    does_3: "Checks your installed files for damage whenever you ask.",
    does_4: "Shows play time and what changed for every game.",
    does_5: "Keeps your saves when you remove a game.",
    shot_alt: "The ZEKLO launcher: a yellow bar on top, game art cut into slanted panels in the middle, and the game's name with an Install button at the bottom.",
    download_title: "Download",
    mac_req: "macOS 11 or later, Apple silicon and Intel", win_req: "Windows 10 and 11, 64-bit",
    dl_button: "Download the installer", soon: "On its way. It will show up here.",
    meta: (v, size) => `Version ${v}, ${size}`,
    hero_meta_mac: (v, size) => `Mac installer, version ${v}, ${size}`,
    hero_meta_win_soon: "The Windows version is on its way. The Mac version is ready now.",
    hero_meta_none: "The installer is coming soon.",
    safety_title: "How downloads are checked",
    safety_lead: "Even if someone broke into the server that holds the files, they couldn't slip you a fake game.",
    check_1: "A signed list",
    check_1_text: "The game list carries a signature made with a key only ZEKLO holds. If the signature is wrong, or someone swaps in an older list, the launcher won't use it.",
    check_2: "A fingerprint for every file",
    check_2_text: "The SHA-256 of every game file and picture is written in the signed list. If a download differs by a single byte, it's deleted instead of installed.",
    check_3: "Encrypted connections",
    check_3_text: "Everything comes over HTTPS. If a link tries to move to an unencrypted address, the download stops.",
    check_4: "Inside the game folder only",
    check_4_text: "Files and links that point outside the game folder are refused when unpacking. ZEKLO never overwrites or deletes a folder it didn't make.",
    check_5: "Nothing collected",
    check_5_text: "There are no accounts. Neither the launcher nor this site runs analytics or keeps usage records, and there are no cookies. The server that holds the files may keep ordinary access logs.",
    key_label: "Signing public key",
    faq_title: "Questions",
    q_free: "Is it really free?",
    a_free: "Yes. We don't sell the games, show ads or take donations. There's nothing to sign up for.",
    q_mac: "My Mac says the developer can't be verified.",
    a_mac: "That's because the app isn't signed with an Apple developer account yet. Open the installer once, then go to System Settings, Privacy & Security, and click Open Anyway near the bottom. If you want to be sure the file is genuine, compare it with the SHA-256 in the Download section. In Terminal: shasum -a 256 filename",
    q_windows: "Does it work on Windows?",
    a_windows: "A version for Windows 10 and 11 is on the way. It will appear in the Download section.",
    q_zip: "Can I get a game without the launcher?",
    a_zip: "Yes. Each game has a zip download. You'll have to download updates yourself, though.",
    q_save: "Are my saves deleted with the game?",
    a_save: "No. Saves are kept outside the game folder, so you can remove a game, install it again and carry on.",
    q_where: "Where are games installed?",
    a_where: "On a Mac in ~/Library/Application Support/ZEKLO, on Windows in %LOCALAPPDATA%\\ZEKLO. You can pick another games folder in the launcher's settings.",
    foot_line: "We make games and give them away.",
    foot_privacy: "This site uses no cookies and no analytics.",
    released: d => `Released ${d}`,
    note_title: v => `New in ${v} (in Korean)`,
    in_launcher: "Install it straight from ZEKLO.",
    zip: "Download the zip",
    no_build: "There's no file for this computer yet.",
    lang_button: "한국어", lang_label: "한국어로 보기",
  },
};

// Catalog words that are written in Korean only.
const TERMS = { "액션": "Action", "스토리": "Story", "퍼즐": "Puzzle", "키보드": "Keyboard", "게임패드": "Gamepad", "마우스": "Mouse", "탐험": "Exploration", "롤플레잉": "RPG" };

const SYSTEM = /Windows/i.test(navigator.userAgent) ? "windows" : /Mac/i.test(navigator.userAgent) ? "mac" : "other";
const BUILD_ORDER = SYSTEM === "windows" ? ["windows-x64"] : SYSTEM === "mac" ? ["macos-arm64", "macos", "macos-x64"] : ["linux-x64", "macos", "windows-x64"];

let lang = pickLang();
let catalog = null;
let failed = false;

function pickLang() {
  const asked = new URLSearchParams(location.search).get("lang");
  if (asked === "ko" || asked === "en") return asked;
  try { const saved = localStorage.getItem("zeklo-lang"); if (saved === "ko" || saved === "en") return saved; } catch (_) {}
  return (navigator.language || "ko").toLowerCase().startsWith("ko") ? "ko" : "en";
}

function w(key, ...args) {
  const v = WORDS[lang][key];
  return typeof v === "function" ? v(...args) : v;
}

/** Text with line breaks, without markup. */
function setText(el, text) {
  el.replaceChildren();
  String(text).split("\n").forEach((part, i) => { if (i) el.append(document.createElement("br")); el.append(part); });
}

function make(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === "text") el.textContent = v;
    else if (k === "class") el.className = v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  el.append(...children.filter(c => c != null));
  return el;
}

/** Only addresses inside this site, or https. */
function link(path) {
  if (typeof path !== "string" || path.length > 300) return null;
  if (/^https:\/\/[^\s"'<>]+$/.test(path)) return path;
  if (/^[A-Za-z0-9][A-Za-z0-9._\/-]*$/.test(path) && !path.split("/").includes("..")) return path;
  return null;
}

function size(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  const mb = bytes / 1e6;
  return mb >= 10 ? `${Math.round(mb)} MB` : `${mb.toFixed(1)} MB`;
}

function date(text) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text || "");
  if (!m) return text || "";
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return new Intl.DateTimeFormat(lang === "ko" ? "ko-KR" : "en-US", { year: "numeric", month: lang === "ko" ? "long" : "short", day: "numeric", timeZone: "UTC" }).format(d);
}

function term(text) {
  if (lang === "ko" || !text) return text;
  return text.split(/,\s*/).map(t => TERMS[t] || t).join(", ");
}

function about(game) {
  const a = game.about;
  if (!a || typeof a !== "object") return "";
  return a[lang] || a.ko || a.en || "";
}

function words() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(el => setText(el, w(el.dataset.t)));
  document.querySelectorAll("[data-t-label]").forEach(el => el.setAttribute("aria-label", w(el.dataset.tLabel)));
  document.querySelectorAll("[data-t-alt]").forEach(el => el.setAttribute("alt", w(el.dataset.tAlt)));
  const sw = document.querySelector("[data-lang-switch]");
  sw.textContent = w("lang_button");
  sw.setAttribute("aria-label", w("lang_label"));
  sw.setAttribute("lang", lang === "ko" ? "en" : "ko");
  document.querySelector('meta[name="description"]').setAttribute("content", lang === "ko"
    ? "직접 만든 게임을 무료로 나눠 주는 곳. ZEKLO 런처로 받고, 업데이트하고, 바로 실행하세요."
    : "Free games we make ourselves. Download, update and play them with the ZEKLO launcher.");
}

function pickBuild(game) {
  const builds = game.builds || {};
  for (const s of BUILD_ORDER) if (builds[s]) return builds[s];
  return null;
}

function sha(value) {
  if (typeof value !== "string" || !/^[0-9a-f]{64}$/i.test(value)) return null;
  return make("details", { class: "sha" }, make("summary", { text: "SHA-256" }), make("code", { text: value.toLowerCase() }));
}

function games() {
  const list = document.querySelector("[data-games]");
  const slices = document.querySelector("[data-slices]");
  const status = document.querySelector("[data-games-status]");
  const count = document.querySelector("[data-games-count]");
  list.replaceChildren();
  slices.replaceChildren();
  if (!catalog) { status.textContent = failed ? w("offline") : w("loading"); count.textContent = ""; return; }
  status.textContent = "";
  const all = (catalog.games || []).filter(g => typeof g.id === "string" && /^[a-z0-9-]{1,64}$/.test(g.id) && typeof g.name === "string");
  count.textContent = w("games_count", all.length);
  for (const g of all) {
    const art = link(g.art);
    const kind = g.kind === "3d" ? "3D" : "2D";
    const genre = term(g.genre || "");
    slices.append(make("a", { class: "slice", href: `#game-${g.id}`, "aria-label": `${g.name}, ${kind} ${genre}`.trim() },
      art ? make("img", { src: art, alt: "", loading: "eager", decoding: "async" }) : null,
      make("span", { class: "tag", "aria-hidden": "true" }, make("b", { text: g.name }), make("small", { text: `${kind} ${genre}`.trim() }))));

    const tags = make("p", { class: "game-tags" }, make("span", { text: `${kind} ${genre}`.trim() }));
    if (g.released) tags.append(make("span", { text: w("released", date(g.released)) }));
    if (g.controls) tags.append(make("span", { text: term(g.controls) }));
    const info = make("div", { class: "game-info" }, make("h3", { text: g.name }), tags);
    const text = about(g);
    if (text) info.append(make("p", { class: "game-about", text, lang: g.about && g.about[lang] ? lang : "ko" }));
    const note = (g.notes || [])[0];
    if (note && Array.isArray(note.lines) && note.lines.length) {
      info.append(make("div", { class: "game-note" },
        make("h4", { text: w("note_title", note.version) }),
        make("ul", { class: "ticks", lang: "ko" }, ...note.lines.slice(0, 4).map(l => make("li", { text: l })))));
    }
    const build = pickBuild(g);
    const file = build && link(build.file);
    const get = make("p", { class: "game-get" }, w("in_launcher"), " ");
    if (file) get.append(make("a", { href: file, download: true, text: w("zip") }), ` ${size(build.size)}`);
    else get.append(w("no_build"));
    info.append(get);
    if (file) { const s = sha(build.sha256); if (s) info.append(s); }
    list.append(make("article", { class: "game", id: `game-${g.id}` },
      make("div", { class: "game-art" }, art ? make("img", { src: art, alt: "", loading: "lazy", decoding: "async", width: 1920, height: 1200 }) : null),
      info));
  }
}

function clientFile(system) {
  const files = catalog && catalog.client && catalog.client.files;
  const f = files && files[system];
  return f && link(f.file) ? f : null;
}

function downloads() {
  const box = document.querySelector("[data-downloads]");
  const version = catalog && catalog.client && catalog.client.version;
  box.replaceChildren();
  for (const [system, name, req] of [["macos", "macOS", "mac_req"], ["windows-x64", "Windows", "win_req"]]) {
    const f = clientFile(system);
    const row = make("div", { class: "dl" }, make("h4", { text: name }), make("p", { text: w(req) }));
    if (f) {
      row.append(make("a", { class: "btn btn-yellow", href: link(f.file), download: true, text: w("dl_button") }),
        make("p", { text: w("meta", f.version || version || "", size(f.size)) }));
      const s = sha(f.sha256); if (s) row.append(s);
    } else {
      row.append(make("p", { text: w("soon") }));
    }
    box.append(row);
  }

  const button = document.querySelector("[data-hero-get]");
  const meta = document.querySelector("[data-hero-meta]");
  const mac = clientFile("macos"), win = clientFile("windows-x64");
  const mine = SYSTEM === "windows" ? win : SYSTEM === "mac" ? mac : null;
  if (mine) {
    button.textContent = w(SYSTEM === "windows" ? "get_win" : "get_mac");
    button.setAttribute("href", link(mine.file));
    button.setAttribute("download", "");
    meta.textContent = SYSTEM === "windows" ? w("meta", mine.version || version || "", size(mine.size)) : w("hero_meta_mac", mine.version || version || "", size(mine.size));
  } else {
    button.textContent = w("get_launcher");
    button.setAttribute("href", "#download");
    button.removeAttribute("download");
    meta.textContent = SYSTEM === "windows" && mac ? w("hero_meta_win_soon") : mac ? "" : catalog ? w("hero_meta_none") : "";
  }
}

function render() {
  words();
  games();
  downloads();
}

document.querySelector("[data-lang-switch]").addEventListener("click", () => {
  lang = lang === "ko" ? "en" : "ko";
  try { localStorage.setItem("zeklo-lang", lang); } catch (_) {}
  render();
});

// The hero button jumps to the download list when there is nothing to download directly; put focus there too.
document.querySelector("[data-hero-get]").addEventListener("click", e => {
  if (e.currentTarget.getAttribute("href") === "#download") setTimeout(() => document.getElementById("download").focus({ preventScroll: true }), 0);
});

render();
fetch("catalog.json", { cache: "no-cache", credentials: "omit" })
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(c => { catalog = c && typeof c === "object" ? c : { games: [] }; })
  .catch(() => { failed = true; })
  .finally(render);
