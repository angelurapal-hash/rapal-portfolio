
/* =====================================================
   CEBU EDUCATIONAL TOUR - SCRIPT
   Photo filenames are matched to the actual folders.
   ===================================================== */

const TRIP = {
  name: "Angelu Rapal",
  course: "BS Information Technology",
  school: "HCDC",
  year: "2026",

  days: [
    {
      label: "Day 1",
      date: "Add date",
      theme: "Software and coworking",
      companies: [
        {
          name: "Mariosoft Cebu",
          folder: "day1-mariosoft",
          about: "Our first stop and our first look at how a software company runs day to day.",
          reflection: "Seeing real developers at work made the things we study in class feel real. I learned that teamwork matters as much as coding."
        },
        {
          name: "Cubeworks",
          folder: "day1-cubeworks",
          about: "A busy workspace where different tech teams share one roof.",
          reflection: "The workspace showed me how many different IT paths there are. It helped me picture where I could fit in after graduation."
        }
      ]
    },
    {
      label: "Day 2",
      date: "Add date",
      theme: "IT services and tech",
      companies: [
        {
          name: "Rivan IT",
          folder: "day2-rivan-it",
          about: "An IT company that showed us how services are delivered to clients.",
          reflection: "I saw how communication and problem solving keep client projects moving. Good skills and a good attitude go together."
        },
        {
          name: "Mata",
          folder: "day2-mata",
          about: "A tech team that talked to us about their work and culture.",
          reflection: "Their culture stood out to me: people there look like they enjoy what they do. That is the kind of workplace I want."
        }
      ]
    },
    {
      label: "Day 3",
      date: "Add date",
      theme: "Industry and government tech",
      companies: [
        {
          name: "Sansan",
          folder: "day3-sansan",
          about: "A global tech company with a very modern working environment.",
          reflection: "Sansan showed me how big companies use technology to solve everyday business problems. It made me want to keep learning new tools."
        },
        {
          name: "PAGASA",
          folder: "day3-pagasa",
          about: "The weather agency, where we saw technology used for public safety.",
          reflection: "I never thought data and technology could protect so many people. IT is more than apps and websites."
        }
      ]
    }
  ],

  album: [
    { file: "1", caption: "Add a caption" },
    { file: "2", caption: "Add a caption" },
    { file: "3", caption: "Add a caption" },
    { file: "4", caption: "Add a caption" },
    { file: "5", caption: "Add a caption" },
    { file: "6", caption: "Add a caption" },
    { file: "7", caption: "Add a caption" },
    { file: "8", caption: "Add a caption" }
  ],

  finalThoughts: "This tour showed me what working in IT really looks like and made me more excited to finish my studies. Thank you to every company that welcomed us, and to everyone who made the trip happen."
};


/* =====================================================
   ACTUAL PHOTO FILENAMES
   ===================================================== */

const PHOTO_FILES = {
  "day1-mariosoft": ["1", "2", "3", "4"],
  "day1-cubeworks": ["11", "22", "33", "44"],
  "day2-rivan-it": ["111", "222", "333", "444"],
  "day2-mata": ["1111", "2222", "3333", "4444"],
  "day3-pagasa": ["1.11", "2.22", "3.33", "4.44"],
  "day3-sansan": ["1.1", "2.2", "3.3", "4.4"]
};


/* ================= HELPERS ================= */

const $ = (s, r = document) => r.querySelector(s);

const el = (tag, cls, html) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
};

document.querySelectorAll("[data-bind]").forEach(n => {
  n.textContent = TRIP[n.dataset.bind] || "";
});

const EXTS = ["jpg", "jpeg", "png", "webp", "JPG", "PNG"];

