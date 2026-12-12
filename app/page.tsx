const interests = [
  'Geotechnical Engineering',
  'Pile Foundations and Ground Improvement',
  'X-Section Cast-in-Place Concrete (XCC) Piles',
  'Soil–Structure Interaction',
  'Numerical Modelling and Finite Element Analysis',
];

const focusAreas = [
  { number: '01', title: 'Research', text: 'Explore current research themes, ongoing investigations, and areas of academic interest.' },
  { number: '02', title: 'Publications', text: 'A curated record of journal papers, conference publications, and scholarly contributions.' },
  { number: '03', title: 'Academic Work', text: 'Teaching, mentoring, academic activities, and collaboration.' },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Bhavana Kalbande home">BK<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a><a href="#research">Research</a><a href="#publications">Publications</a><a href="#contact">Contact</a>
        </nav>
        <a className="header-link" href="#contact">Get in touch <span>↗</span></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> ACADEMIC &amp; RESEARCH PORTFOLIO</p>
          <h1>Bhavana<br /><em>Kalbande.</em></h1>
          <p className="role">Assistant Professor</p>
          <p className="intro">Exploring ideas, advancing knowledge, and contributing to research in civil and geotechnical engineering.</p>
          <div className="hero-actions"><a className="button button-dark" href="#research">Explore my research <span>↘</span></a><a className="text-link" href="#about">More about me <span>→</span></a></div>
        </div>
        <div className="hero-art" aria-label="Abstract architectural line illustration">
          <div className="art-circle circle-one" /><div className="art-circle circle-two" />
          <div className="art-grid" />
          <div className="art-arch"><div className="arch-inner" /></div>
          <div className="art-caption"><span>01 / 04</span><span>RESEARCH • KNOWLEDGE • IMPACT</span></div>
          <div className="vertical-label">CIVIL ENGINEERING</div>
        </div>
      </section>

      <div className="ticker"><span>RESEARCH</span><b>✳</b><span>INNOVATION</span><b>✳</b><span>ENGINEERING</span><b>✳</b><span>ACADEMIA</span></div>

      <section className="section about-section" id="about">
        <div className="section-kicker">01 — ABOUT</div>
        <div className="section-main">
          <h2>Curiosity drives<br />meaningful <em>research.</em></h2>
          <div className="about-columns"><p className="lead">I am Bhavana Kalbande, an Assistant Professor with an interest in academic research and engineering innovation.</p><p className="body-copy">This portfolio brings together my research interests, scholarly publications, academic activities, and opportunities for collaboration. I believe in connecting engineering fundamentals with practical challenges through thoughtful investigation.</p></div>
        </div>
      </section>

      <section className="research-section" id="research">
        <div className="section research-inner">
          <div className="section-kicker light">02 — RESEARCH</div>
          <div className="research-content"><h2>Questions worth<br />investigating.</h2><p className="research-intro">My research interests centre on civil and geotechnical engineering, with a particular focus on foundation systems and their behaviour.</p>
            <div className="interest-list">{interests.map((item, i) => <div className="interest-row" key={item}><span>0{i + 1}</span><strong>{item}</strong><span className="row-arrow">↗</span></div>)}</div>
            <article className="featured-study">
              <p className="study-label">FEATURED RESEARCH FOCUS</p>
              <h3>Vertical response of an XCC pile group in sand</h3>
              <p>A numerical study framework examining vertical settlement, load transfer, and soil–pile interaction for a group of three X-section cast-in-place concrete piles.</p>
              <div className="study-specs"><div><span>SOIL</span><strong>Medium-dense sand</strong></div><div><span>PILE LENGTH</span><strong>15 m</strong></div><div><span>PILE SPACING</span><strong>3D (3.0 m)</strong></div><div><span>LOAD</span><strong>100 kN per pile</strong></div><div><span>MODEL TOOL</span><strong>MIDAS GTS NX</strong></div></div>
              <p className="study-footnote">Model configuration from the preliminary study; add verified analysis results when available.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section work-section" id="publications">
        <div className="section-kicker">03 — ACADEMIC PROFILE</div>
        <div className="section-main"><h2>Research with<br /><em>purpose.</em></h2>
          <div className="focus-grid">{focusAreas.map((area) => <article className="focus-card" key={area.number}><span className="card-number">{area.number}</span><h3>{area.title}</h3><p>{area.text}</p><span className="card-plus">↗</span></article>)}</div>
          <p className="edit-note">Publication list and project details can be added here as your academic profile grows.</p>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section contact-inner"><div className="section-kicker light">04 — CONTACT</div><div><p className="eyebrow light-eyebrow">LET’S CONNECT</p><h2>Good research<br />starts with a <em>conversation.</em></h2><a className="email-link" href="mailto:bhavana.kalbande@gmai.com">bhavana.kalbande@gmai.com <span>↗</span></a><p className="contact-note">For research discussions, academic collaboration, and professional enquiries.</p></div></div>
      </section>

      <footer><a className="brand footer-brand" href="#home">BK<span>.</span></a><span>© {new Date().getFullYear()} Bhavana Kalbande</span><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}
