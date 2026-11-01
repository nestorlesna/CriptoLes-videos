/* Runtime de los videos largos. window.__CL = { total, thumb, escenas[{id,start,dur,last}], anims[{sel,t,fx,dur,…}], subs[{id,start,dur}], prog{from,to} }.
 * Único timeline GSAP pausado y seek-safe: fromTo con estado inicial explícito e immediateRender:false.
 * Los elementos que entran nacen con .a-in (opacity 0).
 */
(function () {
  const C = window.__CL;
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  const IR = { immediateRender: false };
  const FX = {
    up: (a) => [{ opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: a.dur || 0.5, ease: "power3.out" }],
    down: (a) => [{ opacity: 0, y: -34 }, { opacity: 1, y: 0, duration: a.dur || 0.5, ease: "power3.out" }],
    left: (a) => [{ opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: a.dur || 0.5, ease: "power3.out" }],
    right: (a) => [{ opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: a.dur || 0.5, ease: "power3.out" }],
    pop: (a) => [{ opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: a.dur || 0.45, ease: "back.out(1.7)" }],
    fade: (a) => [{ opacity: 0 }, { opacity: 1, duration: a.dur || 0.35, ease: "power1.out" }],
    out: (a) => [{ opacity: 1 }, { opacity: 0, duration: a.dur || 0.25, ease: "power1.in" }],
    tween: (a) => [Object.assign({}, a.from), Object.assign({}, a.to, { duration: a.dur || 0.6, ease: a.ease || "power2.inOut" })],
  };
  const fmt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  C.anims.forEach((a) => {
    if (a.fx === "count") {
      const el = document.querySelector(a.sel), st = { v: 0 };
      if (!el) return;
      tl.to(st, { v: a.to, duration: a.dur || 1.5, ease: "power1.out", onUpdate: () => { el.textContent = fmt(st.v); } }, a.t);
      return;
    }
    const [from, to] = (FX[a.fx] || FX.up)(a);
    tl.fromTo(a.sel, from, Object.assign(to, IR), a.t);
  });

  // Entrada/salida de cada escena: título y visual. Deriva lenta del visual para que las escenas largas no queden congeladas.
  C.escenas.forEach((f) => {
    const hd = `#s-${f.id} .head`, dr = `#s-${f.id} .drift`;
    if (document.querySelector(hd)) tl.fromTo(hd, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, f.start + 0.05);
    tl.fromTo(dr, { scale: 1 }, { scale: 1.022, duration: f.dur, ease: "none" }, f.start);
    if (!f.last) tl.to(`#s-${f.id} .scene-in`, { opacity: 0, duration: 0.28, ease: "power1.in" }, f.start + f.dur - 0.3);
  });
  (C.subs || []).forEach((s) => tl.fromTo(`#${s.id} p`, { opacity: 0 }, { opacity: 1, duration: 0.14, ease: "none" }, s.start));
  if (document.querySelector("#prog-fill")) tl.fromTo("#prog-fill", { scaleX: C.prog.from }, { scaleX: C.prog.to, duration: C.total, ease: "none" }, 0);

  // Si un visual no entra en su zona se achica entero; nunca pisa el subtítulo.
  function fit() {
    document.querySelectorAll(".vis").forEach((v) => {
      const w = v.querySelector(".vw"), d = v.querySelector(".drift"), prev = v.parentElement.parentElement.style.display;
      v.parentElement.parentElement.style.display = "block";
      w.style.setProperty("--fit", 1);
      const kids = Array.from(d.children);
      let need = 0, wide = 0;
      kids.forEach((c) => { need += c.offsetHeight; wide = Math.max(wide, c.offsetWidth); });
      need += Math.max(0, kids.length - 1) * 26;
      const k = need > 0 ? Math.min(1.16, (v.clientHeight - 8) / need, 1760 / Math.max(wide, 1)) : 1;
      w.style.setProperty("--fit", k.toFixed(3));
      v.parentElement.parentElement.style.display = prev;
    });
  }
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  window.__timelines["main"] = tl;
  tl.seek(0);
})();
