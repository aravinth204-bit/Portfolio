import ProjectPage, { Phone } from '../projects/ProjectPage';

const features = [
  ['A bill in a few taps', 'Several items in one bill, cash or UPI. For UPI, a QR code with the exact amount appears.'],
  ['Who owes how much', 'Dues for each customer, part payments, old balances, and reminders on WhatsApp in Tamil or English.'],
  ['Advance used by itself', 'Extra money a customer pays is kept as advance and taken off the next bill.'],
  ['Stock that counts down', 'Half kilo packets, one kilo packets and loose sugar go down with each sale. Low stock is shown on the home page.'],
  ['Real profit', 'Sales minus the buying price of the sugar sold and the month’s expenses.'],
  ['Closing the day', 'Money that came in and went out, by cash, UPI and bank, to check against the cash box.'],
];

const stack = ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'];

const steps = [
  ['Saved once', 'If the internet drops while saving, pressing Save again does not make a second bill.'],
  ['Totals come from the database', 'Bills, dues and advance are worked out in one place, so every phone shows the same amount.'],
  ['Corrected, not hidden', 'A cancelled bill stays in the list, and the app asks if the money was returned or kept.'],
];

export default function SugarPage() {
  return (
    <ProjectPage>
      <section className="case-hero case-sugar">
        <div className="container">
          <div>
            <p className="section-tag">Web app · Shop accounts</p>
            <h1>Karumbu Ledger</h1>
            <p className="case-lead">
              The daily accounts of a cane sugar business, on a phone: sales, customer dues, stock,
              expenses and profit, in Tamil and English.
            </p>
            <ul className="case-stack" aria-label="Built with">
              {stack.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <a className="btn btn-primary" href="#screens">See the screens</a>
            <p className="case-note">
              The <a href="https://sugar-adminpannel.vercel.app/" target="_blank" rel="noopener noreferrer">live app</a> is
              private and needs a sign-in. Customers and amounts on this page are made up.
            </p>
          </div>
          <Phone
            src="/sugar/home.webp"
            alt="Karumbu Ledger home on a phone: today’s sales, money received, dues, advance and stock"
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

      <section id="screens" className="section case-screens">
        <div className="container">
          <h2 className="section-heading">Made for the counter</h2>
          <img
            className="case-wide"
            src="/sugar/dues.webp"
            alt="Dues and payments on a computer: total to collect and each customer’s bills, payments and due"
            width="1440"
            height="900"
            loading="lazy"
          />
          <div className="case-gallery case-pair">
            <figure>
              <Phone src="/sugar/sale.webp" alt="New sale form on a phone with a UPI payment QR code" loading="lazy" />
              <figcaption>A sale, with the QR to pay</figcaption>
            </figure>
            <figure>
              <Phone src="/sugar/tamil.webp" alt="The home page in Tamil" loading="lazy" />
              <figcaption>The whole app in Tamil</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container case-study">
          <div>
            <h2 className="section-heading">Accounts must not be wrong</h2>
            <p>
              A shop phone loses its connection, two people sell at the same time, and a customer
              pays ₹500 against three old bills. A notebook copes with that; an app has to as well.
            </p>
            <p>
              So the rules for money live in the database, and the app can change sales and payments
              only through them.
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
