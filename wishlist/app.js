{
  const TEKSTY = {
    ua: {
      title: "Віш-ліст Віки", h1: "Мій віш-ліст",
      yak: "Можна подарувати щось цілком або долучитися будь-якою сумою. Кожен подарунок розпакую в сторіс.",
      vsi: "Показати всі", zhornuty: "Згорнути", ways: "Як порадувати · mono та PayPal",
      direct: "Кнопка «Порадувати» відкриє банку mono. Якщо хочеш купити річ самостійно, напиши мені в Telegram. Узгодимо розмір і доставку.",
      ask: "Запитати про PayPal у Telegram ↗︎", ending: "Обіймаю, Віка",
      mrii: "Великі мрії", dribnytsi: "Приємні дрібниці",
      diakuiu: "Дякую, що радуєш мене",
      kolir: "На вибір:",
      reshta: "Якщо на щось не назбирається, гроші підуть на інше бажання зі списку.",
      grn: n => n.replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0грн",
      jar: je => `Для цих бажань одна банка${je ? `, у ній уже <b>${je}</b>` : ""}. Додай назву подарунка в коментарі до переказу, і сума біля нього з’явиться трохи згодом.`,
      diaka: n => `<b>+${n} уже в банці, дякую!</b> Тут сума з’явиться трохи згодом.`,
      skynutys: "Порадувати", sam: "Домовитись <br>у Telegram", inshyi: "Інший спосіб <br>у Telegram",
      povno: "Назбирали, купую", mahazyn: "магазин",
      msgPodaruvaty: (n, c) => `Привіт, Віко! Хочу подарувати тобі «${n}» (${c}). Підкажи, куди відправити або як ще можна скинутись?`,
      msgInshyi: n => `Привіт, Віко! Хочу скинутись на «${n}» іншим способом. Підкажи як?`,
      msgPaypal: "Привіт, Віко! Хочу скинутись на твій віш-ліст через PayPal. Скинь, будь ласка, дані",
    },
    en: {
      title: "Victoria's wishlist", h1: "My wishlist",
      yak: "Choose a whole gift or chip in any amount. I’ll unwrap every present in my stories.",
      vsi: "Show all", zhornuty: "Show less", ways: "How to give · mono and PayPal",
      direct: "The “Treat me” button opens a monobank payment page. To buy a gift yourself, message me on Telegram so we can arrange sizing and delivery.",
      ask: "Ask me about PayPal on Telegram ↗︎", ending: "With love, Victoria",
      mrii: "Big dreams", dribnytsi: "Little pleasures",
      diakuiu: "Thank you for spoiling me",
      kolir: "Your choice:",
      reshta: "If a gift doesn't get fully funded, the money goes to another wish on this list.",
      grn: n => n.replace(/\B(?=(\d{3})+$)/g, ",") + "\u00a0UAH",
      jar: je => `One shared monobank jar for all these gifts${je ? `, <b>${je}</b> in it so far` : ""}. Include the gift name in your transfer comment, and the amount will show up next to it a little later.`,
      diaka: n => `<b>+${n} is in the jar, thank you!</b> It will show up here a little later.`,
      skynutys: "Treat me", sam: "Arrange <br>via Telegram", inshyi: "Ask on Telegram",
      povno: "Funded, buying it", mahazyn: "shop",
      msgPodaruvaty: (n, c) => `Hi Victoria! I'd like to gift you “${n}” (${c}). Where should I send it, or how else can I chip in?`,
      msgInshyi: n => `Hi Victoria! I'd like to chip in for “${n}” another way. How can I do it?`,
      msgPaypal: "Hi Victoria! I'd like to chip in for your wishlist via PayPal. Could you send me the details?",
    },
  };

  const $ = id => document.getElementById(id);
  // Якщо в config.js помилка або бракує рядка, банки все одно рахуються самі, а решта показує 0
  const Z = typeof ZIBRANO === "undefined" ? {} : ZIBRANO;
  for (const id in BANKY) Z[id] ??= "auto";
  const out = 'target="_blank" rel="noopener"';
  const tg = text => `https://t.me/${TELEGRAM}?text=${encodeURIComponent(text.replace(/\u00a0/g, " "))}`;
  const suma = {};   // те, що прийшло з банок
  const usi = [...MRII, ...DRIBNYTSI];
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  let mova = "ua", T = TEKSTY.ua;

  const grn = n => T.grn(String(Math.round(n)));
  const chyslo = n => grn(n).replace(/\u00a0\D+$/, "");   // без «грн»
  const zibrano = id => typeof Z[id] === "number" ? Z[id] : suma[id] || 0;

  const podarovane = g => Z[g.id] === true;
  const skhovane = g => Z[g.id] === false;   // false: подарунка на сторінці немає взагалі
  const druk = g => ORIGINALS.includes(g.id);   // книги й гра: оригінальне фото на графітовому фоні
  // Річ у кількох кольорах: який вибрали на картці
  const vybir = {};
  const kolir = g => g.kolory?.[vybir[g.id] || 0];
  const foto = g => `<img src="img/${druk(g) ? "" : "noir/"}${g.foto}.webp" alt="" loading="lazy">`;

  // Дрібниці: банка спільна, тому людині, яка щойно скинулась, одразу кажемо, що гроші дійшли.
  // Напис бачить тільки вона, доки ми не впишемо суму в config.js, але не довше трьох діб.
  let vnesok = null;   // { id, bulo: скільки було в банці, ruchna: сума в config.js, t: коли, skilky: скільки додалось }
  const zapamiatai = () => { try { localStorage.setItem("vishlist-vnesok", JSON.stringify(vnesok)); } catch {} };
  const diaka = g => vnesok?.skilky > 0 && vnesok.id === g.id && vnesok.ruchna === Z[g.id] && Date.now() - vnesok.t < 2592e5
    ? `<p class="diaka" role="status">${T.diaka(grn(vnesok.skilky))}</p>` : "";

  // Сума, залишок і смуга. Поки зібрано 0, показуємо тільки ціну, а смуга лишається порожньою
  function zbir(g) {
    const je = zibrano(g.id), chastka = je / g.tsina, ua = mova === "ua";
    const lyshylos = chastka >= .6 && chastka < 1 ? `<span class="rem">${ua ? "Ще " : ""}${grn(g.tsina - je)}${ua ? "" : " to go"}</span>` : "";
    return `<p class="sum"><span>${je ? `<b>${chyslo(je)}</b> / ${grn(g.tsina)}` : `<b>${grn(g.tsina)}</b>`}</span>${lyshylos}</p>
      <div class="bar"><i style="width:${Math.min(100, chastka * 100)}%"></i></div>${diaka(g)}`;
  }

  // Дві кнопки або статус
  function dii(g, banka) {
    if (zibrano(g.id) >= g.tsina) return `<p class="stan">${T.povno}</p>`;
    const nazva = g[mova] + (kolir(g) ? ` (${kolir(g)[mova]})` : "");
    const [msg, napys] = g.tilkyHroshi ? [T.msgInshyi(nazva), T.inshyi] : [T.msgPodaruvaty(nazva, grn(g.tsina)), T.sam];
    return `<a class="btn" aria-label="${T.skynutys}: ${nazva}, mono" href="${BANKY[banka].link}" ${out}>${T.skynutys}</a><a class="btn alt" href="${tg(msg)}" ${out}>${napys}</a>`;
  }

  const odyn = g => zibrano(g.id) >= g.tsina ? " odyn" : "";

  function riadok(g, banka) {
    const ua = mova === "ua", nazva = g[mova], pidpys = NOTES[g.id]?.[ua ? 0 : 1];
    const kramnytsi = kolir(g)?.de || g.de, de = kramnytsi.map(([n, u, en]) => `<a href="${u}" ${out}>${!ua && en || n}</a>`).join("");
    const kolory = g.kolory ? `<div class="kolir" role="group" aria-label="${T.kolir}"><span>${T.kolir}</span>${g.kolory.map((k, i) => `<button type="button" data-kolir="${i}" aria-pressed="${k === kolir(g)}">${k[mova]}</button>`).join("")}</div>` : "";
    const foty = g.kolory ? g.kolory.map(k => foto(k).replace("<img", `<img${k === kolir(g) ? "" : ' class="inshyi"'}`)).join("") : foto(g);
    const mark = FAVORITES.includes(g.id) && !odyn(g) ? `<img class="fav" src="img/kiss.webp" alt="${ua ? "Дуже хочу" : "A favourite"}">` : "";
    return `<article class="gift" data-id="${g.id}">
      <a class="pic${druk(g) ? " print" : ""}" href="${kramnytsi[0][1]}" ${out} aria-label="${nazva}, ${T.mahazyn}">${foty}${mark}</a>
      <div class="sprava">
        <div class="top"><h3>${nazva}</h3><div class="shops">${de}</div></div>
        ${pidpys ? `<p class="note">${esc(pidpys)}</p>` : ""}${kolory}
        <div class="zbir">${zbir(g)}</div>
      </div>
      <div class="do${odyn(g)}">${dii(g, banka)}</div>
    </article>`;
  }

  // Що зараз на сторінці: true або зібрана сума для кожного подарунка й спільної банки
  const stan = () => Object.fromEntries([...MRII, ...DRIBNYTSI, { id: "dribnytsi" }].map(g => [g.id, podarovane(g) || (skhovane(g) ? "skhovane" : zibrano(g.id))]));

  // Після нових даних міняємо тільки те, що справді змінилось, щоб сторінка не блимала
  function pokazhy(stare) {
    const nove = stan(), zmina = Object.keys(nove).filter(id => nove[id] !== stare[id]);
    if (zmina.some(id => typeof nove[id] !== "number" || typeof stare[id] !== "number")) return maliuj();
    zmina.forEach(id => onovy(id, stare[id]));
  }

  function onovy(id, stare) {
    const rukh = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const blysk = b => rukh && b?.animate?.([{ color: "#F85159" }, { color: "#F85159", offset: .4 }, { color: "#FBF8F6" }], 2000);
    if (id === "dribnytsi") { jar(); return blysk($("jar").querySelector("b")); }
    const g = usi.find(g => g.id === id), e = document.querySelector(`.gift[data-id="${id}"]`);
    if (!g || !e) return;
    e.querySelector(".zbir").innerHTML = zbir(g);
    const i = e.querySelector(".bar i");   // смуга росте від попередньої суми
    i.style.animation = "none";
    if (rukh) i.animate?.([{ width: Math.min(100, stare / g.tsina * 100) + "%" }, { width: i.style.width }], { duration: 900, easing: "ease-out" });
    blysk(e.querySelector(".sum b"));
    const d = e.querySelector(".do"), klas = "do" + odyn(g);
    if (d.className !== klas) { d.className = klas; d.innerHTML = dii(g, MRII.includes(g) ? id : "dribnytsi"); }
  }

  function jar() {
    const je = zibrano("dribnytsi");
    $("jar").innerHTML = T.jar(je ? grn(je) : "");
  }

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-kolir]");
    if (!b) return;
    const k = b.closest(".gift"), id = k.dataset.id;
    vybir[id] = +b.dataset.kolir;
    k.outerHTML = riadok(usi.find(g => g.id === id), id in BANKY ? id : "dribnytsi");
    document.querySelector(`.gift[data-id="${id}"] [data-kolir="${vybir[id]}"]`).focus({ preventScroll: true });
  });

  // Кінець сторінки. 0 подарованих - тільки загальна подяка, 1 - фото і подяка саме за нього, 2 і більше - галерея
  const VYDNO = 6;
  let vsi = false;
  // Подароване теж веде в магазин: картинка й назва - те саме посилання, що було на картці
  const kramnytsia = g => (kolir(g)?.de || g.de)[0][1];
  function podarunky(spysok) {
    const n = spysok.length, pic = (g, dod) => `<a class="pic${druk(g) ? " print" : ""}" href="${kramnytsia(g)}" ${out} ${dod}>${foto(g)}</a>`;
    document.querySelector(".page").dataset.podarovano = n > 1 ? "kilka" : n;
    $("done").hidden = !n;
    if (!n) return;
    if (n === 1) {
      const g = spysok[0], [, dyakuyu, slova] = PODIAKY[g.id][mova];
      $("done").innerHTML = `<div class="odyn-dar" data-id="${g.id}">${pic(g, `aria-label="${g[mova]}, ${T.mahazyn}"`)}
        <div class="slova"><h2>${dyakuyu}</h2><p>${slova}</p><p class="sign">${T.ending}</p><img class="pomada" src="img/kiss.webp" alt="" width="520" height="450"></div></div>`;
      return;
    }
    $("done").innerHTML = `<h2>${SVIATO[mova].podarovani}</h2>
      <div class="halereia" id="halereia">${spysok.map((g, i) => `<figure data-id="${g.id}"${i >= VYDNO && !vsi ? " hidden" : ""}>${pic(g, 'tabindex="-1" aria-hidden="true"')}<figcaption><a href="${kramnytsia(g)}" ${out}>${PODIAKY[g.id][mova][0]}</a></figcaption></figure>`).join("")}</div>
      ${n > VYDNO ? `<button type="button" class="vsi" aria-controls="halereia" aria-expanded="${vsi}">${vsi ? T.zhornuty : T.vsi}</button>` : ""}`;
  }
  $("done").addEventListener("click", e => {
    const b = e.target.closest(".vsi");
    if (!b) return;
    vsi = !vsi;
    b.setAttribute("aria-expanded", vsi);
    b.textContent = vsi ? T.zhornuty : T.vsi;
    document.querySelectorAll("#halereia figure").forEach((f, i) => f.hidden = i >= VYDNO && !vsi);
  });

  function portrait(key) {
    const [src, ua, en] = SVIATO[key];
    return `<figure class="portrait ${key}"><div class="shot"><img src="${src}" alt="${mova === "ua" ? ua : en}" loading="lazy"><img class="red" src="${src}" alt="" loading="lazy"></div></figure>`;
  }

  function maliuj() {
    T = TEKSTY[mova];
    document.documentElement.lang = mova === "ua" ? "uk" : "en";
    document.title = T.title;
    document.querySelectorAll("[data-t]").forEach(e => e.textContent = T[e.dataset.t]);
    document.querySelectorAll("[data-mova]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mova === mova));
    $("sviato").textContent = SVIATO[mova].pidpys;
    $("tekst").textContent = SVIATO[mova].tekst;
    $("foto").alt = mova === "ua" ? "Віка біля ялинки й каміна" : "Victoria by the Christmas tree and fireplace";
    $("ppTop").href = $("paypal").href = tg(T.msgPaypal);
    const zdiisneni = usi.filter(podarovane), dali = spysok => spysok.filter(g => !podarovane(g) && !skhovane(g));
    $("mrii").innerHTML = dali(MRII).map(g => riadok(g, g.id)).join("");
    $("dribnytsi").innerHTML = dali(DRIBNYTSI).map(g => riadok(g, "dribnytsi")).join("");
    podarunky(zdiisneni);
    $("mrii").parentElement.hidden = !dali(MRII).length;
    $("dribnytsi").parentElement.hidden = !dali(DRIBNYTSI).length;
    $("stage").innerHTML = dali(DRIBNYTSI).length ? portrait("stage") : "";
    $("mirror").innerHTML = portrait("mirror");
    jar();
  }

  // українська за замовчуванням; #en у посиланні відкриває англійську
  try { mova = localStorage.getItem("vishlist-mova") === "en" ? "en" : "ua"; } catch {}
  if (location.hash === "#en") mova = "en";
  if (location.hash === "#ua") mova = "ua";

  document.querySelectorAll("[data-mova]").forEach(b => b.addEventListener("click", () => {
    mova = b.dataset.mova;
    try { localStorage.setItem("vishlist-mova", mova); } catch {}
    maliuj();
  }));

  // Свіжі дані. Збережені суми показуємо одразу, а свіжі питаємо при кожному відкритті сторінки,
  // коли людина повернулась на вкладку і далі кожні 30 секунд. Банку, на яку щойно натиснули, - кожні 5 секунд.
  const pauza = ms => new Promise(r => setTimeout(r, ms));
  const zapyt = async (url, cache) => {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 1e4);
    try { return await fetch(url, { cache, signal: c.signal }); } finally { clearTimeout(t); }
  };
  let kesh = {}, zaniato = false, ostannie = 0, tyshaDo = 0;
  let nedavnia = null, natysnuto = 0, chastoDo = 0;

  async function banka(id) {
    for (let sproba = 0; sproba < 3; sproba++) {
      try {
        const r = await zapyt("https://api.monobank.ua/bank/jar/" + BANKY[id].id, "no-store");
        if (r.ok) {
          const s = (await r.json()).amount / 100, stare = stan();
          if (!Number.isFinite(s)) return;
          suma[id] = s;
          if (id === "dribnytsi" && vnesok && !vnesok.skilky && s > vnesok.bulo && Date.now() - vnesok.t < 18e5) {
            vnesok.skilky = s - vnesok.bulo;
            zapamiatai();
            const e = document.querySelector(`.gift[data-id="${vnesok.id}"] .zbir`), g = DRIBNYTSI.find(g => g.id === vnesok.id);
            if (e && g) e.innerHTML = zbir(g);
          }
          kesh[id] = { s };
          try { localStorage.setItem("vishlist-sumy", JSON.stringify(kesh)); } catch {}
          return pokazhy(stare);
        }
        if (r.status !== 429) return;
      } catch { return; }
      await pauza(3000);
    }
    tyshaDo = Date.now() + 6e4;   // mono просить не частити: хвилину не питаємо
  }

  // Google Таблиця: читаємо через <script>, бо звичайний запит Google з чужих сайтів пускає не завжди
  const TAB = l => (String(l || "").match(/\/d\/([\w-]{20,})/) || [])[1] || "";
  const posylannia = () => typeof TABLYTSIA === "undefined" ? "" : TABLYTSIA;
  let tabId = TAB(posylannia()), tab = null;   // tab: { id: { stan, tsina, ua, en } }
  let osnova = { ...Z };                       // значення з config.js
  const BAZA = Object.fromEntries(usi.map(g => [g.id, { tsina: g.tsina, note: NOTES[g.id] }]));

  let lichylnyk = 0;
  const zvidtam = id => new Promise((ok, ni) => {
    const s = document.createElement("script"), imia = "vishlistTablytsia" + ++lichylnyk;
    const kinets = (f, d) => { clearTimeout(t); window[imia] = () => {}; s.remove(); f(d); };
    const t = setTimeout(() => kinets(ni), 8000);
    window[imia] = d => kinets(d?.table ? ok : ni, d?.table);
    s.onerror = () => kinets(ni);
    s.onload = () => setTimeout(() => kinets(ni), 0);
    s.src = `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?headers=1&tqx=responseHandler:${imia}&_=${Date.now()}`;
    document.head.append(s);
  });

  const nerozryvni = t => t.replace(/(^|[\s(«])([А-Яа-яіїєґІЇЄҐ]{1,2}) /g, "$1$2\u00a0");
  function rozbir({ cols, rows }) {
    const n = cols.map(c => (c.label || "").trim().toLowerCase()), de = (...p) => n.findIndex(x => p.some(y => x.startsWith(y)));
    const kod = de("код"), stat = de("статус"), zib = de("зібрано"), tsi = de("ціна"), en = de("підпис англ"), ua = n.findIndex((x, i) => x.startsWith("підпис") && i !== en);
    if (kod < 0 || stat < 0) throw 0;
    const r = {}, v = (row, i) => i < 0 ? null : row.c?.[i]?.v ?? null, tekst = x => String(x ?? "").trim();
    for (const row of rows) {
      const id = tekst(v(row, kod)), g = usi.find(g => g.id === id);
      if (!g) continue;
      const s = tekst(v(row, stat)).toLowerCase(), je = v(row, zib), ts = v(row, tsi);
      r[id] = {
        stan: s.startsWith("подар") ? true : s.startsWith("схов") ? false : typeof je === "number" ? je : MRII.includes(g) ? "auto" : 0,
        tsina: typeof ts === "number" && ts > 0 ? ts : 0,
        ua: ua < 0 ? null : nerozryvni(tekst(v(row, ua))), en: en < 0 ? null : tekst(v(row, en)),
      };
    }
    if (!Object.keys(r).length) throw 0;
    return r;
  }

  // Складаємо докупи: спершу config.js, зверху те, що в таблиці
  function sklasty() {
    const stare = stan(), vyhliad = () => JSON.stringify(usi.map(g => [g.tsina, NOTES[g.id]])), bulo = vyhliad();
    for (const k in Z) delete Z[k];
    Object.assign(Z, osnova);
    for (const id in BANKY) Z[id] ??= "auto";
    for (const g of usi) {
      const r = tab?.[g.id], b = BAZA[g.id];
      if (r) Z[g.id] = r.stan;
      g.tsina = r?.tsina || b.tsina;
      NOTES[g.id] = [r?.ua ?? b.note?.[0] ?? "", r?.en ?? b.note?.[1] ?? ""];
    }
    return bulo !== vyhliad() ? maliuj : () => pokazhy(stare);
  }

  async function tablytsia() {
    if (!tabId) return;
    try {
      tab = rozbir(await zvidtam(tabId));
      try { localStorage.setItem("vishlist-tablytsia", JSON.stringify({ tabId, tab })); } catch {}
      return true;
    } catch { console.warn("Віш-ліст: таблиця не відповіла. Перевір посилання в config.js і доступ «Усі, хто має посилання»."); }
  }

  // config.js браузер пам'ятає до 10 хвилин, тому перевіряємо, чи не змінились суми, вписані вручну
  async function config() {
    try {
      const r = await zapyt("config.js", "no-cache");
      if (!r.ok) return;
      const [novyi, tabl] = new Function(await r.text() + "\nreturn [ZIBRANO, typeof TABLYTSIA === 'undefined' ? '' : TABLYTSIA]")();
      osnova = { ...novyi };
      if (TAB(tabl) !== tabId) { tabId = TAB(tabl); tab = null; }
    } catch {}
  }

  async function takt() {
    const t = Date.now(), vse = t - ostannie >= 3e4;
    if (document.hidden || zaniato || !vse && !(nedavnia && t < chastoDo)) return;
    zaniato = true;
    if (vse) { ostannie = t; await config(); await tablytsia(); sklasty()(); }
    const spysok = vse ? Object.keys(BANKY).sort((a, b) => (b === nedavnia) - (a === nedavnia)) : [nedavnia];
    for (const id of spysok) if (Z[id] === "auto" && Date.now() >= tyshaDo) { await banka(id); await pauza(250); }
    zaniato = false;
  }

  function povernulys() {
    if (document.hidden) return;
    ostannie = 0;
    if (Date.now() - natysnuto < 18e5) chastoDo = Date.now() + 12e4;
    takt();
  }

  document.addEventListener("click", e => {
    const b = e.target.closest(".btn:not(.alt)");
    if (!b) return;
    const id = b.closest(".gift").dataset.id;
    nedavnia = id in BANKY ? id : "dribnytsi";
    natysnuto = Date.now();
    if (nedavnia === "dribnytsi" && "dribnytsi" in suma) { vnesok = { id, bulo: suma.dribnytsi, ruchna: Z[id], t: natysnuto }; zapamiatai(); }
    chastoDo = natysnuto + 12e4;
  });
  document.addEventListener("visibilitychange", povernulys);
  addEventListener("pageshow", e => e.persisted && povernulys());

  try { vnesok = JSON.parse(localStorage.getItem("vishlist-vnesok")); } catch {}
  try { kesh = JSON.parse(localStorage.getItem("vishlist-sumy")) || {}; } catch {}
  for (const id in kesh) if (id in BANKY && Number.isFinite(kesh[id]?.s)) suma[id] = kesh[id].s;
  try { const k = JSON.parse(localStorage.getItem("vishlist-tablytsia")); if (tabId && k?.tabId === tabId) tab = k.tab; } catch {}
  (async () => {
    // перший захід: до півтори секунди чекаємо на таблицю, щоб картки не перестрибували
    if (tabId && !tab) await Promise.race([tablytsia(), pauza(1500)]);
    sklasty();
    maliuj();
    takt();
    setInterval(takt, 5000);
  })();

  $("foto").srcset = `${SVIATO.fotoMala} 900w, ${SVIATO.foto} 1480w`;
  $("foto").sizes = "(min-width: 820px) 820px, 100vw";
  $("foto").src = SVIATO.foto;
}
