import ProjectPage, { Phone } from '../projects/ProjectPage';

const features = [
  ['A website that shows the work', 'Designs by type of embroidery, how an order goes, common questions and an enquiry form.'],
  ['Every order in one place', 'From a new enquiry to delivery in six steps, with the due date, advance and balance.'],
  ['Reminders on WhatsApp', 'Orders due today and tomorrow come first. One tap opens WhatsApp with the message written.'],
  ['Measurements remembered', 'Type a returning customer’s number, and the name and last measurements fill in.'],
  ['The gallery without a developer', 'The owner uploads a photo with its price and pins the best ones. The website shows them right away.'],
  ['Bills, job cards and backup', 'Print a bill for the customer and a job card for the stitcher. Download all orders as a file.'],
];

const stack = ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Drizzle ORM', 'Cloudinary'];

const steps = [
  ['The password never stays in the browser', 'Signing in gives a signed cookie that page scripts cannot read. It ends after seven days.'],
  ['Limits on guessing and spam', 'Sign-in attempts and enquiries are counted in the database, so every server sees the same count.'],
  ['No false “saved” message', 'If the database cannot be reached, the visitor is told and sent to WhatsApp, so no enquiry is lost quietly.'],
];

export default function AariPage() {
  return (
    <ProjectPage>
      <section className="case-hero case-aari">
        <div className="container">
          <div>
            <p className="section-tag">Website · Admin panel</p>
            <h1>Aari Work Studio</h1>
            <p className="case-lead">
              A website and an order book for Tales by Threads, a hand embroidery studio in
              Gobichettipalayam. Visitors see the work and ask for a blouse; the studio runs the
              order from a phone.
            </p>
            <ul className="case-stack" aria-label="Built with">
              {stack.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <a className="btn btn-primary" href="https://aari-work-web.vercel.app/" target="_blank" rel="noopener noreferrer">
              Open the website
            </a>
            <p className="case-note">The admin panel is private. Customers and orders on this page are made up.</p>
          </div>
          <Phone
            src="/aari/home.webp"
            alt="Tales by Threads website on a phone: Heirloom aari work, stitched to your measure"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-heading">What it does</h2>
          <ul className="case-features">
            {features.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section case-screens">
        <div className="container">
          <h2 className="section-heading">The website, and the desk behind it</h2>
          <img
            className="case-wide"
            src="/aari/website.webp"
            alt="Website gallery on a computer with three embroidered blouse designs"
            width="1440"
            height="900"
            loading="lazy"
          />
          <img
            className="case-wide"
            src="/aari/admin.webp"
            alt="Admin panel on a computer with delivery reminders, revenue and orders by due date"
            width="1440"
            height="900"
            loading="lazy"
          />
          <div className="case-gallery case-pair">
            <figure>
              <Phone src="/aari/overview.webp" alt="Admin overview on a phone with two delivery reminders" loading="lazy" />
              <figcaption>Who to remind today</figcaption>
            </figure>
            <figure>
              <Phone src="/aari/orders.webp" alt="Order list on a phone with stage, delivery date and balance" loading="lazy" />
              <figcaption>Orders with stage and balance</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container case-study">
          <div>
            <h2 className="section-heading">Safe with customers’ details</h2>
            <p>
              The site is public, but behind it are names, phone numbers, measurements and payments.
              Those must stay with the studio.
            </p>
            <p>
              So the server checks every request for orders and every change to the gallery, not only
              the page that shows them.
            </p>
          </div>
          <ol className="case-steps">
            {steps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </ProjectPage>
  );
}
