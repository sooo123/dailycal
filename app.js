{\rtf1\ansi\ansicpg949\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 /* ============\
   KST Date utils\
   ============ */\
const WEEK = ["\uc0\u51068 ","\u50900 ","\u54868 ","\u49688 ","\u47785 ","\u44552 ","\u53664 "];\
const pad2 = (n) => String(n).padStart(2,"0");\
\
// KST \uc0\u44256 \u51221  "\u50724 \u45720 " (\u48652 \u46972 \u50864 \u51200  TZ \u47924 \u44288 )\
function todayKST()\{\
  const now = new Date();\
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);\
  const kst = new Date(utc + 9 * 60 * 60000);\
  return new Date(Date.UTC(kst.getUTCFullYear(), kst.getUTCMonth(), kst.getUTCDate()));\
\}\
function addDays(d, n)\{ const x = new Date(d.getTime()); x.setUTCDate(x.getUTCDate()+n); return x; \}\
function ymd(d)\{ return `$\{d.getUTCFullYear()\}-$\{pad2(d.getUTCMonth()+1)\}-$\{pad2(d.getUTCDate())\}`; \}\
function md(d)\{ return `$\{pad2(d.getUTCMonth()+1)\}-$\{pad2(d.getUTCDate())\}`; \}\
function titleDate(d)\{ return `$\{d.getUTCFullYear()\}.$\{pad2(d.getUTCMonth()+1)\}.$\{pad2(d.getUTCDate())\}`; \}\
function subDate(d)\{\
  const w = WEEK[new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())).getUTCDay()];\
  return `$\{w\}\uc0\u50836 \u51068 `;\
\}\
function monthLabel(y, m0)\{ return `$\{y\}\uc0\u45380  $\{m0+1\}\u50900 `; \}\
function startOfMonth(y, m0)\{ return new Date(Date.UTC(y, m0, 1)); \}\
function daysInMonth(y, m0)\{\
  const a = new Date(Date.UTC(y, m0, 1));\
  const b = new Date(Date.UTC(y, m0+1, 1));\
  return Math.round((b-a)/(24*60*60*1000));\
\}\
\
/* ============\
   Storage keys\
   ============ */\
const LS = \{\
  theme: "dailycal_theme",\
  font: "dailycal_font",\
  last: "dailycal_last_date",\
  favs: "dailycal_favs",\
  memo: (key) => `dailycal_memo_$\{key\}`,\
\};\
const loadJSON = (k, fallback) => \{ try\{ const v = localStorage.getItem(k); return v?JSON.parse(v):fallback; \}catch\{ return fallback; \} \};\
const saveJSON = (k, v) => localStorage.setItem(k, JSON.stringify(v));\
const loadFavs = () => loadJSON(LS.favs, []);\
const isFav = (key) => loadFavs().includes(key);\
function toggleFav(key)\{\
  const favs = loadFavs();\
  const i = favs.indexOf(key);\
  if(i>=0) favs.splice(i,1);\
  else favs.unshift(key);\
  saveJSON(LS.favs, [...new Set(favs)]);\
\}\
function hasMemo(key)\{\
  const v = localStorage.getItem(LS.memo(key));\
  return !!(v && v.trim().length);\
\}\
\
/* ============\
   Quotes (Demo)\
   - \uc0\u50868 \u50689 : \u44160 \u49688 \u46108  \u45936 \u51060 \u53552 \u47196  \u44368 \u52404  \u44428 \u51109 \
   - \uc0\u53412 : "MM-DD"\u47196  \u47588 \u45380  \u48152 \u48373 \
   ============ */\
