// Легкий сніг. Вмикається в gifts.js: SVIATO.snih. Не заважає натискати й не працює,
// якщо в телефоні ввімкнено «Зменшення руху».
{
  const spokii = matchMedia("(prefers-reduced-motion: reduce)");
  const c = document.createElement("canvas"), x = c.getContext("2d");
  c.setAttribute("aria-hidden", "true");
  c.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100vh;height:100lvh;pointer-events:none;z-index:5";

  // м'яка пляма для великих, розфокусованих сніжинок
  const plama = document.createElement("canvas"); plama.width = plama.height = 32;
  { const p = plama.getContext("2d"), g = p.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, "rgba(251,248,246,1)"); g.addColorStop(.35, "rgba(251,248,246,.55)"); g.addColorStop(1, "rgba(251,248,246,0)");
    p.fillStyle = g; p.fillRect(0, 0, 32, 32); }

  const v = (a, b) => a + Math.random() * (b - a);
  let W = 0, H = 0, snizhynky = [], kadr = 0, bulo = 0, pochatok = 0, skrol = 0;

  function snizhynka() {
    const k = Math.random();              // далекі дрібні, ближчі більші, зрідка зовсім близькі
    const [r, a, s, g] = k < .66 ? [v(.6, 1.2), v(.3, .6), v(13, 26), .15] : k < .93 ? [v(1.2, 2), v(.55, .85), v(26, 44), .3] : [v(6, 10), v(.22, .38), v(48, 66), .5];
    return { x: v(0, W), y: v(0, H), r, a, s, g, f: v(0, 6.3), h: v(5, 16), t: v(.25, .6) };
  }

  function rozmir() {
    const w = innerWidth, h = c.clientHeight || innerHeight;
    if (w === W && Math.abs(h - H) < 120) return;   // адресний рядок телефона то ховається, то ні
    W = w; H = h;
    const d = Math.min(devicePixelRatio || 1, 2);
    c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
    snizhynky = Array.from({ length: Math.round(Math.min(110, Math.max(38, W * H / 7800))) }, snizhynka);
  }

  function maliui(t) {
    kadr = requestAnimationFrame(maliui);
    const dt = Math.min(.05, (t - bulo) / 1000 || 0); bulo = t; pochatok ||= t;
    const poiava = Math.min(1, (t - pochatok) / 1800), viter = Math.sin(t / 9000) * 7, ds = scrollY - skrol; skrol = scrollY;
    x.clearRect(0, 0, W, H);
    x.fillStyle = "#FBF8F6";
    for (const o of snizhynky) {
      o.y += o.s * dt - ds * o.g;         // при прокрутці сніг трохи зсувається разом зі сторінкою
      o.x += viter * (.4 + o.g) * dt;
      if (o.y > H + 12) { o.y = -12; o.x = v(0, W); } else if (o.y < -12) { o.y = H + 12; o.x = v(0, W); }
      if (o.x > W + 20) o.x = -20; else if (o.x < -20) o.x = W + 20;
      const px = o.x + Math.sin(t / 1000 * o.t + o.f) * o.h;
      x.globalAlpha = o.a * poiava;
      if (o.r > 4) x.drawImage(plama, px - o.r, o.y - o.r, o.r * 2, o.r * 2);
      else { x.beginPath(); x.arc(px, o.y, o.r, 0, 6.2832); x.fill(); }
    }
  }

  function start() {
    cancelAnimationFrame(kadr); c.remove();
    if (!SVIATO.snih || spokii.matches) return;
    document.body.append(c); W = 0; rozmir(); skrol = scrollY; bulo = pochatok = 0;
    kadr = requestAnimationFrame(maliui);
  }
  addEventListener("resize", () => c.isConnected && rozmir());
  spokii.addEventListener("change", start);
  start();
}
