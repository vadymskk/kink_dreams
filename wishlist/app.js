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
      reshta: "Якщо на щось не назбирається, гроші підуть на інше бажання зі списку.",
      grn: n => n.replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0грн",
      jar: je => `Для цих бажань одна банка${je ? `, у ній уже <b>${je}</b>` : ""}. Додай назву подарунка в коментарі до переказу.`,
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
      reshta: "If a gift doesn't get fully funded, the money goes to another wish on this list.",
      grn: n => n.replace(/\B(?=(\d{3})+$)/g, ",") + "\u00a0UAH",
      jar: je => `One shared monobank jar for all these gifts${je ? `, <b>${je}</b> in it so far` : ""}. Include the gift name in your transfer comment.`,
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
  let mova = "ua", T = TEKSTY.ua;

  const grn = n => T.grn(String(Math.round(n)));
  const chyslo = n => grn(n).replace(/\u00a0\D+$/, "");   // без «грн»
  const zibrano = id => typeof Z[id] === "number" ? Z[id] : suma[id] || 0;

  const podarovane = g => Z[g.id] === true;
  const druk = g => ORIGINALS.includes(g.id);   // книги й гра: оригінальне фото на графітовому фоні
  const foto = g => `<img src="img/${druk(g) ? "" : "noir/"}${g.foto}.webp" alt="" loading="lazy">`;

  // Сума, залишок і смуга. Поки зібрано 0, показуємо тільки ціну, а смуга лишається порожньою
  function zbir(g) {
    const je = zibrano(g.id), chastka = je / g.tsina, ua = mova === "ua";
    const lyshylos = chastka >= .6 && chastka < 1 ? `<span class="rem">${ua ? "Ще " : ""}${grn(g.tsina - je)}${ua ? "" : " to go"}</span>` : "";
    return `<p class="sum"><span>${je ? `<b>${chyslo(je)}</b> / ${grn(g.tsina)}` : `<b>${grn(g.tsina)}</b>`}</span>${lyshylos}</p>
      <div class="bar"><i style="width:${Math.min(100, chastka * 100)}%"></i></div>`;
  }

  // Дві кнопки або статус
  function dii(g, banka) {
    if (zibrano(g.id) >= g.tsina) return `<p class="stan">${T.povno}</p>`;
    const nazva = g[mova];
    const [msg, napys] = g.tilkyHroshi ? [T.msgInshyi(nazva), T.inshyi] : [T.msgPodaruvaty(nazva, grn(g.tsina)), T.sam];
    return `<a class="btn" aria-label="${T.skynutys}: ${nazva}, mono" href="${BANKY[banka].link}" ${out}>${T.skynutys}</a><a class="btn alt" href="${tg(msg)}" ${out}>${napys}</a>`;
  }

  const odyn = g => zibrano(g.id) >= g.tsina ? " odyn" : "";

  function riadok(g, banka) {
    const ua = mova === "ua", nazva = g[mova];
    const de = g.de.map(([n, u, en]) => `<a href="${u}" ${out}>${!ua && en || n}</a>`).join("");
    const mark = FAVORITES.includes(g.id) && !odyn(g) ? `<img class="fav" src="img/kiss.webp" alt="${ua ? "Дуже хочу" : "A favourite"}">` : "";
    return `<article class="gift" data-id="${g.id}">
      <a class="pic${druk(g) ? " print" : ""}" href="${g.de[0][1]}" ${out} aria-label="${nazva}, ${T.mahazyn}">${foto(g)}${mark}</a>
      <div class="sprava">
        <div class="top"><h3>${nazva}</h3><div class="shops">${de}</div></div>
        <p class="note">${NOTES[g.id]?.[ua ? 0 : 1] || ""}</p>
        <div class="zbir">${zbir(g)}</div>
      </div>
      <div class="do${odyn(g)}">${dii(g, banka)}</div>
    </article>`;
  }

  // Прийшла сума з банки: міняємо тільки цифри й кнопки цієї картки, щоб сторінка не блимала
  function onovy(id) {
    if (id === "dribnytsi") return jar();
    const g = MRII.find(g => g.id === id), e = document.querySelector(`[data-id="${id}"]`);
    if (!g || !e || podarovane(g)) return;
    e.querySelector(".zbir").innerHTML = zbir(g);
    const d = e.querySelector(".do"); d.className = "do" + odyn(g); d.innerHTML = dii(g, id);
  }

  function jar() {
    const je = zibrano("dribnytsi");
    $("jar").innerHTML = T.jar(je ? grn(je) : "");
  }

  // Кінець сторінки. 0 подарованих - тільки загальна подяка, 1 - фото і подяка саме за нього, 2 і більше - галерея
  const VYDNO = 6;
  let vsi = false;
  function podarunky(spysok) {
    const n = spysok.length, pic = g => `<div class="pic${druk(g) ? " print" : ""}">${foto(g)}</div>`;
    document.querySelector(".page").dataset.podarovano = n > 1 ? "kilka" : n;
    $("done").hidden = !n;
    if (!n) return;
    if (n === 1) {
      const g = spysok[0], [, dyakuyu, slova] = PODIAKY[g.id][mova];
      $("done").innerHTML = `<div class="odyn-dar" data-id="${g.id}">${pic(g)}
        <div class="slova"><h2>${dyakuyu}</h2><p>${slova}</p><p class="sign">${T.ending}</p><img class="pomada" src="img/kiss.webp" alt="" width="520" height="450"></div></div>`;
      return;
    }
    $("done").innerHTML = `<h2>${SVIATO[mova].podarovani}</h2>
      <div class="halereia" id="halereia">${spysok.map((g, i) => `<figure data-id="${g.id}"${i >= VYDNO && !vsi ? " hidden" : ""}>${pic(g)}<figcaption>${PODIAKY[g.id][mova][0]}</figcaption></figure>`).join("")}</div>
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
    const zdiisneni = [...MRII, ...DRIBNYTSI].filter(podarovane), dali = spysok => spysok.filter(g => !podarovane(g));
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

  // Суми з mono: банки питаємо по черзі, бо часті запити mono відхиляє; відповідь пам'ятаємо 5 хвилин
  const pauza = ms => new Promise(r => setTimeout(r, ms));
  async function banky() {
    let kesh = {};
    try { kesh = JSON.parse(localStorage.getItem("vishlist-sumy")) || {}; } catch {}
    for (const id in kesh) if (id in BANKY) suma[id] = kesh[id].s;
    maliuj();
    for (const id in BANKY) {
      if (Z[id] !== "auto" || kesh[id] && Date.now() - kesh[id].t < 3e5) continue;
      for (let sproba = 0; sproba < 5; sproba++) {
        try {
          const r = await fetch("https://api.monobank.ua/bank/jar/" + BANKY[id].id);
          if (r.ok) {
            suma[id] = (await r.json()).amount / 100;
            kesh[id] = { s: suma[id], t: Date.now() };
            try { localStorage.setItem("vishlist-sumy", JSON.stringify(kesh)); } catch {}
            onovy(id);
            break;
          }
          if (r.status !== 429) break;
        } catch { break; }
        await pauza(3000);
      }
      await pauza(250);
    }
  }

  $("foto").srcset = `${SVIATO.fotoMala} 900w, ${SVIATO.foto} 1480w`;
  $("foto").sizes = "(min-width: 820px) 820px, 100vw";
  $("foto").src = SVIATO.foto;
  banky();
}