const QUOTES = \{\
  "01-01": \{ text:"\uc0\u49352 \u54644 \u51032  \u52395  \u47928 \u51109 \u51008 , \u45208 \u51032  \u54616 \u47336 \u47484  \u52380 \u52380 \u55176  \u48148 \u44988 \u45796 .", source:"\'97 \u49368 \u54540 " \},\
  "01-02": \{ text:"\uc0\u50724 \u45720 \u51032  \u49549 \u46020 \u47484  \u51221 \u54616 \u45716  \u44148 , \u48148 \u44645 \u51060  \u50500 \u45768 \u46972  \u45236  \u54840 \u55137 \u51060 \u45796 .", source:"\'97 \u49368 \u54540 " \},\
  "01-03": \{ text:"\uc0\u54620  \u51460 \u51012  \u50724 \u47000  \u48148 \u46972 \u48372 \u47732 , \u54616 \u47336 \u44032  \u44600 \u50612 \u51652 \u45796 .", source:"\'97 \u49368 \u54540 " \},\
  "01-04": \{ text:"\uc0\u47924 \u50616 \u44032 \u47484  \u51060 \u54644 \u54664 \u45796 \u45716  \u45712 \u45196 \u51008 , \u45824 \u48512 \u48516  \u45734 \u44172  \u50728 \u45796 .", source:"\'97 \u49368 \u54540 " \},\
  "01-05": \{ text:"\uc0\u44536 \u47100 \u50640 \u46020  \u48520 \u44396 \u54616 \u44256 , \u54620  \u47928 \u51109 \u51012  \u45796 \u49884  \u50420 \u45796 .", source:"\'97 \u49368 \u54540 " \},\
  "01-06": \{ text:"\uc0\u49444 \u47749 \u54616 \u51648  \u47803 \u54620  \u47560 \u51020 \u46020  \u47928 \u51109 \u51060  \u46112  \u49688  \u51080 \u45796 .", source:"\'97 \u49368 \u54540 " \},\
  "02-14": \{ text:"\uc0\u51339 \u50500 \u54620 \u45796 \u45716  \u47568 \u51008 , \u44208 \u44397  \u51096  \u46028 \u48372 \u44256  \u49910 \u45796 \u45716  \u46907 \u51060 \u45796 .", source:"\'97 \u49368 \u54540 " \},\
  "03-01": \{ text:"\uc0\u49884 \u51089 \u51008  \u50616 \u51228 \u45208  \u51089 \u44256 , \u44536 \u47000 \u49436  \u45908  \u54869 \u49892 \u54616 \u45796 .", source:"\'97 \u49368 \u54540 " \},\
  "04-12": \{ text:"\uc0\u48148 \u46988 \u51060  \u48148 \u45068 \u47732 , \u45208 \u51032  \u47928 \u51109 \u46020  \u48148 \u45072 \u45796 .", source:"\'97 \u49368 \u54540 " \},\
  "06-21": \{ text:"\uc0\u50668 \u47492 \u51008  \u53356 \u44172  \u50724 \u51648  \u50506 \u45716 \u45796 . \u52380 \u52380 \u55176  \u44600 \u50612 \u51652 \u45796 .", source:"\'97 \u49368 \u54540 " \},\
  "09-09": \{ text:"\uc0\u51312 \u44552  \u45734 \u50612 \u46020  \u44316 \u52270 \u45796 . \u50724 \u45720 \u51008  \u50724 \u45720 \u51032  \u47787 \u51060  \u51080 \u45796 .", source:"\'97 \u49368 \u54540 " \},\
  "12-31": \{ text:"\uc0\u45149 \u45236 \u51648  \u47803 \u54620  \u47928 \u51109 \u51008 , \u45236 \u45380 \u51032  \u49884 \u51089 \u51060  \u46108 \u45796 .", source:"\'97 \u49368 \u54540 " \},\
\};\
function getQuoteForDate(d)\{\
  const k = md(d);\
  if(QUOTES[k]) return QUOTES[k];\
\
  // fallback: \uc0\u45216 \u51676  \u44592 \u48152  \u50504 \u51221  \u49373 \u49457 (\u49368 \u54540 \u50857 )\
  const y = d.getUTCFullYear(), m = d.getUTCMonth()+1, dd = d.getUTCDate();\
  const seed = (y*10000 + m*100 + dd) >>> 0;\
  const pool = [\
    "\uc0\u50724 \u45720 \u51008  \u47928 \u51109 \u51012  \u54620  \u48264  \u45908  \u52380 \u52380 \u55176  \u51069 \u50612 \u48376 \u45796 .",\
    "\uc0\u54616 \u47336 \u45716  \u51687 \u51648 \u47564 , \u54620  \u51460 \u51008  \u44618 \u45796 .",\
    "\uc0\u51648 \u44552 \u51032  \u44592 \u48516 \u51012  \u51060 \u47492  \u48537 \u51060 \u47732 , \u51312 \u44552  \u44032 \u48316 \u50892 \u51652 \u45796 .",\
    "\uc0\u50756 \u48317  \u45824 \u49888  \u48152 \u48373 \u51060  \u45208 \u47484  \u47564 \u46304 \u45796 .",\
    "\uc0\u50612 \u51228 \u51032  \u45208 \u50752  \u50724 \u45720 \u51032  \u45208 \u45716  \u44057 \u51008  \u49324 \u46988 \u51068  \u54596 \u50836 \u44032  \u50630 \u45796 .",\
    "\uc0\u51089 \u51008  \u49440 \u53469 \u51060  \u54616 \u47336 \u51032  \u44208 \u51012  \u48148 \u44988 \u45796 .",\
    "\uc0\u47924 \u49900 \u55176  \u51648 \u45208 \u52828  \u44163 \u50640  \u51032 \u48120 \u44032  \u49704 \u50612  \u51080 \u45796 .",\
    "\uc0\u49373 \u44033 \u51060  \u47566 \u51012 \u49688 \u47197 , \u54840 \u55137 \u51008  \u45908  \u45800 \u49692 \u54644 \u51256 \u50556  \u54620 \u45796 .",\
    "\uc0\u47568 \u51060  \u50504  \u46104 \u47732 , \u51201 \u50612 \u46160 \u47732  \u46108 \u45796 .",\
    "\uc0\u50724 \u45720 \u51032  \u47928 \u51109 \u51008  \u50724 \u45720 \u47564 \u51032  \u50728 \u46020 \u47484  \u44032 \u51652 \u45796 ."\
  ];\
  return \{ text: pool[seed % pool.length], source: "\'97 \uc0\u45936 \u47784  \u49373 \u49457 " \};\
\}\
\
/* ============\
   DOM\
   ============ */\
