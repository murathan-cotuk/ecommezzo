import Link from 'next/link';
import { Art, Hero, Page, Rise, Sunrise } from './Blocks';

export default function Project({ title, text, url, images, logo, reel, features, quote, next }) {
  return (
    <Page>
      <Hero title={title} text={text} art={<Art kind={logo ? 'plate' : 'phones'} images={logo ? [logo] : images} />}>
        {url && <a className="btn" href={url} target="_blank" rel="noopener noreferrer">Website ansehen</a>}
      </Hero>
      {reel && (
        <section className="plain-sec reel">
          <div className="rise"><video controls autoPlay muted loop playsInline preload="metadata" src={reel.src} aria-label={reel.label} /></div>
          <div><h2>{reel.heading}</h2><p>{reel.text}</p><ul>{reel.list.map((l) => <li key={l}>{l}</li>)}</ul></div>
        </section>
      )}
      {features && <Rise title="Was wir umgesetzt haben" items={features} />}
      {quote && <section className="quote"><figure><blockquote>{quote[0]}</blockquote><figcaption>{quote[1]}</figcaption></figure></section>}
      <Link className="next" href={next[0]}><span>Nächstes Projekt</span>{next[1]}</Link>
      <Sunrise title="Ihr Projekt könnte das nächste sein" />
    </Page>
  );
}
