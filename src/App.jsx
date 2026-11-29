import React, { useEffect, useRef, useState } from 'react';

const deckUrl = '/assets/ROOSTER_Pitch_Deck.pdf';
const apkUrl = '/apk/rooster-release.apk';

const features = [
  {
    number: '01 / TALK',
    icon: '↗',
    title: 'Say what you need',
    description: 'Call a family member, set a medicine reminder, read a message, or turn on the torch with your voice.',
    tone: 'feature-blue',
    detail: <div className="voice-chip"><span>◖</span> “Call Ravi”</div>,
  },
  {
    number: '02 / UNDERSTAND',
    icon: '文',
    title: 'Speak your language',
    description: 'Use English, Hindi, or Kannada to talk, listen, and understand messages.',
    tone: 'feature-yellow',
    detail: <div className="language-pills"><span>EN</span><span>हि</span><span>ಕ</span></div>,
  },
  {
    number: '03 / STAY SAFE',
    icon: '✓',
    title: 'Stay in control',
    description: 'ROOSTER reads important actions back to you and waits for your confirmation before it acts.',
    tone: 'feature-green',
    detail: <div className="confirm-chip"><span>Call Ravi?</span><b>YES</b><b>NO</b></div>,
  },
  {
    number: '04 / KEEP GOING',
    icon: '◌',
    title: 'Useful, even offline',
    description: 'Everyday commands like calls, reminders, notes, and phone controls can work without internet.',
    tone: 'feature-lavender',
    detail: <div className="offline-chip"><span /> CORE FEATURES AVAILABLE OFFLINE</div>,
  },
];

const screens = [
  {
    image: 'slide-07-02.jpg',
    alt: 'Conversation screen with large quick action buttons',
    title: 'Quick actions',
    caption: 'Useful at a glance',
    tall: true,
  },
  {
    image: 'slide-06-01.jpg',
    alt: 'Language choices for English, Hindi, and Kannada',
    title: 'Your language',
    caption: 'English · Hindi · Kannada',
  },
  {
    image: 'slide-11-01.jpg',
    alt: 'Medicine and appointment reminders with a large mark-done button',
    title: 'Gentle reminders',
    caption: 'Medicine and more',
  },
  {
    image: 'slide-13-01.jpg',
    alt: 'Read text feature for printed text and phone screens',
    title: 'Read for me',
    caption: 'Text, messages, and more',
  },
  {
    image: 'slide-18-01.jpg',
    alt: 'Emergency screen with a large SOS button and trusted contacts',
    title: 'Help close by',
    caption: 'Trusted contacts, one step away',
    tall: true,
  },
];

