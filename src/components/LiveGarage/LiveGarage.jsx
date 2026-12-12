import { useEffect, useState } from "react";
import { useLang } from "../../i18n/LangContext.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import { Pin, Check, Nav } from "../Icons/Icons.jsx";
import "./LiveGarage.css";

const cars = [
  { name: "BMW", src: "/cars/bmw.webp", className: "lg__vehicle--one" },
  { name: "Mercedes", src: "/cars/merc.webp", className: "lg__vehicle--two" },
  { name: "Audi", src: "/cars/audi.webp", className: "lg__vehicle--three" },
];

export default function LiveGarage() {
  const { t } = useLang();
  const [free, setFree] = useState(7);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setFree((value) => (value === 7 ? 8 : value === 8 ? 7 : 7));
    }, 5200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="lg" aria-label={t.bays.live}>
      <div className="container lg__layout">
        <Reveal className="lg__copy">
          <span className="lg__eyebrow"><i className="lg__dot" />{t.bays.live}</span>
          <h2>{t.bays.headline}</h2>
          <p>{t.bays.description}</p>
          <div className="lg__availability">
            <span className="lg__availability-number" key={free}>{String(free).padStart(2, "0")}</span>
            <span className="lg__availability-copy">{t.bays.freeNow}</span>
          </div>
          <div className="lg__meta"><span>01</span><i />{t.bays.liveCaption}</div>
        </Reveal>

        <Reveal variant="zoom" className="lg__visual">
          <div className="lg__scene" aria-label={t.bays.sceneAlt}>
            <div className="lg__scene-photo" />
            <div className="lg__photo-shade" />
            <div className="lg__scene-topline">
              <span className="lg__live-mark"><i /> LIVE GARAGE VIEW</span>
              <span className="lg__scene-index">PARKY / 01</span>
            </div>

            <div className="lg__route-panel" aria-hidden="true">
              <span className="lg__route-start"><Nav /></span>
              <svg className="lg__route-svg" viewBox="0 0 700 300" preserveAspectRatio="none">
                <path className="lg__route-shadow" d="M30 255 C155 255 115 175 250 180 S390 210 430 130 S545 75 650 65" />
                <path className="lg__route-path" d="M30 255 C155 255 115 175 250 180 S390 210 430 130 S545 75 650 65" />
              </svg>
              <div className="lg__route-destination"><Pin /><b>P</b><i /></div>
            </div>

            {cars.map((car) => (
              <div className={`lg__vehicle ${car.className}`} key={car.name}>
                <img src={car.src} alt="" draggable="false" />
                <span className="lg__vehicle-light" />
              </div>
            ))}

            <div className="lg__spot-status">
              <span className="lg__status-check"><Check /></span>
              <span><b>{t.bays.spotFound}</b><small>{t.bays.spotSub}</small></span>
            </div>
            <div className="lg__scene-footer">
              <span className="lg__footer-line" />
              <span>{t.bays.sceneCaption}</span>
              <b>01 — 03</b>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