const content = document.getElementById("content");\
const tabs = [...document.querySelectorAll(".tab")];\
const toast = document.getElementById("toast");\
\
const escapeHtml = (str) => String(str)\
  .replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")\
  .replaceAll('"',"&quot;").replaceAll("'","&#039;");\
\
function showToast(msg)\{\
  toast.textContent = msg;\
  toast.classList.add("on");\
  setTimeout(()=>toast.classList.remove("on"), 900);\
\}\
\
/* ============\
   Theme & font\
   ============ */\
function setTheme(t)\{\
  document.documentElement.setAttribute("data-theme", t);\
  localStorage.setItem(LS.theme, t);\
\}\
function initTheme()\{ setTheme(localStorage.getItem(LS.theme) || "dark"); \}\
function setFont(px)\{\
  document.documentElement.style.setProperty("--font", px + "px");\
  localStorage.setItem(LS.font, String(px));\
\}\
function initFont()\{\
  const saved = Number(localStorage.getItem(LS.font) || 18);\
  const px = Math.min(22, Math.max(15, saved || 18));\
  document.getElementById("fontRange").value = String(px);\
  setFont(px);\
\}\
\
/* ============\
   App state\
   ============ */\
let state = \{\
  route: "daily",\
  focus: (() => \{\
    const saved = localStorage.getItem(LS.last);\
    if(saved)\{\
      const [y,m,d] = saved.split("-").map(Number);\
      if(y&&m&&d) return new Date(Date.UTC(y,m-1,d));\
    \}\
    return todayKST();\
  \})(),\
  monthCursor: null,\
  yearCursor: null,\
\};\
function persistFocus()\{ localStorage.setItem(LS.last, ymd(state.focus)); \}\
\
/* ============\
   Routing & render\
   ============ */\
