/* ====== EDIT DI SINI SAJA ====== */
const CONFIG = {
  mulai: "2025-11-10T00:00:00+07:00", tampil: "10 november 2025",
  lagu: "qpL8iZqgCQI", // id video youtube
  foto: [], // contoh: [["foto/1.jpg","pertama kali jalan bareng"],["foto/2.jpg","senyum sayang"]]
  alasan: [
    ["tenangnya sayang", "di dekat sayang, kepala hafizz yang ribut mendadak jadi diam dan damai."],
    ["cara sayang peduli", "hal-hal kecil yang sayang lakuin tanpa diminta, itu yang bikin hafizz yakin."],
    ["mata sayang saat tertawa", "pas sayang ketawa sampai matanya menyipit, hafizz pengin waktu berhenti di situ."],
    ["hati sayang", "sayang baik bukan karena ada maunya. itu yang bikin hafizz makin kagum."],
    ["sayang yang apa adanya", "sayang nggak perlu pura-pura sempurna. apa adanya sayang sudah lebih dari cukup."],
    ["bareng sayang", "hal sederhana jadi seru kalau ada sayang. makan bareng pun rasanya kayak liburan."]
  ],
  kenangan: [
    ["10 november 2025", "tanggal yang hafizz tandai dalam hati. sejak hari itu, semuanya terasa lebih berwarna."],
    ["lama-lama makin yakin", "awalnya cuma penasaran, lalu nyaman, lalu sadar: sayang memang orang yang selama ini hafizz cari."],
    ["obrolan yang nggak ada habisnya", "dari hal receh sampai mimpi besar, semuanya enak dibagi ke sayang."],
    ["sekarang dan nanti", "hafizz mau terus nambah halaman di cerita ini, bareng sayang, sampai bukunya penuh."]
  ],
  kuis: [
    ["kalau hafizz lagi senyum-senyum sendiri, lagi mikirin siapa?", ["aliaa", "pasti aliaa", "sudah jelas aliaa"], "betul sekali, sayanggg. isi kepala hafizz sering banget mampir ke sayang."],
    ["hal apa yang bikin hafizz paling tenang?", ["suara sayang", "senyum sayang", "ada sayang"], "semuanya benar. sayang itu tempat tenang paling nyaman buat hafizz."],
    ["siapa yang bakal hafizz peluk duluan kalau ketemu?", ["aliaa", "aliaa lagi", "tentu aliaa"], "yap! dan pelukannya bakal lama, jangan protes ya 🤗"]
  ],
  janji: [
    "hafizz janji nggak akan membiarkan sayang merasa sendirian.",
    "hafizz janji menghargai setiap cerita dan mimpi sayang.",
    "hafizz janji minta maaf duluan kalau memang hafizz yang salah.",
    "hafizz janji tetap bersyukur, bahkan di hari-hari yang biasa aja.",
    "hafizz janji terus berusaha jadi rumah yang hangat buat sayang."
  ],
  harapan: ["semoga sayang selalu dikelilingi hal-hal baik", "semoga mimpi-mimpi sayang satu per satu jadi nyata", "semoga tawa sayang nggak pernah kehabisan alasan",
    "semoga kita terus tumbuh bareng, kayak kebun ini", "semoga capek sayang cepat berganti lega", "semoga hafizz selalu jadi alasan sayang tersenyum"],
  surat:
`untuk aliaa, sayangnya hafizz,

hafizz nggak pandai merangkai kata, jadi kebun kecil ini hafizz tanam pelan-pelan buat sayang. tiap bunganya ada cerita, tiap kelopaknya ada doa.

sejak 10 november 2025, hidup hafizz punya satu tempat favorit: di samping sayang. di situ hafizz boleh jadi diri sendiri, boleh capek, boleh tertawa paling lepas.

kalau suatu hari sayang lelah, ingat ya: ada hafizz yang selalu siap jadi tempat bersandar. dan kalau sayang bahagia, hafizz ingin jadi orang pertama yang ikut merayakannya.

terima kasih sudah hadir, sayanggg. hafizz sayang aliaa, hari ini, besok, dan seterusnya. 🌷

yang selalu pulang ke sayang,
hafizz`
};
/* ================================= */

