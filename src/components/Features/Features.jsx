import { useLang } from "../../i18n/LangContext.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import { Check, Pin, Nav, Calendar } from "../Icons/Icons.jsx";
import "./Features.css";

export default function Features() {
  const { t } = useLang();
  const f = t.feat;

  return (
    <section className="feat" id="features">
      <div className="container feat__layout">
        <Reveal className="feat__copy">
          <span className="feat__eyebrow"><i />{f.eyebrow}</span>
          <h2>{f.title}</h2>
          <p>{f.description}</p>
          <div className="feat__benefits">
            <span><Check />{f.points[0]}</span>
            <span><Check />{f.points[1]}</span>
            <span><Check />{f.points[2]}</span>
          </div>
          <a className="feat__link" href="#how">{f.cta}<b>↗</b></a>
        </Reveal>

        <Reveal variant="zoom" className="feat__visual">
          <div className="feat__city-glow" />
          <div className="feat__city">
            <div className="feat__skyline feat__skyline--back"><i /><i /><i /><i /><i /><i /></div>
            <div className="feat__skyline feat__skyline--front"><i /><i /><i /><i /><i /></div>
            <div className="feat__roads"><span /><span /><span /></div>
            <div className="feat__route"><i /><i /><i /></div>
            <div className="feat__pin"><Pin /><b>P</b><span /></div>
            <div className="feat__mini-card feat__mini-card--top"><span><Nav /></span><div><b>{f.nearby}</b><small>{f.nearbySub}</small></div></div>
            <div className="feat__mini-card feat__mini-card--bottom"><span><Calendar /></span><div><b>{f.reserve}</b><small>{f.reserveSub}</small></div><Check className="feat__mini-check" /></div>
            <div className="feat__light feat__light--one" /><div className="feat__light feat__light--two" />
          </div>
          <span className="feat__visual-caption">PARKY <i /> SMART CITY EXPERIENCE</span>
        </Reveal>
      </div>
    </section>
  );
}
