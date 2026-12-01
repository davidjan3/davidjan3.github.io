import { mkdirSync, writeFileSync } from 'node:fs';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const developer = 'David Jandrey';
const email = 'david.jandrey@gmail.com';

const games = [
  {
    path: '/driftr/',
    name: 'Driftr',
    summary: 'An arcade racer built around drifting.',
    description: 'Drift through changing tracks, dodge obstacles and pick up coins. Use power-ups to keep your run going, unlock new cars and chase a spot on the leaderboard.',
    Policy: DriftrPrivacy,
  },
  {
    path: '/mathathon/',
    name: 'Mathathon',
    summary: 'An arcade game for practising mental maths.',
    description: 'Solve falling equations to clear rows before the tiles reach the barrier. Choose your own operations and number ranges, or chase a high score across four difficulty levels.',
    Policy: MathathonPrivacy,
  },
];

function Page({ title, children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{`${title} · ${developer}`}</title>
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <header className="site-header">
          <a href="/">{developer}</a>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}

function RowLink({ href, label, detail }) {
  return (
    <a className="row-link" href={href}>
      <span>
        <strong>{label}</strong>
        {detail && <span className="row-detail">{detail}</span>}
      </span>
      <span aria-hidden="true">→</span>
    </a>
  );
}

function BackLink({ href, children }) {
  return <a className="back-link" href={href}><span aria-hidden="true">← </span>{children}</a>;
}

function Home() {
  return (
    <Page title="Games">
      <h1>Games</h1>
      <ul className="game-list">
        {games.map(({ path, name, summary }) => (
          <li key={path}><RowLink href={path} label={name} detail={summary} /></li>
        ))}
      </ul>
    </Page>
  );
}

function GamePage({ game }) {
  return (
    <Page title={game.name}>
      <BackLink href="/">All games</BackLink>
      <h1>{game.name}</h1>
      <p className="intro">{game.description}</p>
      <div className="game-actions">
        <RowLink href={`${game.path}privacy/`} label="Privacy Policy" />
      </div>
    </Page>
  );
}

function PrivacyPage({ game }) {
  return (
    <Page title={`${game.name} Privacy Policy`}>
      <BackLink href={game.path}>{game.name}</BackLink>
      <article className="policy">
        <h1>Privacy Policy</h1>
        <p className="updated">Updated <time dateTime="2026-12-01">1 December 2026</time></p>
        <game.Policy />
        <Contact />
      </article>
    </Page>
  );
}

function MathathonPrivacy() {
  return (
    <>
      <p>Mathathon is an offline game with no accounts, ads, analytics or tracking. The game keeps your scores, answers and settings on your device.</p>

      <h2>Saved data</h2>
      <p>Mathathon saves your best scores, selected difficulty and custom arithmetic settings so they are there next time you play. Individual answers are used only during play.</p>
      <p>To remove saved data from your device, delete the app. On iOS, offloading keeps the data. A device backup may retain a copy.</p>
    </>
  );
}

function DriftrPrivacy() {
  return (
    <>
      <p>This policy covers Driftr for Android. The game saves your scores, coins, boosts, and selected and unlocked cars on your device so you can keep your progress.</p>

      <h2>Google Play Games</h2>
      <p>Driftr tries to sign in through Google Play Games at startup. When connected, Driftr sends scores to Google for the leaderboard and may sync your saved progress to your Google account. Your scores and Play Games profile can be visible to other players depending on your settings.</p>

      <h2>Advertising</h2>
      <p>Driftr uses Google AdMob for rewarded and full-screen ads. The ads SDK may collect your IP address, approximate location derived from it, device and account identifiers (including advertising IDs), app and ad interactions, and diagnostics. Google encrypts this data in transit and uses it to deliver and measure ads, analyse performance and prevent fraud. Google may also personalise ads depending on your settings. See <a href="https://policies.google.com/technologies/partner-sites?hl=en">how Google uses data from partner apps</a>.</p>

      <h2>Retention and choices</h2>
      <p>Delete the app to remove local progress. Device backups may keep a copy. To manage sign-in and score visibility, use your <a href="https://support.google.com/googleplay/answer/3129346?hl=en">Play Games settings</a>. You can also <a href="https://support.google.com/googleplay/answer/9130646?hl=en">request deletion of your Play Games data</a>.</p>
      <p>Manage ad personalisation in <a href="https://support.google.com/My-Ad-Center-Help/answer/12155656?hl=en">Google’s ad settings</a> or your device settings. <a href="https://policies.google.com/privacy?hl=en">Google’s Privacy Policy</a> describes how Google secures and retains data and safeguards transfers to other countries.</p>
    </>
  );
}

function Contact() {
  return (
    <>
      <h2>Contact and privacy rights</h2>
      <p>{developer} is responsible for this app. For privacy questions or requests, email <a href={`mailto:${email}`}>{email}</a>. David uses your email address and the details you send to respond to your request, based on his legitimate interest in providing support. He keeps correspondence only as long as needed to handle the request or meet legal obligations.</p>
      <p>Where applicable, you can request access, correction, deletion, restriction or a copy of your personal data, object to its use, withdraw consent, or complain to your local data protection authority.</p>
    </>
  );
}

function writePage(path, page) {
  const directory = new URL(`..${path}`, import.meta.url);
  mkdirSync(directory, { recursive: true });
  writeFileSync(new URL('index.html', directory), `<!doctype html>\n${renderToStaticMarkup(page)}\n`);
}

writePage('/', <Home />);
for (const game of games) {
  writePage(game.path, <GamePage game={game} />);
  writePage(`${game.path}privacy/`, <PrivacyPage game={game} />);
}