function setRoute(route)\{\
  state.route = route;\
  tabs.forEach(t => t.dataset.on = String(t.dataset.route === route));\
  render();\
\}\
function render()\{\
  persistFocus();\
\
  const view = document.createElement("div");\
  view.className = "view";\
  if(state.route === "daily") view.appendChild(renderDaily());\
  if(state.route === "month") view.appendChild(renderMonth());\
  if(state.route === "year") view.appendChild(renderYear());\
  if(state.route === "saved") view.appendChild(renderSaved());\
\
  content.innerHTML = "";\
  content.appendChild(view);\
\}\
\
function renderDaily()\{\
  const wrap = document.createElement("div");\
\
  const head = document.createElement("div");\
  head.className = "block";\
  head.innerHTML = `\
    <div class="row">\
      <div>\
        <div class="dateTitle">$\{titleDate(state.focus)\}</div>\
        <div class="dateSub">$\{subDate(state.focus)\}</div>\
      </div>\
      <div class="navbtns">\
        <button class="ghost" id="prevDay">\uc0\u8592 </button>\
        <button class="ghost" id="nextDay">\uc0\u8594 </button>\
      </div>\
    </div>\
  `;\
  wrap.appendChild(head);\
\
  const q = getQuoteForDate(state.focus);\
  const key = ymd(state.focus);\
\
  const quote = document.createElement("div");\
  quote.className = "block";\
  quote.style.marginTop = "12px";\
  quote.innerHTML = `\
    <div class="quote">$\{escapeHtml(q.text)\}</div>\
    <div class="source">\
      <div class="muted">\uc0\u52636 \u52376  $\{escapeHtml(q.source || "\'97")\}</div>\
      <div class="actions">\
        <button class="ghost" id="copyBtn">\uc0\u48373 \u49324 </button>\
        <button class="heart" id="favBtn" data-on="$\{isFav(key)\}" aria-label="\uc0\u51339 \u50500 \u50836 ">\u9829 </button>\
      </div>\
    </div>\
  `;\
  wrap.appendChild(quote);\
\
  const memo = document.createElement("div");\
  memo.className = "block";\
  memo.style.marginTop = "12px";\
  memo.innerHTML = `\
    <div class="row">\
      <div class="h2">\uc0\u44592 \u47197 </div>\
      <div class="muted small">\uc0\u51088 \u46041  \u51200 \u51109  \'b7 \u44592 \u44592  \u47196 \u52972  \u51200 \u51109 </div>\
    </div>\
    <div style="height:10px"></div>\
    <textarea id="memoArea" placeholder="\uc0\u50724 \u45720  \u47928 \u51109 \u50640  \u45824 \u54620  \u47700 \u47784 /\u54596 \u49324 \u47484  \u45224 \u44200 \u48372 \u49464 \u50836 .">$\{escapeHtml(localStorage.getItem(LS.memo(key)) || "")\}</textarea>\
    <div style="height:10px"></div>\
    <div class="row">\
      <button class="ghost" id="gotoMonth">\uc0\u50900 \u44036 \u50640 \u49436  \u48372 \u44592 </button>\
      <button class="ghost" id="gotoYear">\uc0\u50672 \u44036 \u50640 \u49436  \u48372 \u44592 </button>\
    </div>\
  `;\
  wrap.appendChild(memo);\
\
  queueMicrotask(() => \{\
    document.getElementById("prevDay").onclick = () => \{ state.focus = addDays(state.focus,-1); render(); \};\
    document.getElementById("nextDay").onclick = () => \{ state.focus = addDays(state.focus,+1); render(); \};\
\
    document.getElementById("favBtn").onclick = (e) => \{\
      toggleFav(key);\
      e.currentTarget.dataset.on = String(isFav(key));\
      showToast(isFav(key) ? "\uc0\u51200 \u51109 \u46120 " : "\u54644 \u51228 \u46120 ");\
    \};\
\
    document.getElementById("copyBtn").onclick = async () => \{\
      const text = `$\{q.text\}\\n$\{q.source ? q.source : ""\}`.trim();\
      try\{ await navigator.clipboard.writeText(text); showToast("\uc0\u48373 \u49324  \u50756 \u47308 "); \}\
      catch\{ showToast("\uc0\u48373 \u49324  \u44428 \u54620  \u50630 \u51020 "); \}\
    \};\
\
    document.getElementById("memoArea").oninput = (e) => \{\
      localStorage.setItem(LS.memo(key), e.target.value);\
    \};\
\
    document.getElementById("gotoMonth").onclick = () => \{\
      state.monthCursor = \{ y: state.focus.getUTCFullYear(), m0: state.focus.getUTCMonth() \};\
      setRoute("month");\
    \};\
    document.getElementById("gotoYear").onclick = () => \{\
      state.yearCursor = state.focus.getUTCFullYear();\
      setRoute("year");\
    \};\
  \});\
\
  attachSwipeDaily(wrap);\
  return wrap;\
\}\
\
function attachSwipeDaily(root)\{\
  let x0=null, y0=null, t0=0;\
  root.addEventListener("touchstart", (e) => \{\
    if(!e.touches || e.touches.length!==1) return;\
    x0=e.touches[0].clientX; y0=e.touches[0].clientY; t0=Date.now();\
  \}, \{passive:true\});\
  root.addEventListener("touchend", (e) => \{\
    if(x0===null) return;\
    const dt=Date.now()-t0;\
    const x1=e.changedTouches[0].clientX;\
    const y1=e.changedTouches[0].clientY;\
    const dx=x1-x0, dy=y1-y0;\
    x0=null; y0=null;\
    if(dt>600) return;\
    if(Math.abs(dx)<70) return;\
    if(Math.abs(dy)>80) return;\
    state.focus = dx>0 ? addDays(state.focus,-1) : addDays(state.focus,+1);\
    render();\
  \}, \{passive:true\});\
\}\
\
function renderMonth()\{\
  const wrap = document.createElement("div");\
  const y = (state.monthCursor?.y ?? state.focus.getUTCFullYear());\
  const m0 = (state.monthCursor?.m0 ?? state.focus.getUTCMonth());\
  const dim = daysInMonth(y, m0);\
  const startDow = new Date(Date.UTC(y, m0, 1)).getUTCDay();\
\
  const prev = m0===0 ? \{y:y-1,m0:11\} : \{y:y,m0:m0-1\};\
  const next = m0===11 ? \{y:y+1,m0:0\} : \{y:y,m0:m0+1\};\
\
  const head = document.createElement("div");\
  head.className = "block";\
  head.innerHTML = `\
    <div class="row">\
      <div>\
        <div class="h2">$\{monthLabel(y, m0)\}</div>\
        <div class="muted small">\uc0\u45216 \u51676 \u47484  \u53485 \u54616 \u47732  \u51068 \u44036  \u54868 \u47732 \u51004 \u47196  \u51060 \u46041 </div>\
      </div>\
      <div class="navbtns">\
        <button class="ghost" id="prevMonth">\uc0\u8592 </button>\
        <button class="ghost" id="nextMonth">\uc0\u8594 </button>\
      </div>\
    </div>\
  `;\
  wrap.appendChild(head);\
\
  const cal = document.createElement("div");\
  cal.className = "block";\
  cal.style.marginTop = "12px";\
  cal.innerHTML = `\
    <div class="week">\
      <div>\uc0\u51068 </div><div>\u50900 </div><div>\u54868 </div><div>\u49688 </div><div>\u47785 </div><div>\u44552 </div><div>\u53664 </div>\
    </div>\
    <div class="grid" id="grid"></div>\
  `;\
  wrap.appendChild(cal);\
\
  const grid = cal.querySelector("#grid");\
  const totalCells = 42;\
  const today = todayKST();\
  const focusKey = ymd(state.focus);\
\
  const prevDim = daysInMonth(prev.y, prev.m0);\
\
  for(let i=0;i<totalCells;i++)\{\
    const dayIndex = i - startDow + 1;\
    let dObj, muted=false;\
\
    if(dayIndex < 1)\{\
      dObj = new Date(Date.UTC(prev.y, prev.m0, prevDim + dayIndex));\
      muted=true;\
    \}else if(dayIndex > dim)\{\
      dObj = new Date(Date.UTC(next.y, next.m0, dayIndex - dim));\
      muted=true;\
    \}else\{\
      dObj = new Date(Date.UTC(y, m0, dayIndex));\
    \}\
\
    const k = ymd(dObj);\
    const q = getQuoteForDate(dObj);\
\
    const cell = document.createElement("div");\
    cell.className = "cell";\
    cell.dataset.muted = String(muted);\
    cell.dataset.today = String(ymd(today)===k);\
    cell.dataset.selected = String(focusKey===k);\
\
    const badgeOn = isFav(k) || hasMemo(k);\
\
    cell.innerHTML = `\
      <div class="num">\
        <span>$\{dObj.getUTCDate()\}</span>\
        <span class="badge" data-off="$\{!badgeOn\}"></span>\
      </div>\
      <div class="preview">$\{escapeHtml(q.text)\}</div>\
    `;\
    cell.onclick = () => \{\
      state.focus = dObj;\
      state.monthCursor = \{y, m0\};\
      setRoute("daily");\
    \};\
    grid.appendChild(cell);\
  \}\
\
  queueMicrotask(() => \{\
    document.getElementById("prevMonth").onclick = () => \{ state.monthCursor = prev; render(); content.scrollTo(\{top:0,behavior:"smooth"\}); \};\
    document.getElementById("nextMonth").onclick = () => \{ state.monthCursor = next; render(); content.scrollTo(\{top:0,behavior:"smooth"\}); \};\
  \});\
\
  return wrap;\
\}\
\
function renderYear()\{\
  const wrap = document.createElement("div");\
  const year = state.yearCursor ?? state.focus.getUTCFullYear();\
\
  const head = document.createElement("div");\
  head.className = "block";\
  head.innerHTML = `\
    <div class="row">\
      <div>\
        <div class="h2">$\{year\}\uc0\u45380 </div>\
        <div class="muted small">\uc0\u50900  \u52852 \u46300 \u47484  \u53485 \u54616 \u47732  \u50900 \u44036  \u48624 \u47196  \u51060 \u46041 </div>\
      </div>\
      <div class="navbtns">\
        <button class="ghost" id="prevYear">\uc0\u8592 </button>\
        <button class="ghost" id="nextYear">\uc0\u8594 </button>\
      </div>\
    </div>\
  `;\
  wrap.appendChild(head);\
\
  const grid = document.createElement("div");\
  grid.className = "yearGrid";\
  wrap.appendChild(grid);\
\
  const today = todayKST();\
  for(let m0=0; m0<12; m0++)\{\
    const card = document.createElement("div");\
    card.className = "monthCard";\
\
    const dim = daysInMonth(year, m0);\
    const firstDow = new Date(Date.UTC(year, m0, 1)).getUTCDay();\
    const totalCells = 35;\
\
    let savedCount=0;\
    for(let d=1; d<=dim; d++)\{\
      const k = ymd(new Date(Date.UTC(year, m0, d)));\
      if(isFav(k) || hasMemo(k)) savedCount++;\
    \}\
\
    card.innerHTML = `\
      <div class="mt">\
        <span>$\{m0+1\}\uc0\u50900 </span>\
        <span class="muted small">$\{savedCount ? `\uc0\u51200 \u51109  $\{savedCount\}` : ""\}</span>\
      </div>\
      <div class="mini"></div>\
    `;\
\
    const mini = card.querySelector(".mini");\
    for(let i=0;i<totalCells;i++)\{\
      const dayIndex = i - firstDow + 1;\
      const mcell = document.createElement("div");\
      mcell.className = "mcell";\
      if(dayIndex >= 1 && dayIndex <= dim)\{\
        const dObj = new Date(Date.UTC(year, m0, dayIndex));\
        const k = ymd(dObj);\
        const on = isFav(k) || hasMemo(k) || k===ymd(today) || k===ymd(state.focus);\
        mcell.dataset.on = String(on);\
      \}else\{\
        mcell.dataset.on = "false";\
        mcell.style.opacity = ".45";\
      \}\
      mini.appendChild(mcell);\
    \}\
\
    card.onclick = () => \{ state.monthCursor = \{y:year, m0\}; setRoute("month"); \};\
    grid.appendChild(card);\
  \}\
\
  const actions = document.createElement("div");\
  actions.className = "block";\
  actions.style.marginTop = "12px";\
  actions.innerHTML = `\
    <div class="row">\
      <button class="ghost" id="jumpThisYear">\uc0\u50732 \u54644 \u47196 </button>\
      <button class="ghost" id="jumpFocusMonth">\uc0\u49440 \u53469  \u50900 \u47196 </button>\
      <button class="ghost" id="jumpTodayDaily">\uc0\u50724 \u45720  \u51068 \u44036 </button>\
    </div>\
  `;\
  wrap.appendChild(actions);\
\
  queueMicrotask(() => \{\
    document.getElementById("prevYear").onclick = () => \{ state.yearCursor = year-1; render(); content.scrollTo(\{top:0,behavior:"smooth"\}); \};\
    document.getElementById("nextYear").onclick = () => \{ state.yearCursor = year+1; render(); content.scrollTo(\{top:0,behavior:"smooth"\}); \};\
    document.getElementById("jumpThisYear").onclick = () => \{ state.yearCursor = todayKST().getUTCFullYear(); render(); \};\
    document.getElementById("jumpFocusMonth").onclick = () => \{ state.monthCursor = \{y:state.focus.getUTCFullYear(), m0:state.focus.getUTCMonth()\}; setRoute("month"); \};\
    document.getElementById("jumpTodayDaily").onclick = () => \{ state.focus = todayKST(); setRoute("daily"); \};\
  \});\
\
  return wrap;\
\}\
\
function renderSaved()\{\
  const wrap = document.createElement("div");\
\
  const head = document.createElement("div");\
  head.className = "block";\
  head.innerHTML = `\
    <div class="row">\
      <div>\
        <div class="h2">\uc0\u51200 \u51109 </div>\
        <div class="muted small">\uc0\u51339 \u50500 \u50836 (\u9829 ) / \u44592 \u47197 (\u9998 ) \u47784 \u50500 \u48372 \u44592 </div>\
      </div>\
      <div class="navbtns">\
        <button class="ghost" id="exportBtn">\uc0\u45236 \u48372 \u45236 \u44592 </button>\
        <button class="ghost" id="clearBtn">\uc0\u52488 \u44592 \u54868 </button>\
      </div>\
    </div>\
  `;\
  wrap.appendChild(head);\
\
  const favs = loadFavs();\
  const memoKeys = [];\
  for(let i=0;i<localStorage.length;i++)\{\
    const k = localStorage.key(i);\
    if(k && k.startsWith("dailycal_memo_"))\{\
      const dateKey = k.replace("dailycal_memo_","");\
      const v = localStorage.getItem(k) || "";\
      if(v.trim().length) memoKeys.push(dateKey);\
    \}\
  \}\
\
  const union = new Map();\
  favs.forEach(k => union.set(k, \{fav:true, memo:hasMemo(k)\}));\
  memoKeys.forEach(k => union.set(k, \{fav:isFav(k), memo:true\}));\
\
  const items = [...union.entries()]\
    .map(([k, flags]) => (\{k, ...flags\}))\
    .sort((a,b) => (a.k < b.k ? 1 : -1));\
\
  const list = document.createElement("div");\
  list.className = "block";\
  list.style.marginTop = "12px";\
  list.innerHTML = `\
    <div class="row">\
      <div class="h2">\uc0\u47784 \u50500 \u48372 \u44592 </div>\
      <div class="muted small">$\{items.length\}\uc0\u44060 </div>\
    </div>\
    <div class="list" id="savedList"></div>\
  `;\
  wrap.appendChild(list);\
\
  const savedList = list.querySelector("#savedList");\
  if(items.length === 0)\{\
    const empty = document.createElement("div");\
    empty.className = "muted small";\
    empty.style.marginTop = "12px";\
    empty.textContent = "\uc0\u50500 \u51649  \u51200 \u51109 \u46108  \u54637 \u47785 \u51060  \u50630 \u50612 \u50836 . \u51068 \u44036  \u54868 \u47732 \u50640 \u49436  \u9829  \u46608 \u45716  \u44592 \u47197 \u51012  \u45224 \u44200 \u48372 \u49464 \u50836 .";\
    savedList.appendChild(empty);\
  \}else\{\
    items.forEach(it => \{\
      const [y,m,d] = it.k.split("-").map(Number);\
      const dObj = new Date(Date.UTC(y,m-1,d));\
      const q = getQuoteForDate(dObj);\
\
      const card = document.createElement("div");\
      card.className = "item";\
      card.innerHTML = `\
        <div class="itop">\
          <div class="idate">$\{titleDate(dObj)\} ($\{subDate(dObj)\})</div>\
          <div class="muted small">$\{it.fav ? "\uc0\u9829  " : ""\}$\{it.memo ? "\u9998 " : ""\}</div>\
        </div>\
        <div class="iq">$\{escapeHtml(q.text)\}</div>\
      `;\
      card.onclick = () => \{ state.focus = dObj; setRoute("daily"); \};\
      savedList.appendChild(card);\
    \});\
  \}\
\
  queueMicrotask(() => \{\
    document.getElementById("exportBtn").onclick = exportData;\
    document.getElementById("clearBtn").onclick = () => \{\
      if(!confirm("\uc0\u51339 \u50500 \u50836 /\u47700 \u47784 \u47484  \u47784 \u46160  \u52488 \u44592 \u54868 \u54624 \u44620 \u50836 ? (\u46104 \u46028 \u47540  \u49688  \u50630 \u51020 )")) return;\
      const rm = [];\
      for(let i=0;i<localStorage.length;i++)\{\
        const k = localStorage.key(i);\
        if(k && k.startsWith("dailycal_memo_")) rm.push(k);\
      \}\
      rm.forEach(k => localStorage.removeItem(k));\
      localStorage.removeItem(LS.favs);\
      showToast("\uc0\u52488 \u44592 \u54868  \u50756 \u47308 ");\
      render();\
    \};\
  \});\
\
  return wrap;\
\}\
\
function exportData()\{\
  const memos = \{\};\
  for(let i=0;i<localStorage.length;i++)\{\
    const k = localStorage.key(i);\
    if(k && k.startsWith("dailycal_memo_"))\{\
      const dateKey = k.replace("dailycal_memo_","");\
      const v = localStorage.getItem(k) || "";\
      if(v.trim().length) memos[dateKey] = v;\
    \}\
  \}\
  const payload = \{ exportedAt: new Date().toISOString(), favs: loadFavs(), memos \};\
  const blob = new Blob([JSON.stringify(payload, null, 2)], \{type:"application/json"\});\
  const url = URL.createObjectURL(blob);\
  const a = document.createElement("a");\
  a.href = url;\
  a.download = "dailycal_export.json";\
  a.click();\
  URL.revokeObjectURL(url);\
  showToast("\uc0\u45236 \u48372 \u45236 \u44592  \u49373 \u49457 ");\
\}\
\
/* ============\
   PWA: Service Worker + Install prompt\
   ============ */\
