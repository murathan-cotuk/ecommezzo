import { Fragment } from 'react';
import Link from 'next/link';
import Motion from './Motion';

export function Page({ children }) {
  return <main className="eco">{children}<Motion /></main>;
}

export function Art({ kind, labels, images }) {
  return (
    <div className={`art ${kind}`} data-art={kind} data-labels={labels} aria-hidden={images ? undefined : true}>
      {images?.map(([src, alt]) => <img key={src} src={src} alt={alt} />)}
    </div>
  );
}

// Dark page opening. With an object it is a scroll scene, without one a compact title.
export function Hero({ title, text, art, children }) {
  const inner = (
    <>
      <div className="sub-sun" aria-hidden="true" />
      <div className="sub-copy"><h1>{title}</h1>{text && <p>{text}</p>}{children}</div>
      {art && <div className="sub-art">{art}</div>}
    </>
  );
  return art ? <section className="sub"><div className="sub-stage">{inner}</div></section> : <section className="sub-short">{inner}</section>;
}

// Large cards that stack up in depth while scrolling
export function Panels({ title, items }) {
  return (
    <section className="services">
      <h2 className="big">{title}</h2>
      <div className="stack">
        {items.map(({ id, heading, text, list, art, tone, href, more }) => (
          <Fragment key={heading}>
            {id && <span id={id} className="anchor" />}
            <article className={`panel ${tone}`}><div className="card">
              <div className="txt"><h3>{heading}</h3><p>{text}</p>{href && <Link className="more" href={href}>{more}</Link>}<ul>{list.map((l) => <li key={l}>{l}</li>)}</ul></div>
              {art}
            </div></article>
          </Fragment>
        ))}
      </div>
    </section>
  );
}

export function Rise({ title, text, items, tone = '' }) {
  return (
    <section className={`plain-sec ${tone}`}>
      <h2 className="big">{title}</h2>{text && <p className="lead-in">{text}</p>}
      <div className={`rise n${items.length}`}>
        {items.map(({ id, heading, text: body, list }) => <article key={heading} id={id} className="tile"><h3>{heading}</h3><p>{body}</p>{list && <ul>{list.map((l) => <li key={l}>{l}</li>)}</ul>}</article>)}
      </div>
    </section>
  );
}

// Steps that fly out of the depth towards the viewer
export function Tunnel({ id, title, steps }) {
  return (
    <section id={id} className="tunnel" style={{ '--n': steps.length }}>
      <div className="tunnel-stage">
        <div className="tunnel-sun" aria-hidden="true" />
        <h2>{title}</h2>
        <ol>{steps.map(([h, t]) => <li key={h}><h3>{h}</h3><p>{t}</p></li>)}</ol>
      </div>
    </section>
  );
}

export function Sunrise({ title, text = 'Erzählen Sie uns, wo Sie stehen und was Sie erreichen möchten. Die Erstberatung ist kostenlos.', label = 'Gespräch vereinbaren' }) {
  return (
    <section id="kontakt" className="end">
      <div className="orb" aria-hidden="true" />
      <h2 className="big">{title}</h2><p>{text}</p>
      <Link className="btn dark" href="/kontakt">{label}</Link>
    </section>
  );
}
