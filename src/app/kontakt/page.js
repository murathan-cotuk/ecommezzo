import KontaktForm from '../../components/KontaktForm';
import { Hero, Page } from '../../components/site/Blocks';

export default function Kontakt() {
  return (
    <Page>
      <Hero title="Erzählen Sie uns von Ihrem Projekt" text="Drei kurze Fragen, dann Ihre Kontaktdaten. Die Erstberatung ist kostenlos." />
      <section className="contact" id="kontakt-form">
        <KontaktForm />
        <aside>
          <h2>Lieber direkt?</h2>
          <ul>
            <li><a href="mailto:service@ecommezzo.com">service@ecommezzo.com</a></li>
            <li><a href="https://www.instagram.com/ecommezzo/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href="https://tr.linkedin.com/company/ecommezzo" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </aside>
      </section>
    </Page>
  );
}