const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const rnd = (a, b) => a + Math.random() * (b - a);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* bunga SVG */
const FL = {
  mawar:{n:6,r:2,pc:"#e8457a",cc:"#ff9bb8",pw:13,ph:18,d:13,mid:"#c42a60",c:6},
  tulip:{n:3,r:1,pc:"#ff5a5f",pw:12,ph:22,d:10,mid:"#ffb347",c:3},
  daisy:{n:12,r:1,pc:"#ffffff",pw:4,ph:16,d:14,mid:"#ffd23f",c:7},
  sunflower:{n:16,r:1,pc:"#ffc21a",pw:5,ph:15,d:15,mid:"#6b3b1e",c:10},
  lavender:{n:8,r:1,pc:"#a98be0",pw:6,ph:14,d:12,mid:"#6a4bb5",c:4},
  sakura:{n:5,r:1,pc:"#ffc2d6",pw:12,ph:14,d:11,mid:"#ff7aa2",c:4}
};
function flower(k){
  const f = FL[k]; let p = "";
  for(let r = 0; r < f.r; r++) for(let i = 0; i < f.n; i++){
    const s = 1 - r * .35;
    p += `<ellipse cy="${-f.d * s}" rx="${f.pw * s}" ry="${f.ph * s}" fill="${r ? f.cc : f.pc}" transform="rotate(${i * 360 / f.n + r * 90 / f.n})"/>`;
  }
  return `<svg viewBox="-34 -34 68 134" aria-hidden="true"><path d="M0 0Q-4 50 0 100" stroke="#3f8f4f" stroke-width="3" fill="none"/>
<ellipse cx="9" cy="66" rx="9" ry="4" transform="rotate(-30 9 66)" fill="#4f9a5f"/><ellipse cx="-9" cy="80" rx="9" ry="4" transform="rotate(30 -9 80)" fill="#4f9a5f"/>
<g class="head">${p}<circle r="${f.c}" fill="${f.mid}"/></g><ellipse class="sepal" cy="3" rx="8" ry="10" fill="#4f9a5f"/></svg>`;
}

/* suasana taman */
const hr = new Date().getHours();
$("#greet").textContent = `selamat ${hr < 4 ? "malam" : hr < 11 ? "pagi" : hr < 15 ? "siang" : hr < 18 ? "sore" : "malam"}, cantiknya hafizz`;
for(let i = 0; i < 45; i++){ const s = document.createElement("i"); s.className = "star"; s.style.cssText = `left:${rnd(0,100)}%;top:${rnd(0,38)}%;animation-delay:${rnd(0,3)}s`; $("#garden").prepend(s); }
for(let i = 0; i < 90; i++){ const b = document.createElement("i"); b.className = "blade";
  b.style.cssText = `left:${i * 1.12}%;height:${rnd(18,60)}px;background:linear-gradient(${["#5fae6f","#3f8f4f","#2d6f45"][i % 3]},#1c4535);animation-delay:-${rnd(0,3.5)}s`; $("#grass").append(b); }
["#ffb3d1","#ffe08a","#b9a3ff"].forEach((c, i) => {
  const w = `<g class="wg"><ellipse cx="-6" cy="-2" rx="6" ry="5" fill="currentColor"/><ellipse cx="-5" cy="4" rx="4" ry="3.5" fill="currentColor" opacity=".8"/></g>`;
  const b = document.createElement("div"); b.className = "bf";
  b.style.cssText = `color:${c};top:${14 + i * 9}%;animation-duration:${22 + i * 7}s;animation-delay:-${i * 9}s`;
  b.innerHTML = `<svg viewBox="-12 -8 24 16" width="28" aria-hidden="true">${w}<g transform="scale(-1 1)">${w}</g><rect x="-.7" y="-4" width="1.4" height="9" fill="#2a1038"/></svg>`;
  $("#garden").append(b);
});

