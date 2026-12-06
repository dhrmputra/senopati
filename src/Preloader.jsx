import { useEffect, useRef, useState } from "react";

const CSS = `
  .loader-screen { position: fixed; inset: 0; z-index: 100; }
  .loader-screen.is-leaving { pointer-events: none; }

  /* Panel lebih tinggi dari layar: tepi bawah yang melengkung ikut keluar bersama panel,
     jadi tidak ada sisa warna krem yang menempel di navbar. */
  .loader-panel {
    position: absolute; top: 0; left: 0; right: 0;
    height: calc(100vh + 14vh);
    background: radial-gradient(ellipse at 50% 38%, #fffdf9 0%, #faf4ee 62%) #faf4ee;
    border-radius: 0 0 50% 50% / 0 0 14vh 14vh;
    will-change: transform;
  }
  .loader-content {
    position: absolute; top: 0; left: 0; right: 0;
    height: 100vh; height: 100dvh;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    padding: 0 24px;
  }

  .is-leaving .loader-panel { animation: loaderPanelUp 1200ms cubic-bezier(0.7, 0, 0.3, 1) 100ms forwards; }
  .is-leaving .loader-content { animation: loaderContentOut 700ms cubic-bezier(0.4, 0, 0.2, 1) forwards; }

  @keyframes loaderPanelUp { to { transform: translate3d(0, -130vh, 0); } }
  @keyframes loaderContentOut { to { opacity: 0; transform: translate3d(0, -28px, 0) scale(1.03); } }
  @keyframes loaderLogoIn { from { opacity: 0; transform: translate3d(0, 18px, 0) scale(0.94); } to { opacity: 1; transform: none; } }
  @keyframes loaderFloat { 0%, 100% { transform: translate3d(0, 0, 0); } 50% { transform: translate3d(0, -8px, 0); } }
  @keyframes loaderFade { to { opacity: 0; } }

  @media (prefers-reduced-motion: reduce) {
    .loader-logo { animation: none !important; }
    .is-leaving .loader-panel { animation: loaderFade 350ms ease forwards; }
    .is-leaving .loader-content { animation: none; }
  }
`;

/**
 * Loading screen saat pertama kali masuk website.
 * - Progress asli: menunggu gambar penting (images) di-load + di-decode, dan font siap.
 * - minTime  : durasi minimum tampil (ms) supaya tidak berkedip.
 * - onReveal : dipanggil saat tirai sudah terangkat -> animasi hero dimulai.
 */
export default function Preloader({ logo, images = [], minTime = 1600, onReveal }) {
  const [phase, setPhase] = useState("loading"); // loading -> leaving -> gone
  const bar = useRef(null);
  const label = useRef(null);
  const target = useRef(0);
  const revealed = useRef(false);

  const fireReveal = () => {
    if (revealed.current) return;
    revealed.current = true;
    onReveal?.();
  };

  useEffect(() => {
    const html = document.documentElement;
    html.style.overflow = "hidden";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    let alive = true;
    const total = images.length + 1; // gambar + font
    let loaded = 0;
    const done = () => {
      if (!alive) return;
      loaded += 1;
      target.current = (loaded / total) * 100;
    };
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
      (img.decode ? img.decode() : new Promise((res, rej) => { img.onload = res; img.onerror = rej; })).then(done, done);
    });
    Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 2500))]).then(done);

    const timers = [setTimeout(() => { target.current = 100; }, 8000)]; // pengaman jika ada yang gagal
    let raf;
    let shown = 0;
    let finished = false;
    const t0 = performance.now();

    const tick = (now) => {
      const goal = Math.min(target.current, ((now - t0) / minTime) * 100);
      shown += (goal - shown) * 0.1;
      if (goal >= 100 && shown > 99.5) shown = 100;
      if (bar.current) bar.current.style.transform = `scaleX(${shown / 100})`;
      if (label.current) label.current.textContent = `${Math.round(shown)}%`;

      if (shown >= 100 && !finished) {
        finished = true;
        timers.push(setTimeout(() => setPhase("leaving"), 220));
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      html.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (phase === "leaving") {
      document.documentElement.style.overflow = ""; // scroll boleh jalan lagi saat tirai naik
      const t1 = setTimeout(fireReveal, 500);
      const t2 = setTimeout(() => setPhase("gone"), 2000); // pengaman bila animationend tidak terpanggil
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
    if (phase === "gone") fireReveal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div role="status" aria-live="polite" className={`loader-screen ${phase === "leaving" ? "is-leaving" : ""}`}>
      <style>{CSS}</style>
      <span className="sr-only">Loading</span>

      <div
        className="loader-panel"
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) setPhase("gone");
        }}
      >
        <div className="loader-content">
          <img
            src={logo}
            alt=""
            draggable="false"
            className="loader-logo h-auto w-[min(62vw,300px)] select-none"
            style={{ animation: "loaderLogoIn 1000ms cubic-bezier(0.16,1,0.3,1) both, loaderFloat 3.2s ease-in-out 1000ms infinite" }}
          />
          <div className="mt-8 h-[3px] w-[min(62vw,260px)] overflow-hidden rounded-full bg-[#351e13]/15">
            <div ref={bar} className="h-full w-full origin-left rounded-full bg-[#ed6b00]" style={{ transform: "scaleX(0)" }} />
          </div>
          <span ref={label} aria-hidden="true" className="mt-3 font-['Barlow_Condensed'] text-sm font-semibold tabular-nums tracking-[0.25em] text-[#351e13]/70">
            0%
          </span>
        </div>
      </div>
    </div>
  );
}
