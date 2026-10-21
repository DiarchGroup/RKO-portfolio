import type { CSSProperties } from "react";
import Image from "next/image";
import Motion from "./motion";
import Navigation from "./navigation";
import { darkStore, exports, goStats, investorCase, organic, profile, projection, projects, revenueStreams, roadmap, stats, verticals } from "../lib/content";

const delay = (i: number) => ({ "--i": i }) as CSSProperties;
const peak = projection[projection.length - 1][1];

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org", "@type": "Person", name: profile.name,
    jobTitle: "Founder and Chairman",
    worksFor: { "@type": "Organization", name: "Diarch Group", url: profile.website },
    homeLocation: { "@type": "Place", name: profile.location },
    sameAs: [profile.website, profile.linkedin],
  };

  return <>
    <Motion />
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="progress" aria-hidden="true" />
    <Navigation />

    <main id="main-content">
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-grid wrap">
          <div className="hero-name">
            <p className="label">Founder &amp; Chairman · Diarch Group</p>
            <h1 id="hero-title">
              <span className="line"><span>Ranjan</span></span>
              <span className="line"><span>Kumarr</span></span>
              <span className="line"><span className="gold">Ojha</span></span>
            </h1>
          </div>
          <figure className="arch hero-arch">
            <div className="arch-img"><Image src="/images/rko-portrait.jpg" alt="Portrait of Ranjan Kumarr Ojha" fill priority sizes="(max-width: 900px) 80vw, 30vw" /></div>
          </figure>
          <div className="hero-side">
            <p className="hero-tag">{profile.tagline.map(line => <span key={line}>{line}</span>)}</p>
            <p className="hero-text">An entrepreneur bringing real estate, commerce, technology and media together through Diarch Group, from Patna, Bihar.</p>
            <a className="link" href="#about">Read the founder&apos;s letter <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="hero-foot wrap"><span>Patna, Bihar, India</span><span className="scroll-cue" aria-hidden="true" /><span>Company profile 2026</span></div>
      </section>

      <div className="marquee" aria-hidden="true"><div>
        {[0, 1].map(copy => <p key={copy}>{verticals.map(v => <span key={v.name}>{v.name}<i className="arch-glyph" /></span>)}</p>)}
      </div></div>

      <section className="stats wrap" aria-label="Diarch Group in numbers">
        {stats.map((stat, i) => <div className="stat reveal" style={delay(i)} key={stat.label}>
          <strong data-count={stat.count} data-prefix={stat.prefix} data-suffix={stat.suffix}>{stat.prefix}{stat.count}{stat.suffix}</strong>
          <span>{stat.label}</span>
        </div>)}
      </section>

      <div className="group-signature wrap">
        <Image src="/images/brands/group-white.webp" alt="Diarch Group" width={100} height={74} />
        <p>Rooted in Bihar.<br /><span>Building across sectors.</span></p>
        <a className="link" href="/showcase">Explore the visual story <span aria-hidden="true">↗</span></a>
      </div>

      <section className="about wrap block" id="about" aria-labelledby="about-title">
        <figure className="arch about-arch seated-portrait reveal">
          <div className="arch-img"><Image src="/images/rko-seated.webp" alt="Ranjan Kumarr Ojha at his desk" fill sizes="(max-width: 900px) 80vw, 34vw" /></div>
          <figcaption>Ranjan Kumarr Ojha<span>Founder &amp; Chairman</span></figcaption>
        </figure>
        <div className="about-copy">
          <p className="label reveal">The founder&apos;s letter</p>
          <h2 id="about-title" className="reveal">A vision rooted in purpose, <em>growing towards the world.</em></h2>
          <div className="letter reveal">
            <p>Having built a strong foundation in real estate, I have always believed that true success lies not in one achievement, but in the ability to create lasting value across communities.</p>
            <p>India&apos;s soil is among the most generous on earth. Yet for decades its finest ingredients, hand-harvested turmeric, heritage aromatic rice and prized makhana, have reached global markets without the quality standards, traceability or presentation they deserve. Diarch Organic was founded to change that narrative.</p>
            <p>A business which does not empower the people around it is an incomplete business. Every unit of growth within the Diarch Group is designed to translate into an opportunity for someone whose life we can positively touch.</p>
          </div>
          <div className="creed">
            <div className="reveal"><h3>Mission</h3><p>Build transparent, tech-driven businesses that create value for customers and communities.</p></div>
            <div className="reveal" style={delay(1)}><h3>Vision</h3><p>Be India&apos;s leading diversified group, known for integrity, innovation and the power to transform lives by 2035.</p></div>
          </div>
        </div>
      </section>

      <section className="verticals wrap block" id="verticals" aria-labelledby="verticals-title">
        <div className="heading">
          <p className="label reveal">Business verticals</p>
          <h2 id="verticals-title" className="reveal">One group. <em>Many engines.</em></h2>
          <p className="sub reveal">From real estate to quick commerce, each Diarch business is built to feed the next.</p>
        </div>
        <ul className="vertical-list">
          {verticals.map((v, i) => {
            const body = <>
              <div className="vertical-identity">
                <span className="brand-tile"><Image src={`/images/brands/${v.logo}.webp`} alt="" width={120} height={72} /></span>
                <h3>{v.name}</h3>
              </div>
              <p>{v.line}</p>
              <div className="brands">{v.brands?.map(brand => <span key={brand}>{brand}</span>)}</div>
              {v.href && <span className="arrow" aria-hidden="true">↗</span>}
            </>;
            return <li className="reveal" style={delay(i % 3)} key={v.name}>
              {v.href ? <a className="vertical" href={v.href} target={v.href.startsWith("#") ? undefined : "_blank"} rel={v.href.startsWith("#") ? undefined : "noreferrer"}>{body}</a> : <div className="vertical">{body}</div>}
            </li>;
          })}
        </ul>
        <div className="ecosystem-brands" aria-label="Brands across the Diarch ecosystem">
          {[
            { name: "Griha Bandhu", logo: "griha-bandhu", line: "House construction", href: "https://grihabandhu.com/" },
            { name: "DiarchGo", logo: "diarchgo", line: "Quick commerce", href: "https://www.diarchgo.com/" },
            { name: "Diarch Organic", logo: "organic", line: "Premium FMCG", href: "https://www.diarchorganic.com/" },
            { name: "KANSAARA", logo: "kansaara", line: "Royal kitchenware", href: "https://www.kansaara.com/" },
          ].map(brand => <figure key={brand.name}>
            <a href={brand.href} target="_blank" rel="noreferrer" aria-label={`Visit ${brand.name} website`}>
            <div><Image src={`/images/brands/${brand.logo}.webp`} alt={brand.name} width={200} height={84} /></div>
            <figcaption>{brand.line} <span aria-hidden="true">↗</span></figcaption>
            </a>
          </figure>)}
        </div>
      </section>

      <section className="pin" id="projects" aria-labelledby="projects-title">
        <div className="pin-stage">
          <Image className="pin-bg" src="/images/vaidic-village.jpg" alt="" fill sizes="100vw" />
          <div className="track">
            <div className="track-intro">
              <p className="label">Diarch Homes · 2016–2026</p>
              <h2 id="projects-title">Flagship <em>real estate</em> projects</h2>
              <p className="sub">Seven projects in ten years, from Naubatpur to Bihta.</p>
            </div>
            <ol>
              {projects.map(project => <li key={project.name}>
                <span className="year">{project.year}</span>
                <h3>{project.name}</h3>
                <p>{project.place}</p>
              </li>)}
            </ol>
          </div>
          <p className="pin-caption">Vaidic Village site, Patna</p>
        </div>
      </section>

      <section className="trade wrap block" id="trade" aria-labelledby="trade-title">
        <div className="heading">
          <p className="label reveal">Import-export &amp; organic FMCG</p>
          <h2 id="trade-title" className="reveal">Bihar&apos;s finest produce, <em>to the world.</em></h2>
        </div>
        <div className="trade-grid">
          <div className="panel reveal">
            <Image className="panel-logo" src="/images/brands/international.webp" alt="Diarch International" width={156} height={90} /><h3>Diarch International</h3><p className="panel-sub">Global trade division</p>
            <dl className="ledger">{exports.map(row => <div key={row.product}><dt>{row.product}</dt><dd>{row.markets}</dd></div>)}</dl>
          </div>
          <div className="panel reveal" style={delay(1)}>
            <Image className="panel-logo" src="/images/brands/organic.webp" alt="Diarch Organic" width={110} height={90} /><h3>Diarch Organic</h3><p className="panel-sub">Premium FMCG brand</p>
            <dl className="ledger stacked">{organic.map(row => <div key={row.title}><dt>{row.title}</dt><dd>{row.text}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <section className="go wrap block" id="quick-commerce" aria-labelledby="go-title">
        <div className="heading">
          <p className="label reveal">DiarchGo · Quick commerce</p>
          <h2 id="go-title" className="reveal">Groceries at the door <em>in ten minutes.</em></h2>
        </div>
        <div className="venture-showcase">
          <figure className="campaign-art reveal">
            <Image src="/images/diarchgo-campaign.webp" alt="DiarchGo campaign artwork featuring Ranjan Kumarr Ojha with a grocery bag" width={720} height={720} sizes="(max-width: 900px) 85vw, 42vw" />
            <figcaption>DiarchGo · Brand campaign</figcaption>
          </figure>
          <div className="venture-copy reveal">
            <span className="brand-tile go-logo"><Image src="/images/brands/diarchgo.webp" alt="DiarchGo" width={220} height={76} /></span>
            <h3>Everyday essentials.<br />A local ambition.</h3>
            <a className="link" href="https://www.diarchgo.com/" target="_blank" rel="noreferrer">Visit DiarchGo <span aria-hidden="true">↗</span></a>
            <p>The quick commerce business within Diarch International, connecting the group&apos;s retail vision with everyday neighbourhood needs.</p>
            <p className="planning-note">The figures below describe the business model and expansion targets in the 2026 company profile.</p>
          </div>
        </div>
        <div className="go-stats">
          {goStats.map((stat, i) => <div className="stat reveal" style={delay(i)} key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
        </div>
        <div className="go-grid">
          <div className="streams reveal">
            <h3>Revenue streams</h3>
            {revenueStreams.map((stream, i) => <div className="stream" style={delay(i)} key={stream.name}>
              <span>{stream.name}</span><b>{stream.share}%</b>
              <i style={{ "--w": stream.share / revenueStreams[0].share } as CSSProperties} />
            </div>)}
          </div>
          <div className="reveal" style={delay(1)}>
            <h3>The dark store model</h3>
            <ul className="ticks">{darkStore.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="mindset wrap block" id="mindset" aria-labelledby="mindset-title">
        <div className="mindset-brand reveal">
          <Image src="/images/brands/rko-mindset-reverse.webp" alt="RKO Mindset" width={320} height={240} />
          <p className="label">Sales training platform</p>
        </div>
        <div className="mindset-copy reveal">
          <p className="label">Beyond the business</p>
          <h2 id="mindset-title">The mindset <em>behind the work.</em></h2>
          <p>RKO Mindset brings sales training into the Diarch ecosystem. A space alongside the businesses for a conversation about learning, purpose and growth.</p>
          <a className="link" href={`mailto:${profile.email}?subject=RKO%20Mindset%20enquiry`}>Enquire about RKO Mindset <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="roadmap wrap block" id="roadmap" aria-labelledby="roadmap-title">
        <div className="heading">
          <p className="label reveal">Future roadmap · Targets for 2026–2035</p>
          <h2 id="roadmap-title" className="reveal">A decade of transformation, <em>from Bihar to the world.</em></h2>
        </div>
        <ol className="phases">
          {roadmap.map((phase, i) => <li className="reveal" style={delay(i)} key={phase.phase}>
            <p className="phase-years">{phase.years}</p>
            <h3>{phase.phase}</h3>
            <p className="phase-theme">{phase.theme}</p>
            <ul className="ticks">{phase.goals.map(goal => <li key={goal}>{goal}</li>)}</ul>
          </li>)}
        </ol>
      </section>

      <section className="investors wrap block" id="investors" aria-labelledby="investors-title">
        <div className="heading">
          <p className="label reveal">Group strategy &amp; projections</p>
          <h2 id="investors-title" className="reveal">Built to compound <em>across verticals.</em></h2>
        </div>
        <div className="investor-grid">
          <figure className="chart reveal">
            <figcaption>Group revenue targets, ₹ Cr · 2026 company profile</figcaption>
            <div className="bars">
              {projection.map(([year, value], i) => <div className="bar" style={{ "--h": value / peak, "--i": i } as CSSProperties} key={year}>
                <b>{value.toLocaleString("en-IN")}</b><i /><span>{year}</span>
              </div>)}
            </div>
          </figure>
          <div className="cases">
            {investorCase.map((item, i) => <div className="reveal" style={delay(i)} key={item.title}><h3>{item.title}</h3><p>{item.text}</p></div>)}
          </div>
        </div>
        <blockquote className="thesis reveal">
          <p className="label">Investment thesis</p>
          <p>Diversified structure provides downside protection. First-mover advantages in large markets provide upside potential, with proven execution by a founder with deep, authentic roots in the largest underdeveloped market in India.</p>
        </blockquote>
      </section>

      <section className="belief" aria-labelledby="belief-title">
        <Image src="/images/DSC03410.JPG.jpeg" alt="Ranjan Kumarr Ojha outdoors in Patna" fill sizes="100vw" />
        <blockquote className="wrap reveal">
          <p id="belief-title">Bihar is not just where we come from. Bihar is where India&apos;s next great economic story <em>will be written.</em></p>
          <footer>{profile.name}<span>Founder &amp; Chairman, Diarch Group</span></footer>
        </blockquote>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="contact-arch reveal">
          <Image className="contact-group-logo" src="/images/brands/group-black.webp" alt="Diarch Group" width={100} height={74} />
          <p className="label">Let&apos;s connect</p>
          <h2 id="contact-title">Let&apos;s build something great together.</h2>
          <a className="contact-mail" href={`mailto:${profile.email}`}>{profile.email} <span aria-hidden="true">↗</span></a>
          <dl>
            <div><dt>Phone</dt><dd><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></dd></div>
            <div><dt>Web</dt><dd><a href={profile.website} target="_blank" rel="noreferrer">www.diarchgroup.com</a></dd></div>
            <div><dt>Office</dt><dd>Diarch Group, {profile.address}</dd></div>
          </dl>
        </div>
      </section>
    </main>

    <footer className="footer wrap">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <ul>
        <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
        <li><a href={profile.website} target="_blank" rel="noreferrer">Diarch Group</a></li>
        <li><a href="/showcase">Showcase</a></li>
      </ul>
      <a href="#home">Back to top ↑</a>
    </footer>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
  </>;
}