/* efek: kunang-kunang + kelopak */
const cv = $("#fx"), cx = cv.getContext("2d"); let W, H, mx = -999, my = -999, ff = [], pt = [];
const PC = ["#ffc2d6", "#ff8fb1", "#ffe0ea", "#ffd9a0"];
function size(){ W = cv.width = innerWidth; H = cv.height = innerHeight; }
addEventListener("resize", size); size();
addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; });
addEventListener("pointerdown", e => { mx = e.clientX; my = e.clientY; });
for(let i = 0; i < 30; i++) ff.push({ x: rnd(0, W), y: rnd(H * .3, H), a: rnd(0, 6), s: rnd(.3, .8), p: rnd(0, 6) });
for(let i = 0; i < 16; i++) pt.push({ x: rnd(0, W), y: rnd(0, H), vx: 0, vy: rnd(.4, 1), vr: rnd(-.03, .03), r: rnd(0, 6), s: rnd(4, 7), c: PC[i % 4], g: 0 });
function burst(x, y, n){ if(reduce) return;
  for(let i = 0; i < n; i++) pt.push({ x, y, vx: rnd(-3, 3), vy: rnd(-4, -1), vr: rnd(-.1, .1), r: rnd(0, 6), s: rnd(4, 8), c: PC[i % 4], g: 1, life: rnd(60, 110) }); }
const boom = n => burst(innerWidth / 2, innerHeight * .55, n);
function frame(){
  cx.clearRect(0, 0, W, H);
  ff.forEach(f => {
    f.a += rnd(-.15, .15); f.p += .05;
    const dx = mx - f.x, dy = my - f.y, d = Math.hypot(dx, dy);
    if(d < 170 && d > 4){ f.x += dx / d * .9; f.y += dy / d * .9; }
    f.x += Math.cos(f.a) * f.s; f.y += Math.sin(f.a) * f.s;
    if(f.x < 0) f.x = W; if(f.x > W) f.x = 0; if(f.y < H * .25) f.y = H * .25 + 4; if(f.y > H) f.y = H * .6;
    const al = .5 + .5 * Math.sin(f.p);
    cx.fillStyle = `rgba(255,240,150,${.12 * al})`; cx.beginPath(); cx.arc(f.x, f.y, 9, 0, 7); cx.fill();
    cx.fillStyle = `rgba(255,247,190,${.35 + .6 * al})`; cx.beginPath(); cx.arc(f.x, f.y, 2.2, 0, 7); cx.fill();
  });
  pt.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.r += p.vr;
    if(p.g){ p.vy += .07; p.life--; } else { p.vx = Math.sin(p.y / 40 + p.r) * .5; if(p.y > H + 10){ p.y = -10; p.x = rnd(0, W); } }
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.globalAlpha = p.g ? Math.min(1, p.life / 30) : .7;
    cx.fillStyle = p.c; cx.beginPath(); cx.ellipse(0, 0, p.s, p.s * .55, 0, 0, 7); cx.fill(); cx.restore();
  });
  pt = pt.filter(p => !p.g || p.life > 0);
  requestAnimationFrame(frame);
}
if(!reduce) frame();

/* musik youtube */
let yt, ytReady = false, wantPlay = false;
const sc = document.createElement("script"); sc.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(sc);
window.onYouTubeIframeAPIReady = () => {
  yt = new YT.Player("yt", { videoId: CONFIG.lagu, playerVars: { loop: 1, playlist: CONFIG.lagu, playsinline: 1 },
    events: { onReady: () => { ytReady = true; if(wantPlay) yt.playVideo(); } } });
};
function music(on){ wantPlay = on; $("#mus").classList.toggle("on", on); if(ytReady) on ? yt.playVideo() : yt.pauseVideo(); }
$("#mus").onclick = () => music(!$("#mus").classList.contains("on"));

/* pembuka: biji tumbuh */
$("#seedbtn").onclick = () => {
  $("#seedbtn").classList.add("grow"); $("#seedbtn").onclick = null;
  $("#mus").hidden = false; music(true); navigator.vibrate?.(30);
  setTimeout(() => { $("#intro").classList.add("done"); boom(40); }, 3000);
};

/* kuncup bunga */
const BUDS = [["waktu","detik kita","sunflower"],["alasan","kenapa sayang","mawar"],["cerita","kenangan","sakura"],
  ["kuis","tebak hafizz","daisy"],["janji","ikrar kecil","tulip"],["surat","titipan hati","lavender"]];
