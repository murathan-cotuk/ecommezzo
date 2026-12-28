import Link from 'next/link';
import { Hero, Page, Sunrise } from '../../components/site/Blocks';
import { softwaresData } from './softwaresData';

export const metadata = {
  title: 'Software für Onlineshops | ecommezzo',
  description: 'DeepVision und weitere Werkzeuge von ecommezzo für Shopify-Shops.',
};

export default function SoftwaresPage() {
  return (
    <Page>
      <Hero title="Software für Ihren Shop" text="Werkzeuge, die zeigen, was in Ihrem Shop passiert." />
      <section className="plain-sec">
        {softwaresData.map((software) => (
          <article key={software.id} className="product">
            <div>
              <h2>{software.name}</h2>
              <p>{software.description}</p>
              <p className="price">${software.price} pro Monat{software.originalPrice && <s>${software.originalPrice}</s>}</p>
              <Link className="btn" href={`/softwares/${software.slug}`}>{software.name} ansehen</Link>
            </div>
            <ul>{software.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </article>
        ))}
      </section>
      <Sunrise title="Fragen zur Software?" text="Wir zeigen Ihnen gern, wie sie in Ihrem Shop funktioniert." />
    </Page>
  );
}
