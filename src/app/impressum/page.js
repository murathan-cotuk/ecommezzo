import { Hero, Page } from '../../components/site/Blocks';

export default function Impressum() {
  return (
    <Page>
      <Hero title="Impressum" text="Angaben gemäß § 5 TMG" />
      <div className="legal">
        <section>
          <div>
            <h2>Hinweis: Unternehmensgründung</h2>
            <p>
              Dieses Impressum bleibt bestehen. Das Unternehmen Ecommezzo GmbH befindet sich derzeit in der
              Gründungsphase. Bis zum Abschluss der Eintragung im Handelsregister wird die Tätigkeit von
              Murathan Cotuk, Einzelunternehmer (Gründer) verantwortet.
            </p>
          </div>
        </section>
        <section>
          <h2>Impressum (vorläufig)</h2>
          <div>
            <p>Angaben gemäß § 5 TMG</p>
            <div>
              <p>Anbieter:</p>
              <p>Ecommezzo (in Gründung)</p>
              <p>Murathan Cotuk</p>
              <p>Robert-Koch-Str. 17</p>
              <p>41564, Kaarst</p>
              <p>Deutschland</p>
            </div>
            <div>
              <p>Kontakt:</p>
              <p>E-Mail: service@ecommezzo.com</p>
              <p>Website: www.ecommezzo.com</p>
            </div>
            <div>
              <p>Hinweis zur Unternehmensgründung:</p>
              <p>
                Das Unternehmen Ecommezzo GmbH befindet sich derzeit in der Gründungsphase. Bis zum Abschluss der
                Eintragung im Handelsregister wird die Tätigkeit von Murathan Cotuk, Einzelunternehmer (Gründer)
                verantwortet.
              </p>
            </div>
            <div>
              <p>Haftungsausschluss:</p>
              <p>
                Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit
                und Aktualität der Inhalte übernehmen wir jedoch keine Gewähr. Als Diensteanbieter sind wir gemäß § 7 Abs.1
                TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.
              </p>
            </div>
            <div>
              <p>Haftung für Links:</p>
              <p>
                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben.
                Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen.
              </p>
            </div>
            <div>
              <p>Urheberrecht:</p>
              <p>
                Die auf dieser Website erstellten Inhalte und Werke unterliegen dem deutschen Urheberrecht. Eine
                Vervielfältigung oder Verwendung ist nur mit ausdrücklicher Zustimmung des Urhebers gestattet.
              </p>
            </div>
            <div>
              <p>Bildnachweise:</p>
              <p>Unsplash.com, Pexels.com, Eigene Fotografien</p>
            </div>
            <div>
              <p>Stand dieses Impressums: 13.10.2025</p>
            </div>
          </div>
        </section>
      </div>
    </Page>
  );
}