if(CONFIG.foto.length) BUDS.push(["foto","potret kita","mawar"]);
const done = new Set(); let finale = false;
$("#prog").textContent = `0 / ${BUDS.length} kuncup mekar`;
BUDS.forEach(([id, lb, fk]) => {
  const b = document.createElement("button"); b.className = "bud"; b.innerHTML = flower(fk) + `<span>${lb}</span>`;
  b.onclick = () => {
    const first = !b.classList.contains("open"); b.classList.add("open");
    const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 10, 18); navigator.vibrate?.(20);
    done.add(id); $("#prog").textContent = `${done.size} / ${BUDS.length} kuncup mekar`;
    setTimeout(() => openPanel(id), first ? 700 : 100);
  };
  $("#buds").append(b);
});

/* tanam bunga harapan */
let planted = 0;
$("#ground").addEventListener("pointerdown", e => {
  const x = e.clientX, y = e.clientY, g = $("#garden");
  const d = document.createElement("div"); d.className = "pl"; d.style.cssText = `left:${x}px;top:${y}px`;
  d.innerHTML = flower(Object.keys(FL)[Math.random() * 6 | 0]); g.append(d);
  const w = document.createElement("div"); w.className = "wb"; w.textContent = CONFIG.harapan[planted++ % CONFIG.harapan.length];
  w.style.cssText = `left:${Math.min(Math.max(x, 90), innerWidth - 90)}px;top:${Math.max(y - 130, 90)}px`; g.append(w);
  setTimeout(() => w.remove(), 4200);
  const all = $$(".pl"); if(all.length > 30) all[0].remove();
  burst(x, y, 8); navigator.vibrate?.(10);
  $("#hint").textContent = `${planted} doa kecil sudah tumbuh di kebun sayang 🌷`;
});

/* panel isi */
let timer, qi = 0;
const P = {
  waktu: () => [`<h2>setiap detik ini hafizz syukuri</h2><p class="sub">sejak ${CONFIG.tampil}, hafizz belajar arti pulang bareng sayang.</p><p id="ymd" class="big"></p>
<div class="count"><div><b id="d"></b><span>hari</span></div><div><b id="h"></b><span>jam</span></div><div><b id="m"></b><span>menit</span></div><div><b id="s"></b><span>detik</span></div></div>
<p class="sub">dan angka ini masih akan terus bertambah, sayanggg.</p>`, tick],
  alasan: () => [`<h2>kenapa hafizz jatuh cinta, lagi dan lagi</h2><p class="sub">balik kartunya pelan-pelan ya.</p><div class="cards">` +
    CONFIG.alasan.map(([j, t]) => `<button class="card" aria-label="buka kartu: ${j}"><span class="inner"><span class="face front">${j}<small>buka kartu</small></span><span class="face bk"><b>${j}</b>${t}</span></span></button>`).join("") + `</div>`,
    () => $$(".card").forEach(c => c.onclick = () => { c.classList.add("open"); boom(6); })],
  cerita: () => [`<h2>yang hafizz simpan di hati</h2><ol class="tl">` + CONFIG.kenangan.map(([t, x], i) => `<li style="animation-delay:${i * .35}s"><b>${t}</b>${x}</li>`).join("") + `</ol>`],
  kuis: () => { qi = 0; return [`<h2>tebak hafizz</h2><div id="q"></div><button id="qn" class="btn" hidden></button>`, () => { quiz(); $("#qn").onclick = () => { if(qi < CONFIG.kuis.length - 1){ qi++; quiz(); } else closeSheet(); }; }]; },
  janji: () => [`<h2>ikrar kecil dari hafizz</h2><p class="sub">sentuh tiap ikrar buat menyegelnya.</p>` + CONFIG.janji.map(t => `<button class="pr">${t}</button>`).join("") + `<p id="jm" class="big"></p>`,
    () => $$(".pr").forEach(b => b.onclick = () => { b.classList.add("on"); boom(8); navigator.vibrate?.(15);
      if($$(".pr.on").length === CONFIG.janji.length) $("#jm").textContent = "ikrar ini hafizz bawa pulang, dan hafizz jaga sungguh-sungguh."; })],
  surat: () => [`<h2>titipan hati</h2><p class="sub" id="sm">sentuh amplopnya pelan-pelan, sayang.</p><div class="env" id="env" role="button" tabindex="0" aria-label="buka amplop"><b>♥</b></div><div id="text" class="letter" hidden></div>`,
    () => { const e = $("#env"); e.onclick = () => { e.classList.add("open"); boom(20); setTimeout(() => { e.hidden = true; $("#sm").hidden = true; typeLetter(); }, 750); };
      e.onkeydown = ev => { if(ev.key === "Enter") e.onclick(); }; }],
  foto: () => [`<h2>potret kita</h2><div class="pols">` + CONFIG.foto.map(([s, c], i) => `<figure class="pol" style="--r:${(i % 2 ? 1 : -1) * rnd(1, 4)}deg"><img src="${s}" alt="${c}" loading="lazy"><span>${c}</span></figure>`).join("") + `</div>`]
};
function openPanel(id){
  clearInterval(timer);
  const [h, init] = P[id](); $("#sbody").innerHTML = h; if(init) init(); tick();
  document.body.classList.add("sh"); $("#sheet").scrollTop = 0;
}
function closeSheet(){
  document.body.classList.remove("sh"); clearInterval(timer);
  if(done.size >= BUDS.length && !finale){ finale = true; setTimeout(showBouquet, 800); }
}
$("#x").onclick = $("#shade").onclick = closeSheet;
addEventListener("keydown", e => { if(e.key === "Escape") closeSheet(); });

