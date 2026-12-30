import '../components/index.css';
import './Doom.css';

const features = [
  ['Wakes on “Hey Doom”', 'Listens for its name even while the phone is locked. The wake word is recognised on the phone itself.'],
  ['Messages by voice', 'Tells who wrote, reads the message aloud, asks for an answer and sends the reply.'],
  ['Calls, hands free', 'Says who is calling, then takes or declines the call on a spoken “answer” or “cut”.'],
  ['Reminders that speak', 'Alarms and reminders are said aloud. A travel alarm wakes you before your stop.'],
  ['Office mode', 'When speaking is not possible, type to Doom and hear the answers in your headphones.'],
  ['Everyday questions', 'Weather, news, cricket scores and general questions, answered in spoken Tamil.'],
];

const results = [
  ['Close to the phone', 31, 76],
  ['One metre away', 18, 68],
  ['With fan noise', 13, 56],
];

const stack = ['Kotlin', 'Android', 'sherpa-onnx', 'Android speech and Tamil TTS', 'Gemini API', 'Open-Meteo', 'Robolectric'];

const screens = [
  ['message', 'Doom has read a message aloud and asks whether to reply, with Yes and Not now buttons', 'Reads a message, then offers to reply'],
  ['actions', 'Quick actions such as torch, drive, call, alarm and photo, and fun with quiz, joke and story', 'Quick actions for when tapping is faster'],
  ['settings', 'Settings with announce callers, busy mode, office mode and drive mode', 'Modes for work, driving and busy hours'],
];

function Phone({ name, alt, ...image }) {
  return (
    <span className="doom-phone">
      <img src={`/doom/${name}.webp`} alt={alt} width="600" height="1267" {...image} />
    </span>
  );
}

export default function DoomPage() {
  return (
    <>
      <header className="doom-bar">
        <div className="container">
          <a className="doom-brand" href="/">ARAVINTH</a>
          <a className="doom-back" href="/#projects">← All work</a>
        </div>
      </header>

      <main>
        <section className="doom-hero">
          <div className="container">
            <div>
              <p className="section-tag">Android app · Voice AI</p>
              <h1>Doom</h1>
              <p className="doom-lead">
                A personal assistant for Android that speaks Tamil. Say “Hey Doom” and it reads
                messages, answers calls, sets reminders and keeps the conversation going.
              </p>
              <ul className="doom-stack" aria-label="Built with">
                {stack.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p className="doom-note">A personal project that I use on my own phone. It is not on the Play Store.</p>
            </div>
            <Phone
              name="home"
              alt="Doom home screen: a 24-hour ring around the assistant’s face, the next reminder, a missed call and a new message"
              fetchPriority="high"
            />
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2 className="section-heading">What it does</h2>
            <ul className="doom-features">
              {features.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section doom-screens">
          <div className="container">
            <h2 className="section-heading">A look inside</h2>
            <p className="section-sub">The people and messages in these screens are made up.</p>
            <div className="doom-gallery">
              {screens.map(([name, alt, caption]) => (
                <figure key={name}>
                  <Phone name={name} alt={alt} loading="lazy" />
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container doom-case">
            <div>
              <h2 className="section-heading">Teaching it to hear a Tamil accent</h2>
              <p>
                On my phone, “Hey Doom” often worked only on the fifth try, although the microphone
                was fine. The wake word model was trained on English speech, and with a Tamil accent
                it kept missing the last “m”: it heard “hey do”.
              </p>
              <p>
                To measure it, 90 samples were made with computer-generated Tamil voices and played
                to the model in three situations. Adding the spellings it really hears, and tuning
                how strictly it matches, changed the result.
              </p>
              <p>
                In 12 minutes of ordinary Tamil and English speech it never woke by mistake. Phrases
                that sound close, such as “Hey Tom”, can still wake it.
              </p>
            </div>
            <table className="doom-results">
              <caption>“Hey Doom” heard, out of 90 samples</caption>
              <thead>
                <tr><th scope="col">Situation</th><th scope="col">Before</th><th scope="col">After</th></tr>
              </thead>
              <tbody>
                {results.map(([situation, before, after]) => (
                  <tr key={situation}>
                    <th scope="row">{situation}</th>
                    <td>{before}</td>
                    <td style={{ '--part': `${(after / 90) * 100}%` }}>{after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="section doom-about">
          <div className="container">
            <div>
              <h2>How it was built</h2>
              <p>
                The idea, the design choices and the testing on a real phone are mine. The code was
                written with an AI coding assistant, one version at a time, and is checked by more
                than 200 automated tests.
              </p>
            </div>
            <div>
              <h2>What leaves the phone</h2>
              <p>
                Speech is turned into text by Android’s speech service. General questions go to
                Google Gemini only when the AI option is on. Contacts and received messages are not
                sent to Gemini.
              </p>
            </div>
          </div>
        </section>

        <section className="section doom-end">
          <div className="container">
            <h2 className="section-heading">Have an idea like this?</h2>
            <a className="btn btn-primary" href="/#contact">Let’s talk</a>
          </div>
        </section>
      </main>

      <footer className="doom-foot">
        <div className="container">© 2026 Aravinth S.</div>
      </footer>
    </>
  );
}