const installSteps = [
  {
    title: 'Download the APK',
    description: <>Use the <a href={apkUrl} download="rooster-release.apk">Download Android APK</a> button and open the file from your Downloads folder.</>,
  },
  {
    title: 'Allow this source',
    description: <>If Android asks, allow your browser or file manager to install apps from this source. This permission is specific to that app; switch it off again after installing.</>,
  },
  {
    title: 'Play Protect, if needed',
    description: <>Keep scanning on when possible. Only if you trust this APK and Play Protect blocks installation, go to Play Store → profile → Play Protect → Settings and temporarily switch off “Scan apps with Play Protect.” Turn it back on immediately after installation.</>,
  },
];

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? ' footer-brand' : ''}`} href="#top" aria-label="ROOSTER home">
      <img src="/assets/rooster-mark.svg" width={footer ? 36 : 42} height={footer ? 36 : 42} alt="" />
      <span>ROOSTER</span>
    </a>
  );
}

function SectionKicker({ number, children }) {
  return <div className="section-kicker"><span>{number}</span>{children}</div>;
}

function App() {
  const dialogRef = useRef(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (preview && !dialog.open) dialog.showModal();
    if (!preview && dialog.open) dialog.close();
  }, [preview]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <Brand />
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#why">Why ROOSTER</a>
          <a href="#demo">Watch demo</a>
          <a href="#screens">Screenshots</a>
          <a href="#install">Install APK</a>
        </nav>
        <a className="nav-cta" href={deckUrl} target="_blank" rel="noreferrer">Read the pitch <span aria-hidden="true">↗</span></a>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" />A voice-first Android assistant</p>
            <h1 id="hero-title">Your phone,<br />on <span className="marker">your terms.</span></h1>
            <p className="hero-lede">ROOSTER helps older adults and people with disabilities use the phone they already have. Just speak, in the language that feels like home.</p>
            <div className="hero-actions">
              <a className="button button-dark" href={apkUrl} download="rooster-release.apk">Download Android app <span aria-hidden="true">↓</span></a>
              <a className="text-link" href="#demo">Watch the demo <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-facts" aria-label="ROOSTER highlights">
              <span><b>3</b> languages</span><i /><span>Offline-ready</span><i /><span>Android</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="hero-note note-top"><span className="note-icon">●</span>Made to feel easy</div>
            <div className="phone-frame"><img src="/assets/screenshots/slide-01-01.jpg" alt="ROOSTER home screen with a large tap-to-speak button and quick actions" fetchPriority="high" /></div>
            <div className="hero-note note-bottom"><span className="sound-wave" aria-hidden="true"><i /><i /><i /><i /><i /></span>“Hey ROOSTER”</div>
            <span className="hero-spark spark-one" aria-hidden="true">✳</span>
            <span className="hero-spark spark-two" aria-hidden="true">✦</span>
          </div>
          <div className="hero-bottomline"><span>Technology that gives independence a voice.</span><a href="#why" aria-label="Scroll to learn about ROOSTER">↓</a></div>
        </section>

        <section className="intro section-pad" id="why">
          <SectionKicker number="01">THE IDEA</SectionKicker>
          <div className="intro-grid">
            <h2>Smartphones are powerful.<br /><em>Using them shouldn’t be hard.</em></h2>
            <div className="intro-body">
              <p>Small buttons, unfamiliar gestures, and English-only menus can turn a simple call or reminder into a task that needs help. ROOSTER makes everyday phone actions easier through natural conversation.</p>
              <a className="text-link" href={deckUrl} target="_blank" rel="noreferrer">See the problem and our approach <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="audience-strip">
            {['Older adults', 'People with low vision', 'People with limited mobility', 'Hindi & Kannada speakers'].map((label, index) => (
              <div key={label}><span className="audience-symbol">0{index + 1}</span><span>{label}</span></div>
            ))}
          </div>
        </section>

        <section className="features section-pad" aria-labelledby="features-title">
          <SectionKicker number="02">SPEAK. CONFIRM. DONE.</SectionKicker>
          <div className="features-heading">
            <h2 id="features-title">A little help with<br /><em>the everyday.</em></h2>
            <p>ROOSTER works with the apps people already use, so there is less to learn and more that feels familiar.</p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className={`feature-card ${feature.tone}`} key={feature.number}>
                <div className="feature-top"><span>{feature.number}</span><span className="feature-icon" aria-hidden="true">{feature.icon}</span></div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                {feature.detail}
              </article>
            ))}
          </div>
        </section>

        <section className="demo-section section-pad" id="demo" aria-labelledby="demo-title">
          <SectionKicker number="03">SEE IT IN ACTION</SectionKicker>
          <div className="demo-heading">
            <h2 id="demo-title">A more human way<br />to use a phone.</h2>
            <p>Take a look at ROOSTER in action.</p>
          </div>
          <div className="video-shell">
            <iframe src="https://www.youtube-nocookie.com/embed/WtV9a1gaW9c?rel=0" title="ROOSTER app demo video" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          </div>
          <p className="video-fallback">Video not loading? <a href="https://www.youtube.com/watch?v=WtV9a1gaW9c" target="_blank" rel="noreferrer">Open it on YouTube ↗</a></p>
        </section>

        <section className="screens-section section-pad" id="screens" aria-labelledby="screens-title">
          <div className="screens-heading">
            <div><SectionKicker number="04">A LOOK INSIDE</SectionKicker><h2 id="screens-title">Simple by design.</h2></div>
            <p>Large, clear controls for the things people do every day.</p>
          </div>
          <div className="screens-grid">
            {screens.map((screen) => {
              const imagePath = `/assets/screenshots/${screen.image}`;
              return (
                <button className={`screen-card${screen.tall ? ' screen-tall' : ''}`} type="button" key={screen.image} onClick={() => setPreview({ ...screen, imagePath })} aria-label={`View ${screen.title.toLowerCase()} screenshot`}>
                  <span className="screen-image"><img src={imagePath} alt={screen.alt} loading="lazy" /></span>
                  <span className="screen-caption"><b>{screen.title}</b><span>{screen.caption} ↗</span></span>
                </button>
              );
            })}
          </div>
          <dialog className="image-dialog" ref={dialogRef} aria-label="Screenshot preview" onClick={(event) => { if (event.target === dialogRef.current) setPreview(null); }} onClose={() => setPreview(null)}>
            <button className="dialog-close" type="button" aria-label="Close screenshot" onClick={() => setPreview(null)}>×</button>
            {preview && <img src={preview.imagePath} alt={preview.alt} />}
            <p className="dialog-hint">Press Escape or click outside to close</p>
          </dialog>
        </section>

        <section className="install-section section-pad" id="install" aria-labelledby="install-title">
          <SectionKicker number="05">INSTALL THE ANDROID DEMO</SectionKicker>
          <div className="install-heading">
            <h2 id="install-title">A few steps to<br /><em>get started.</em></h2>
            <p>ROOSTER is shared as an APK for this demo. Android may ask you to approve installing an app from your browser or file manager.</p>
          </div>
          <ol className="install-steps">
            {installSteps.map((step, index) => (
              <li key={step.title}>
                <span className="install-number">0{index + 1}</span>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
              </li>
            ))}
          </ol>
          <p className="play-protect-note">Play Protect helps detect harmful apps, and Google recommends leaving app scanning on. Disable it only as a last resort for this trusted demo APK, then re-enable it after installation. <a href="https://support.google.com/googleplay/answer/2812853?hl=en" target="_blank" rel="noreferrer">Google Play Protect help ↗</a></p>
          <div className="install-screens" aria-label="Play Protect setup screenshots">
            <figure><img src="/assets/install/google-play-menu.jpg" alt="Google Play menu showing the Play Protect entry" loading="lazy" /><figcaption><b>Open Play Protect</b><span>Google Play Store → profile</span></figcaption></figure>
            <figure><img src="/assets/install/play-protect-settings.png" alt="Play Protect settings with app scanning enabled" loading="lazy" /><figcaption><b>Open its settings</b><span>Switch scanning back on after install</span></figcaption></figure>
            <figure><img src="/assets/install/play-protect-recent-scan-blurred.png" alt="Play Protect scan page with the recently scanned app icons blurred" loading="lazy" /><figcaption><b>Keep app details private</b><span>Recently scanned apps are blurred</span></figcaption></figure>
          </div>
        </section>

        <section className="trust-section section-pad" aria-labelledby="trust-title">
          <div className="trust-mark" aria-hidden="true"><img src="/assets/rooster-mark.svg" alt="" /></div>
          <div className="trust-copy">
            <SectionKicker number="06">BUILT AROUND TRUST</SectionKicker>
            <h2 id="trust-title">Help should feel<br /><em>safe and yours.</em></h2>
            <p>ROOSTER asks before important actions and keeps the user in charge. Wake word listening runs on the phone, and the app never stores or fills passwords, OTPs, PINs, or bank details.</p>
            <a className="text-link" href={deckUrl} target="_blank" rel="noreferrer">More on safety and privacy <span aria-hidden="true">↗</span></a>
          </div>
          <div className="trust-list">
            <div><span>01</span><b>Confirm before acting</b><span>Calls, messages, and SOS wait for a yes.</span></div>
            <div><span>02</span><b>Keep voice private</b><span>Wake word detection happens on-device.</span></div>
            <div><span>03</span><b>Leave secrets out</b><span>No password or OTP storage or autofill.</span></div>
          </div>
        </section>

        <section className="access-section section-pad" aria-labelledby="access-title">
          <div className="access-card">
            <div className="access-copy">
              <SectionKicker number="07">THE PROJECT</SectionKicker>
              <h2 id="access-title">ROOSTER is ready<br />to meet the world.</h2>
              <p>Watch the demo, explore the screens, and get the full story in the pitch deck.</p>
              <div className="access-actions">
                <a className="button button-light" href={apkUrl} download="rooster-release.apk">Download Android APK <span aria-hidden="true">↓</span></a>
                <a className="button button-outline" href="#demo">Watch the demo <span aria-hidden="true">↓</span></a>
              </div>
              <div className="prototype-note"><span className="prototype-dot" />Android APK · 97 MB · Install on Android</div>
              <a className="access-deck-link" href={deckUrl} target="_blank" rel="noreferrer">Download the pitch deck ↗</a>
            </div>
            <div className="access-art" aria-hidden="true">
              <div className="access-ring" /><img src="/assets/screenshots/slide-01-01.jpg" alt="" loading="lazy" /><span className="access-spark">✳</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <Brand footer />
        <p>Just speak. In your own language.</p>
        <div className="footer-links">
          <a href={apkUrl} download="rooster-release.apk">Download APK ↓</a>
          <a href="https://www.youtube.com/watch?v=WtV9a1gaW9c" target="_blank" rel="noreferrer">YouTube ↗</a>
          <a href={deckUrl} target="_blank" rel="noreferrer">Pitch deck ↗</a>
        </div>
        <span className="copyright">© 2026 ROOSTER</span>
      </footer>
    </>
  );
}

export default App;
