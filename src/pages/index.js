
import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function Home() {
  return (
    <Layout
      title="PRISM Documentation"
      description="Official documentation for PRISM Shopify themes"
    >
      <main>
        <header className="hero">
          <div className="container">
            <p>THE PRISM THEME COLLECTION</p>
            <h1 className="hero__title">PRISM</h1>
            <p className="hero__subtitle">
              Independent themes. Creative commerce.
            </p>
            <Link
              className="button button--primary button--lg"
              to="/docs/intro"
            >
              Explore documentation
            </Link>
          </div>
        </header>

        <section className="container margin-vert--xl">
          <h2>Explore PRISM editions</h2>
          <div className="row">
            <div className="col col--6">
              <h3>PRISM Urban Creative</h3>
              <p>
                An eclectic, urban and cosmopolitan theme
                for independent concept stores.
              </p>
              <Link to="/docs/urban-creative/overview">
                Explore Urban Creative →
              </Link>
            </div>

            <div className="col col--6">
              <h3>PRISM Queer</h3>
              <p>
                A future edition exploring identity,
                expression and contemporary queer culture.
              </p>
              <Link to="/docs/queer/overview">
                Discover PRISM Queer →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