function quiz(){
  const [q, o, a] = CONFIG.kuis[qi];
  $("#q").innerHTML = `<p class="qq">${q}</p>` + o.map(t => `<button class="btn ghost opt">${t}</button>`).join("") + `<p id="qa" class="sub"></p>`;
  $("#qn").hidden = true; $("#qn").textContent = qi < CONFIG.kuis.length - 1 ? "lanjut" : "selesai 💗";
  $$(".opt").forEach(b => b.onclick = () => {
    $("#qa").textContent = a; boom(10); $$(".opt").forEach(x => x.disabled = true); b.classList.remove("ghost"); $("#qn").hidden = false;
  });
}
function typeLetter(){
  const box = $("#text"); box.hidden = false; clearInterval(timer);
  if(reduce){ box.textContent = CONFIG.surat; return; }
  box.textContent = ""; box.classList.add("typing"); let i = 0;
  timer = setInterval(() => {
    box.textContent = CONFIG.surat.slice(0, ++i);
    if(i >= CONFIG.surat.length){ clearInterval(timer); box.classList.remove("typing"); boom(40); }
  }, 32);
  box.onclick = () => { clearInterval(timer); box.classList.remove("typing"); box.textContent = CONFIG.surat; };
}

/* waktu */
const start = new Date(CONFIG.mulai).getTime();
function tick(){
  if(!$("#d")) return;
  const t = Date.now(), sec = Math.max(0, Math.floor((t - start) / 1000)), a = new Date(start), b = new Date(t);
  let y = b.getFullYear() - a.getFullYear(), m = b.getMonth() - a.getMonth(), d = b.getDate() - a.getDate();
  if(d < 0){ m--; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
  if(m < 0){ y--; m += 12; }
  $("#ymd").textContent = `${y} tahun ${m} bulan ${d} hari`;
  $("#d").textContent = Math.floor(sec / 86400).toLocaleString("id-ID");
  $("#h").textContent = Math.floor(sec % 86400 / 3600); $("#m").textContent = Math.floor(sec % 3600 / 60); $("#s").textContent = sec % 60;
}
setInterval(tick, 1000);

/* buket penutup */
function showBouquet(){
  $("#bqf").innerHTML = ["mawar","sakura","sunflower","tulip","daisy","lavender","mawar"]
    .map((k, i) => `<span style="--r:${(i - 3) * 13}deg;--y:${Math.abs(i - 3) * 9}px">${flower(k)}</span>`).join("");
  $("#bq").classList.add("on"); boom(120); navigator.vibrate?.([40, 60, 40]);
}
$("#bqx").onclick = () => { $("#bq").classList.remove("on"); $("#hint").textContent = "kebunnya milik sayang. sentuh tanah buat nanam lebih banyak doa 🌷"; };
