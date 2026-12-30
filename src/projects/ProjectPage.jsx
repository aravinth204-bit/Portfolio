import '../components/index.css';
import './page.css';

export function Phone({ src, alt, ...image }) {
  return (
    <span className="case-phone">
      <img src={src} alt={alt} width="600" height="1267" {...image} />
    </span>
  );
}

/** The frame of every project page: bar with the way back, call to action and footer. */
export default function ProjectPage({ children }) {
  return (
    <>
      <header className="case-bar">
        <div className="container">
          <a className="case-brand" href="/">ARAVINTH</a>
          <a className="case-back" href="/#projects">← All work</a>
        </div>
      </header>

      <main>
        {children}

        <section className="section case-end">
          <div className="container">
            <h2 className="section-heading">Have an idea like this?</h2>
            <a className="btn btn-primary" href="/#contact">Let’s talk</a>
          </div>
        </section>
      </main>

      <footer className="case-foot">
        <div className="container">© 2026 Aravinth S.</div>
      </footer>
    </>
  );
}