async function registerSW()\{\
  if(!("serviceWorker" in navigator)) return;\
  try\{\
    const reg = await navigator.serviceWorker.register("./sw.js");\
    // \uc0\u50629 \u45936 \u51060 \u53944  \u44048 \u51648 (\u44036 \u45800 )\
    reg.addEventListener("updatefound", () => \{\
      const nw = reg.installing;\
      if(!nw) return;\
      nw.addEventListener("statechange", () => \{\
        if(nw.state === "installed" && navigator.serviceWorker.controller)\{\
          showToast("\uc0\u50629 \u45936 \u51060 \u53944  \u51080 \u51020  \'b7 \u49352 \u47196 \u44256 \u52840  \u44428 \u51109 ");\
        \}\
      \});\
    \});\
  \}catch\{\
    // ignore\
  \}\
\}\
\
let deferredPrompt = null;\
function initInstallBanner()\{\
  const box = document.getElementById("install");\
  const btnInstall = document.getElementById("btnInstall");\
  const btnClose = document.getElementById("btnInstallClose");\
\
  window.addEventListener("beforeinstallprompt", (e) => \{\
    e.preventDefault();\
    deferredPrompt = e;\
    box.hidden = false;\
  \});\
\
  btnInstall.onclick = async () => \{\
    if(!deferredPrompt) return;\
    box.hidden = true;\
    deferredPrompt.prompt();\
    await deferredPrompt.userChoice;\
    deferredPrompt = null;\
  \};\
\
  btnClose.onclick = () => \{ box.hidden = true; \};\
\}\
\
/* ============\
   Boot\
   ============ */\
