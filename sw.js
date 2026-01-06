{\rtf1\ansi\ansicpg949\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const CACHE = "dailycal-v2";\
const ASSETS = [\
  "./",\
  "./index.html",\
  "./app.css",\
  "./app.js",\
  "./manifest.webmanifest"\
];\
\
self.addEventListener("install", (e) => \{\
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));\
\});\
\
self.addEventListener("activate", (e) => \{\
  e.waitUntil(\
    caches.keys().then(keys =>\
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))\
    )\
  );\
\});\
\
self.addEventListener("fetch", (e) => \{\
  const req = e.request;\
  const url = new URL(req.url);\
\
  // \uc0\u44057 \u51008  origin\u47564  \u52880 \u49905  \u51204 \u47029  \u51201 \u50857 \
  if (url.origin !== location.origin) return;\
\
  // HTML\uc0\u51008  \u45348 \u53944 \u50892 \u53356  \u50864 \u49440 (\u50629 \u45936 \u51060 \u53944  \u48152 \u50689 ), \u49892 \u54056  \u49884  \u52880 \u49884 \
  if (req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html")) \{\
    e.respondWith(\
      fetch(req).then((res) => \{\
        const copy = res.clone();\
        caches.open(CACHE).then(c => c.put("./", copy));\
        return res;\
      \}).catch(() => caches.match("./"))\
    );\
    return;\
  \}\
\
  // \uc0\u44536  \u50808 \u45716  \u52880 \u49884  \u50864 \u49440 \
  e.respondWith(\
    caches.match(req).then((cached) => cached || fetch(req).then((res) => \{\
      const copy = res.clone();\
      caches.open(CACHE).then((c) => c.put(req, copy));\
      return res;\
    \}))\
  );\
\});\
}