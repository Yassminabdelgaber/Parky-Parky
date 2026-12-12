import { useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import Skyline from "./Skyline.jsx";
import { Check, Qr } from "../Icons/Icons.jsx";
import "./Hero.css";

const Pin = () => (
  <svg viewBox="0 0 100 124" className="hs-pin__svg" aria-hidden="true">
    <defs>
      <linearGradient id="hp-g" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stopColor="#ffe2c2" />
        <stop offset="0.5" stopColor="#f4b97a" />
        <stop offset="1" stopColor="#e0587f" />
      </linearGradient>
    </defs>
    <path d="M50 4C26 4 8 22 8 46c0 30 42 74 42 74s42-44 42-74C92 22 74 4 50 4Z" fill="url(#hp-g)" />
    <circle cx="50" cy="46" r="27" fill="#5c1a30" />
    <text x="50" y="58" textAnchor="middle" fontSize="34" fontWeight="800" fill="#ffe2c2" fontFamily="Plus Jakarta Sans, sans-serif">P</text>
  </svg>
);

const FROND = "M66 84 C48 60 22 60 6 84 C28 72 48 74 66 84Z";
const Palm = ({ className }) => (
  <svg viewBox="0 0 130 190" className={className} aria-hidden="true">
    <path d="M62 190 C60 150 64 116 67 86" stroke="#1d0910" strokeWidth="7" fill="none" strokeLinecap="round" />
    {[-115, -75, -35, 0, 35, 75, 115].map((a) => (
      <path key={a} d={FROND} fill="#1d0910" transform={`rotate(${a} 66 84)`} />
    ))}
  </svg>
);

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;
  const ref = useRef(null);

  const stars = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        x: (i * 53.7) % 100,
        y: (i * 31.3) % 46,
        s: 1 + ((i * 7) % 3),
        d: ((i * 0.37) % 4).toFixed(2),
      })),
    []
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const loop = () => {
      cx += (tx - cx) * 0.07;
      cy += (ty - cy) * 0.07;
      el.style.setProperty("--mx", cx.toFixed(3));
      el.style.setProperty("--my", cy.toFixed(3));
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onScroll = () => {
      const p = Math.min(1, Math.max(0, window.scrollY / el.offsetHeight));
      el.style.setProperty("--sp", p.toFixed(3));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!reduce) {
      el.addEventListener("pointermove", onMove);
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section className="hero" id="home" ref={ref}>
      <div className="hs-bg" aria-hidden="true">
        <div className="hs-glow" />
        {stars.map((s, i) => (
          <i key={i} className="hs-star" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }} />
        ))}
        <Skyline />
        <i className="hs-haze" />
      </div>

      <div className="hs-stage" aria-hidden="true">
        <div className="hs-garage">
          <div className="hs-pin">
            <Pin />
            <i className="hs-ring" />
            <i className="hs-ring hs-ring--2" />
          </div>
          <div className="hs-chip hs-chip--free"><i className="hs-live" />{h.chipFree}</div>
          <div className="hs-chip hs-chip--qr"><Qr width={15} height={15} />{h.chipQr}<Check width={14} height={14} /></div>
          <div className="hs-garage__body">
            <div className="hs-garage__sign">
              <span className="hs-garage__mark">P</span>
              <b dir="ltr">Parky</b>
            </div>
            <div className="hs-garage__floors" />
            <div className="hs-garage__door"><i /></div>
            <div className="hs-barrier"><span className="hs-barrier__post" /><span className="hs-barrier__arm" /></div>
          </div>
        </div>

        <Palm className="hs-palm hs-palm--a" />
        <Palm className="hs-palm hs-palm--b" />
        <div className="hs-road"><i className="hs-road__lane" /></div>

        <div className="hs-car">
          <div className="hs-car__flip">
            <i className="hs-car__beam" />
            <i className="hs-car__shadow" />
            <img className="hs-car__img" src="/cars/audi.webp" alt="" draggable="false" />
          </div>
        </div>
      </div>

      <div className="container hero__inner">
        <h1 className="hero__title">
          <span className="hero__mask"><span className="hero__line">{h.titleA}</span></span>
          <span className="hero__mask"><span className="hero__line hero__line--gold">{h.titleB}</span></span>
        </h1>
        <p className="hero__text">{h.text}</p>
        <div className="hero__cta">
          <Link to={{ pathname: "/", hash: "#download" }} className="btn btn--gold btn--lg">{h.primary}</Link>
          <Link to={{ pathname: "/", hash: "#how" }} className="btn btn--glass btn--lg">{h.secondary}</Link>
        </div>
      </div>

      <a className="hero__scroll" href="#how" aria-label={h.scroll}>
        <span className="hero__mouse"><i /></span>
      </a>
    </section>
  );
}