function placeholder(path) {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e8f1f8"/>
        <stop offset="1" stop-color="#cfe0ee"/>
      </linearGradient>
    </defs>
    <rect width="800" height="600" fill="url(#g)"/>
    <g fill="none" stroke="#0B2545" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity=".55">
      <rect x="320" y="240" width="160" height="110" rx="16"/>
      <circle cx="400" cy="295" r="30"/>
      <path d="M360 240l12-22h56l12 22"/>
    </g>
    <text x="400" y="410" text-anchor="middle" font-family="sans-serif" font-size="26" font-weight="700" fill="#0B2545">Click to add a photo</text>
    <text x="400" y="448" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#41607f">${path}</text>
  </svg>`;

  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}


/* ================= SAVED PHOTO SWAPS ================= */

const DB = (() => {
  let p;

  const open = () => p || (p = new Promise((res, rej) => {
    if (!window.indexedDB) return rej();

    const r = indexedDB.open("cebu-photos", 1);

    r.onupgradeneeded = () => {
      r.result.createObjectStore("p");
    };

    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  }));

  const tx = (mode, fn) => open().then(db => new Promise((res, rej) => {
    const t = db.transaction("p", mode);
    const rq = fn(t.objectStore("p"));

    t.oncomplete = () => res(rq && rq.result);
    t.onerror = () => rej(t.error);
  }));

  return {
    get: k => tx("readonly", s => s.get(k)).catch(() => null),
    set: (k, v) => tx("readwrite", s => s.put(v, k)).catch(() => null),
    del: k => tx("readwrite", s => s.delete(k)).catch(() => null)
  };
})();


function shrink(file, max = 1800) {
  return new Promise(res => {
    const u = URL.createObjectURL(file);
    const im = new Image();

    im.onload = () => {
      const s = Math.min(1, max / Math.max(im.width, im.height));

      const c = document.createElement("canvas");
      c.width = Math.round(im.width * s);
      c.height = Math.round(im.height * s);

      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u);

      c.toBlob(b => res(b || file), "image/jpeg", .88);
    };

    im.onerror = () => {
      URL.revokeObjectURL(u);
      res(file);
    };

    im.src = u;
  });
}


function applyBlob(f, blob) {
  const img = f.querySelector("img");

  img.onerror = null;
  img.src = URL.createObjectURL(blob);
  img.classList.remove("ph");

  delete img.dataset.ph;
  f.classList.add("custom");
}


function resetFig(f) {
  DB.del(f.dataset.slot);

  f.classList.remove("custom");
  f.querySelector("img").reload();
}


/* ================= IMAGE LOADING ================= */

function makeImg(base, alt) {
  const img = new Image();

  img.alt = alt;
  img.loading = "lazy";
  img.decoding = "async";

  let i = 0;

  const onerr = () => {
    i++;

    if (i < EXTS.length) {
      img.src = `${base}.${EXTS[i]}`;
    } else {
      img.onerror = null;
      img.src = placeholder(`${base} (photo not found)`);
      img.dataset.ph = "1";
      img.classList.add("ph");
    }
  };

  img.reload = () => {
    i = 0;

    delete img.dataset.ph;
    img.classList.remove("ph");

    img.onerror = onerr;
    img.src = `${base}.${EXTS[0]}`;
  };

  img.reload();

  return img;
}


function figure(base, alt, caption) {
  const f = el("figure", "ph-fig");

  f.tabIndex = 0;
  f.setAttribute("role", "button");
  f.setAttribute("aria-label", "Open photo: " + alt);

  f.dataset.caption = caption || alt;
  f.dataset.slot = base;

  f.appendChild(makeImg(base, alt));

  const tools = el(
    "div",
    "ph-tools",
    `<button type="button" class="ph-btn" data-act="change" aria-label="Change photo: ${alt}">Change photo</button>
     <button type="button" class="ph-btn reset" data-act="reset" aria-label="Use original photo">Reset</button>`
  );

  f.appendChild(tools);

  DB.get(base).then(blob => {
    if (blob) applyBlob(f, blob);
  });

  return f;
}


/* ================= BUILD DASHBOARD ================= */

const rand = (a, b) => Math.random() * (b - a) + a;

const photoCount =
  Object.values(PHOTO_FILES).reduce((n, files) => n + files.length, 0)
  + TRIP.album.length;

const companyCount = TRIP.days.reduce(
  (n, d) => n + d.companies.length,
  0
);


/* ================= STATS ================= */

const stats = $("#stats");

[
  [TRIP.days.length, "days"],
  [companyCount, "companies"],
  [photoCount, "photo spots"]
].forEach(([n, l], i) => {
  const s = el("div", "stat", `<b data-count="${n}">0</b><span>${l}</span>`);

  s.style.setProperty("--r", [-4, 3, -2][i] + "deg");
  stats.appendChild(s);
});


/* ================= MARQUEE ================= */

const names = TRIP.days.flatMap(d =>
  d.companies.map(c => c.name)
);

const run = names.map(n =>
  `<span>${n}</span><i></i>`
).join("");

$("#marqueeTrack").innerHTML = run + run + run + run;


/* ================= HERO DAY TICKETS ================= */

const heroDays = $("#heroDays");

TRIP.days.forEach((d, i) => {
  const b = el(
    "button",
    "hero-day",
    `<span class="hd-label">${d.label}</span>
     <span class="hd-names">${d.companies.map(c => c.name).join(" + ")}</span>
     <span class="hd-theme">${d.theme}</span>`
  );

  b.dataset.day = i;

  b.addEventListener("click", () => {
    selectDay(i);
    $("#journey").scrollIntoView({ behavior: "smooth" });
  });

  heroDays.appendChild(b);
});


/* ================= REACTIONS ================= */

const REACTS = [
  ["\u2764\uFE0F", "Loved it"],
  ["\uD83E\uDDE0", "Learned a lot"],
  ["\uD83D\uDCBC", "Could work here"]
];

const getN = k => {
  try {
    return +localStorage.getItem(k) || 0;
  } catch (e) {
    return 0;
  }
};

const setN = (k, v) => {
  try {
    localStorage.setItem(k, v);
  } catch (e) {}
};


/* ================= TABS + PANELS ================= */

const tabs = $("#tabs");
const panels = $("#panels");

TRIP.days.forEach((d, i) => {
  const t = el(
    "button",
    "tab",
    `<b>${d.label}</b><small>${d.date}</small>`
  );

  t.setAttribute("role", "tab");
  t.dataset.i = i;

  t.addEventListener("click", () => selectDay(i));
  tabs.appendChild(t);

  const p = el("div", "panel");

  p.setAttribute("role", "tabpanel");
  p.hidden = true;

  p.appendChild(el("p", "panel-theme hand", d.theme));

  d.companies.forEach(c => {
    const card = el("article", "visit reveal");

    const info = el(
      "div",
      "visit-info",
      `<span class="badge">${d.label}</span>
       <h3>${c.name}</h3>
       <p class="about">${c.about}</p>
       <div class="bubble"><span>My takeaway</span>${c.reflection}</div>`
    );

    const reacts = el("div", "reacts");

    REACTS.forEach(([emo, label], k) => {
      const key = `react:${c.folder}:${k}`;
      let n = getN(key);

      const b = el(
        "button",
        "react",
        `<span class="emo">${emo}</span>${label}<b>${n}</b>`
      );

      b.addEventListener("click", () => {
        n++;
        setN(key, n);

        b.querySelector("b").textContent = n;
        b.classList.remove("pop");

        void b.offsetWidth;
        b.classList.add("pop");
      });

      reacts.appendChild(b);
    });

    info.appendChild(reacts);

    /* PHOTO FILENAME FIX */
    const mosaic = el("div", "mosaic");

    const photoNames = PHOTO_FILES[c.folder] || ["1", "2", "3", "4"];

    photoNames.forEach((fileName, index) => {
      const n = index + 1;

      const f = figure(
        `images/${c.folder}/${fileName}`,
        `${c.name} photo ${n}`,
        `${c.name} · photo ${n}`
      );

      f.style.setProperty(
        "--r",
        rand(-3, 3).toFixed(1) + "deg"
      );

      mosaic.appendChild(f);
    });

    card.append(info, mosaic);
    p.appendChild(card);
  });

  panels.appendChild(p);
});


/* ================= SELECT DAY ================= */

function selectDay(i) {
  document.body.dataset.day = i;

  document.querySelectorAll(".tab").forEach((t, k) => {
    t.classList.toggle("on", k === i);
  });

  document.querySelectorAll(".panel").forEach((p, k) => {
    p.hidden = k !== i;

    if (k === i) {
      p.classList.remove("swap");
      void p.offsetWidth;
      p.classList.add("swap");

      watchReveal(p);
    }
  });
}


/* ================= SCROLL REVEAL ================= */

const io = new IntersectionObserver(
  es => es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  }),
  { threshold: .12 }
);

function watchReveal(root) {
  root.querySelectorAll(".reveal:not(.in)").forEach(n => {
    io.observe(n);
  });
}

selectDay(0);


/* ================= ALBUM ================= */

const grid = $("#albumGrid");

TRIP.album.forEach(a => {
  const f = figure(
    `images/album/${a.file}`,
    a.caption,
    a.caption
  );

  f.classList.add("album-item");

  f.style.setProperty(
    "--r",
    rand(-5, 5).toFixed(1) + "deg"
  );

  f.appendChild(el("figcaption", null, a.caption));
  grid.appendChild(f);
});

$("#shuffleBtn").onclick = () => {
  grid.querySelectorAll(".album-item").forEach(f => {
    f.style.setProperty(
      "--r",
      rand(-7, 7).toFixed(1) + "deg"
    );
  });
};

$("#finalText").textContent = TRIP.finalThoughts;


/* ================= HERO FLOATERS ================= */

const hero = $("#hero");

hero.addEventListener("pointermove", e => {
  const r = hero.getBoundingClientRect();

  const x = (e.clientX - r.left) / r.width - .5;
  const y = (e.clientY - r.top) / r.height - .5;

  hero.querySelectorAll(".float").forEach(f => {
    const d = +f.dataset.depth;

    f.style.translate = `${x * d}px ${y * d}px`;
  });
});


/* ================= JOURNEY PIN ================= */

const spinePin = $("#spinePin");
const jSec = $(".journey-wrap");

function movePin() {
  const r = jSec.getBoundingClientRect();

  const p = Math.min(
    Math.max((innerHeight * .45 - r.top) / r.height, 0),
    1
  );

  spinePin.style.top = (p * 100) + "%";
}

addEventListener("scroll", movePin, { passive: true });
addEventListener("resize", movePin);

movePin();


/* ================= LIGHTBOX ================= */

const lb = $("#lightbox");
const lbImg = $("#lbImg");
const lbCap = $("#lbCap");
const picker = $("#picker");

let group = [];
let idx = 0;
let pendingImg = null;

function openLB(figs, i) {
  if (!figs.length || i < 0) return;

  group = figs;
  idx = i;

  showLB();

  lb.hidden = false;
  document.body.classList.add("noscroll");
}

function showLB() {
  if (!group.length) return;

  const im = group[idx].querySelector("img");

  lbImg.src = im.src;
  lbImg.alt = im.alt;

  lbCap.textContent = group[idx].dataset.caption;
}

function closeLB() {
  lb.hidden = true;
  document.body.classList.remove("noscroll");
}

function step(d) {
  if (!group.length) return;

  const real = group.length;
  idx = (idx + d + real) % real;

  showLB();
}


/* ================= PHOTO CLICK EVENTS ================= */

document.addEventListener("click", e => {
  const btn = e.target.closest(".ph-btn");

  if (btn) {
    e.stopPropagation();

    const bf = btn.closest(".ph-fig");

    if (btn.dataset.act === "change") {
      pendingImg = bf.querySelector("img");
      picker.click();
    } else {
      resetFig(bf);
    }

    return;
  }

  const f = e.target.closest(".ph-fig");

  if (!f) return;

  const img = f.querySelector("img");

  if (img.dataset.ph) {
    pendingImg = img;
    picker.click();
    return;
  }

  const scope = f.closest(".mosaic, .album");

  if (!scope) return;

  const figs = [
    ...scope.querySelectorAll(".ph-fig")
  ].filter(x => !x.querySelector("img").dataset.ph);

  openLB(figs, figs.indexOf(f));
});


document.addEventListener("keydown", e => {
  const f =
    e.target.classList &&
    e.target.classList.contains("ph-fig")
      ? e.target
      : null;

  if (f && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    f.click();
  }

  if (lb.hidden) return;

  if (e.key === "Escape") closeLB();
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});


/* ================= UPLOAD / CHANGE PHOTO ================= */

picker.addEventListener("change", async () => {
  const file = picker.files[0];

  if (!file || !pendingImg) return;

  const f = pendingImg.closest(".ph-fig");
  const blob = await shrink(file);

  applyBlob(f, blob);

  await DB.set(f.dataset.slot, blob);

  picker.value = "";
  pendingImg = null;
});


$("#lbClose").onclick = closeLB;
$("#lbPrev").onclick = () => step(-1);
$("#lbNext").onclick = () => step(1);

lb.addEventListener("click", e => {
  if (e.target === lb) closeLB();
});


/* ================= SCROLL PROGRESS ================= */

addEventListener("scroll", () => {
  const h = document.documentElement;

  const p =
    h.scrollTop /
    (h.scrollHeight - h.clientHeight || 1);

  $("#progressBar").style.width = (p * 100) + "%";
}, { passive: true });


/* ================= INTRO ANIMATION ================= */

const intro = $("#intro");
const app = $("#app");
const pin = $("#pin");
const done = $("#routeDone");
const base = $("#routeBase");

const journeyBtn = $("#journeyBtn");
const status = $("#flightStatus");
const ripple = $("#ripple");

const len = base.getTotalLength();

done.style.strokeDasharray = len;
done.style.strokeDashoffset = len;

let raf;
let timer;
let finished = false;

const reduce = matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;


function placePin(t) {
  const pt = base.getPointAtLength(len * t);

  const lift = Math.sin(Math.PI * t) * 0;

  pin.setAttribute(
    "transform",
    `translate(${pt.x},${pt.y + lift})`
  );

  done.style.strokeDashoffset = len * (1 - t);
}


function land() {
  finished = true;

  placePin(1);

  status.textContent = "Landed in Cebu";

  pin.classList.add("bounce");
  ripple.classList.add("pulse");

  journeyBtn.disabled = false;
  journeyBtn.classList.add("show");
}


function fly() {
  finished = false;

  placePin(0);
  status.textContent = "In flight";

  const dur = reduce ? 1 : 3600;
  const t0 = performance.now();

  const ease = x =>
    x < .5
      ? 2 * x * x
      : 1 - Math.pow(-2 * x + 2, 2) / 2;

  (function tick(now) {
    const t = Math.min((now - t0) / dur, 1);

    placePin(ease(t));

    if (t < 1) {
      raf = requestAnimationFrame(tick);
    } else {
      land();
    }
  })(t0);
}


function startIntro() {
  cancelAnimationFrame(raf);
  clearTimeout(timer);

  document.body.classList.add("locked");

  intro.classList.remove("leave", "gone");

  app.setAttribute("aria-hidden", "true");

  journeyBtn.disabled = true;
  journeyBtn.classList.remove("show");

  pin.classList.remove("bounce");
  ripple.classList.remove("pulse");

  status.textContent = "Boarding";

  placePin(0);

  const tk = $("#ticket");

  tk.classList.remove("in");
  void tk.offsetWidth;
  tk.classList.add("in");

  timer = setTimeout(
    fly,
    reduce ? 0 : 1100
  );
}


function openSite() {
  cancelAnimationFrame(raf);
  clearTimeout(timer);

  intro.classList.add("leave");

  document.body.classList.remove("locked");

  app.removeAttribute("aria-hidden");

  scrollTo(0, 0);

  countUp();

  setTimeout(() => {
    intro.classList.add("gone");
  }, 800);
}


function countUp() {
  document.querySelectorAll("[data-count]").forEach(n => {
    const target = +n.dataset.count;
    const t0 = performance.now();

    (function s(now) {
      const p = Math.min((now - t0) / 900, 1);

      n.textContent = Math.round(target * p);

      if (p < 1) {
        requestAnimationFrame(s);
      }
    })(t0);
  });
}


/* ================= BUTTON EVENTS ================= */

$("#skipBtn").onclick = openSite;

journeyBtn.onclick = openSite;

$("#replayBtn").onclick = () => {
  scrollTo(0, 0);
  startIntro();
};


/* ================= START ================= */

startIntro();