function initUI()\{\
  tabs.forEach(t => \{\
    t.onclick = () => setRoute(t.dataset.route);\
  \});\
\
  document.getElementById("btnToday").onclick = () => \{\
    state.focus = todayKST();\
    state.monthCursor = \{ y: state.focus.getUTCFullYear(), m0: state.focus.getUTCMonth() \};\
    state.yearCursor = state.focus.getUTCFullYear();\
    showToast("\uc0\u50724 \u45720 \u47196  \u51060 \u46041 ");\
    render();\
  \};\
\
  document.getElementById("btnTheme").onclick = () => \{\
    const cur = document.documentElement.getAttribute("data-theme") || "dark";\
    setTheme(cur === "dark" ? "light" : "dark");\
  \};\
\
  document.getElementById("fontRange").oninput = (e) => setFont(Number(e.target.value));\
\}\
\
(function boot()\{\
  initTheme();\
  initFont();\
  initUI();\
\
  state.monthCursor = \{ y: state.focus.getUTCFullYear(), m0: state.focus.getUTCMonth() \};\
  state.yearCursor = state.focus.getUTCFullYear();\
\
  tabs.forEach(t => t.dataset.on = String(t.dataset.route === state.route));\
  render();\
\
  registerSW();\
  initInstallBanner();\
\})();\
}