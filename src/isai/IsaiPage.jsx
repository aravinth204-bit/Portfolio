import ProjectPage, { Phone } from '../projects/ProjectPage';

const features = [
  ['Search made for Tamil songs', 'Suggestions while typing, and results without other languages, interviews or trailers.'],
  ['A queue that keeps the mood', 'Start with a kuthu, love or sad song and similar songs follow. No need to pick the next one.'],
  ['Lyrics in time with the song', 'The line being sung lights up, in Tamil script whenever it is available.'],
  ['Your own library', 'Favourites, playlists, history and top hits stay in your browser. No account needed.'],
  ['Feels like an app', 'Installs on the phone, works with headset and lock screen buttons, and has a sleep timer.'],
  ['Opens by voice', 'Doom, my voice assistant, can find a song and start it here.'],
];

const stack = ['React', 'Vite', 'Tailwind CSS', 'Vercel Functions', 'YouTube player', 'LRCLIB lyrics'];

const steps = [
  ['Only Tamil songs', 'Titles that name another language are dropped, and so are news and gossip channels.'],
  ['Each song once', 'Titles are cleaned and compared, so spelling variants count as the same song.'],
  ['The right lyrics or none', 'Title and length must match. Lines are timed only when the lengths differ by three seconds or less.'],
];

export default function IsaiPage() {
  return (
    <ProjectPage>
      <section className="case-hero case-isai">
        <div className="container">
          <div>
            <p className="section-tag">Web app · Music</p>
            <h1>Isai</h1>
            <p className="case-lead">
              A music web app for Tamil songs. Search a song, and it builds a queue in the same mood
              and shows the lyrics as they are sung.
            </p>
            <ul className="case-stack" aria-label="Built with">
              {stack.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <a className="btn btn-primary" href="https://play-infinity.vercel.app/" target="_blank" rel="noopener noreferrer">
              Open Isai
            </a>
            <p className="case-note">A personal project. Songs play through YouTube’s player; Isai stores no music.</p>
          </div>
          <Phone
            src="/isai/player.webp"
            alt="Isai player on a phone: cover with sound bars, progress, play controls, sleep timer, lyrics and queue"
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
          <h2 className="section-heading">One app, every screen</h2>
          <p className="section-sub">Song names, covers and lyrics in these screens are placeholders.</p>
          <img
            className="case-wide"
            src="/isai/desktop.webp"
            alt="Isai on a computer: the playing song with its controls, music directors and the songs up next"
            width="1440"
            height="900"
            loading="lazy"
          />
          <div className="case-gallery case-pair">
            <figure>
              <Phone src="/isai/home.webp" alt="Isai home on a phone with liked songs, history, playlists and music directors" loading="lazy" />
              <figcaption>Home, with a mini player</figcaption>
            </figure>
            <figure>
              <Phone src="/isai/lyrics.webp" alt="Tamil lyrics with the current line highlighted" loading="lazy" />
              <figcaption>Lyrics that follow the song</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container case-study">
          <div>
            <h2 className="section-heading">Finding the song, not just a video</h2>
            <p>
              A video search for a Tamil song also brings the Hindi version, the trailer, an interview
              and the same song uploaded five times. A music app needs the song itself, once.
            </p>
            <p>
              So Isai checks titles, channels and lengths before it shows anything. The checks are
              small functions with their own automated tests.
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
