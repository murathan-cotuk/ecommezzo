import Link from 'next/link';
import { Page, Sunrise } from '../components/site/Blocks';

export default function Home() {
  return (
    <Page>
      <section id="start" className="film" aria-label="Aus einzelnen Teilen entsteht ein Onlineshop">
        <div className="stage">
          <canvas id="scene" aria-hidden="true" />
          <div className="hero" id="hero">
            <h1>Aus vielen Teilen wird ein starker Onlineshop</h1>
            <p>Ecommezzo vereint Strategie, Design, Technik und Marketing in einer Agentur.</p>
          </div>
          <p className="hint" id="hint">Scrollen und zusehen, wie er entsteht</p>
          <p className="cap" id="cap">Jedes Teil findet seinen Platz.</p>
          <div className="points" id="points">
            <h2>Was in Ihrem Shop steckt</h2>
            <ol>
              <li><h3>Strategie</h3><p>Zielgruppe, Sortiment und Ziele geben die Richtung vor.</p></li>
              <li><h3>Design</h3><p>Ein Auftritt, der nach Ihrer Marke aussieht und nicht nach Vorlage.</p></li>
              <li><h3>Technik</h3><p>Shopify, Shopify Plus oder WordPress, schnell auf jedem Gerät.</p></li>
              <li><h3>Marketing</h3><p>SEO, Google Ads und Meta bringen die richtigen Besucher.</p></li>
              <li><h3>Marktplätze</h3><p>Ihr Sortiment auch auf Amazon, eBay, Otto und Zalando.</p></li>
            </ol>
          </div>
        </div>
      </section>

      <section id="leistungen" className="services">
        <h2 className="big">Drei Disziplinen, ein Team</h2>
        <div className="stack">
          <article className="panel web"><div className="card">
            <div className="txt"><h3>Webdesign und Onlineshops</h3><p>Shops und Websites, die Ihre Marke tragen und Besucher zum Kauf führen.</p><Link className="more" href="/webdesign">Mehr zum Webdesign</Link><ul><li>Shopify und Shopify Plus</li><li>WordPress</li><li>Shop-Relaunch</li><li>UI/UX-Design</li></ul></div>
            <div className="art phones" data-art="phones"><img src="/site/megaman1.webp" alt="Mobiler Shop von Megaman Jeans" /><img src="/site/kinetiqss1.webp" alt="Mobile Website von Kinetiq PhysioMed" /><img src="/site/megaman3.webp" alt="Produktübersicht von Megaman Jeans" /></div>
          </div></article>
          <article className="panel mar"><div className="card">
            <div className="txt"><h3>Marketing</h3><p>Kampagnen, die auf Umsatz ausgerichtet sind und deren Ergebnis Sie nachvollziehen können.</p><Link className="more" href="/marketing">Mehr zum Marketing</Link><ul><li>Suchmaschinenoptimierung</li><li>Google Ads und Shopping</li><li>Meta-Anzeigen</li><li>Conversion-Optimierung</li></ul></div>
            <div className="art bars" data-art="bars" aria-hidden="true" />
          </div></article>
          <article className="panel mkt"><div className="card">
            <div className="txt"><h3>Marktplätze</h3><p>Ihr Sortiment dort, wo Ihre Kunden bereits suchen, von der Listung bis zur Werbung.</p><Link className="more" href="/marktplatz">Mehr zu Marktplätzen</Link><ul><li>Amazon und Amazon PPC</li><li>eBay</li><li>Otto</li><li>Zalando</li></ul></div>
            <div className="art boxes" data-art="boxes" aria-hidden="true" />
          </div></article>
        </div>
      </section>

      <section id="projekte" className="wall">
        <div className="view"><div className="plane">
          <div className="t c"><h2>Ausgewählte Projekte</h2><canvas id="title" aria-hidden="true" /></div>
          <Link className="t t1" href="/projekte/megaman"><img src="/site/laptop.webp" alt="Shop von Megaman Jeans auf Laptop und Smartphone" /><b>Megaman Fashion</b></Link>
          <Link className="t t2" href="/projekte/kinetiq-physiomed"><img src="/site/kinetiqss3.webp" alt="" /><img src="/site/kinetiqss1.webp" alt="Website von Kinetiq PhysioMed auf dem Smartphone" /><b>Kinetiq PhysioMed</b></Link>
          <Link className="t t3" href="/projekte/metropol"><img src="/site/metropol.png" alt="Metropol Agency" /></Link>
          <Link className="t t4" href="/projekte/moongirl"><img src="/site/moongirl.png" alt="Moongirl Lingerie" /></Link>
          <div className="t t5"><img src="/site/megaman1.webp" alt="Startseite des Megaman-Shops auf dem Smartphone" /><img src="/site/megaman3.webp" alt="" /></div>
          <div className="t t6"><img src="/site/megaman2.webp" alt="Hoodie-Kategorie im Megaman-Shop" /></div>
        </div></div>
      </section>

      <section id="stimmen" className="voices">
        <figure className="lead"><blockquote>„Professionelle Betreuung von Anfang bis Ende. Unser Shopify Shop läuft perfekt!“</blockquote><figcaption>Önder G., Marketing Director, Megaman Fashion</figcaption></figure>
        <div>
          <figure><blockquote>„Ecommezzo hat unsere Website komplett transformiert.“</blockquote><figcaption>Rene G., Co-Founder, Kinetiq PhysioMed</figcaption></figure>
          <figure><blockquote>„Die beste E-Commerce Agentur, mit der wir je gearbeitet haben.“</blockquote><figcaption>Anna S., Moongirl Lingerie</figcaption></figure>
        </div>
      </section>

      <Sunrise title="Lassen wir Ihren Shop aufgehen" />
    </Page>
  );
}
