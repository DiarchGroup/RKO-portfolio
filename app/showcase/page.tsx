"use client";

import { useState } from "react";
import Link from "next/link";
import "./showcase.css";

const slides = [
  {
    eyebrow: "01 / Diarch Homes",
    title: "Room to grow.",
    description: "Thoughtful places for the next chapter of Bihar’s cities.",
    location: "Patna · Bihar",
    year: "2026",
    image:
      "/images/vaidic-village.jpg",
    imagePosition: "center 48%",
    source: "/#projects",
  },
  {
    eyebrow: "02 / DiarchGo",
    title: "Closer to everyday.",
    description: "The group’s quick commerce vision, brought to life through its own brand campaign.",
    location: "Brand campaign",
    year: "2026",
    image:
      "/images/diarchgo-campaign.webp",
    imagePosition: "center 44%",
    source: "/#quick-commerce",
  },
  {
    eyebrow: "03 / Diarch Group",
    title: "Keep moving forward.",
    description: "A diversified group connecting local conviction with wider horizons.",
    location: "Bihar · India",
    year: "Always in progress",
    image:
      "/images/rko-portrait.jpg",
    imagePosition: "center 50%",
    source: "/#about",
  },
] as const;

export default function ShowcasePage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex];

  const move = (direction: -1 | 1) => {
    setActiveIndex((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <main className="showcase-page">
      <a className="skip-link" href="#showcase-intro-title">Skip to content</a>
      <section className="showcase-hero" aria-label="Featured Diarch projects">
        <div className="showcase-slides" aria-hidden="true">
          {slides.map((slide, index) => (
            <article
              className={`showcase-slide ${index === 1 ? "is-campaign" : ""} ${index === 2 ? "is-portrait" : ""} ${index === activeIndex ? "is-active" : ""}`}
              key={slide.eyebrow}
              aria-hidden={index !== activeIndex}
              style={{ backgroundImage: `url(${slide.image})`, backgroundPosition: slide.imagePosition }}
            >
              <div className="showcase-slide-shade" />
            </article>
          ))}
        </div>

        <div className="showcase-grain" aria-hidden="true" />
        <span className="showcase-frame showcase-frame-top" aria-hidden="true" />
        <span className="showcase-frame showcase-frame-bottom" aria-hidden="true" />

        <header className="showcase-header">
          <Link className="showcase-mark" href="/" aria-label="Back to Ranjan Kumarr Ojha home">
            rko<span>.</span>
          </Link>
          <p>Selected work / 2026</p>
          <Link className="showcase-header-link" href="/">
            Back to portfolio <span aria-hidden="true">↗</span>
          </Link>
        </header>

        <div className="showcase-center-label" aria-hidden="true">
          <span>Featured project</span>
          <span>RKO / 00{activeIndex + 1}</span>
        </div>

        <div className="showcase-copy" aria-live="polite" aria-atomic="true">
          <p className="showcase-eyebrow">{activeSlide.eyebrow}</p>
          <h1 key={activeSlide.title}>{activeSlide.title}</h1>
          <p className="showcase-description">{activeSlide.description}</p>
        </div>

        <div className="showcase-project-meta">
          <span>{activeSlide.location}</span>
          <span>{activeSlide.year}</span>
        </div>

        <div className="showcase-footer">
          <a className="showcase-project-link" href="https://www.diarchgroup.com/" target="_blank" rel="noreferrer">
            Explore the group <span aria-hidden="true">↗</span>
          </a>
          <div className="showcase-controls" aria-label="Slideshow controls">
            <button type="button" onClick={() => move(-1)} aria-label="Previous project">←</button>
            <div className="showcase-progress" role="group" aria-label="Choose story">
              {slides.map((slide, index) => (
                <button
                  className={index === activeIndex ? "is-active" : ""}
                  type="button"
                  aria-pressed={index === activeIndex}
                  aria-label={`Show ${slide.eyebrow}`}
                  key={slide.eyebrow}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
            <button type="button" onClick={() => move(1)} aria-label="Next project">→</button>
          </div>
          <a className="showcase-credit" href={activeSlide.source} target="_blank" rel="noreferrer">
            View this story <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="showcase-intro" aria-labelledby="showcase-intro-title">
        <div className="showcase-section-label">
          <span>01 / The bigger picture</span>
          <span>Rooted in Bihar · Open to the world</span>
        </div>
        <div className="showcase-intro-grid">
          <p className="showcase-intro-kicker">A portfolio with a point of view</p>
          <div>
            <h2 id="showcase-intro-title">Build what makes<br /><em>the next day better.</em></h2>
            <p className="showcase-intro-copy">From homes and infrastructure to commerce and media, Diarch Group brings different businesses together around one simple idea: create useful, lasting value from Bihar outward.</p>
            <a className="showcase-dark-link" href="https://www.diarchgroup.com/" target="_blank" rel="noreferrer">Discover Diarch Group <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className="showcase-pillars" aria-labelledby="showcase-pillars-title">
        <div className="showcase-section-label">
          <span id="showcase-pillars-title">02 / How we build</span>
          <span>Three ways of working</span>
        </div>
        <div className="showcase-pillar-grid">
          <article className="showcase-pillar">
            <span>01</span>
            <h2>Start close to home.</h2>
            <p>Local knowledge turns ambition into decisions that feel grounded, useful, and built to endure.</p>
          </article>
          <article className="showcase-pillar">
            <span>02</span>
            <h2>Think across sectors.</h2>
            <p>Different businesses create stronger possibilities when they share energy, insight, and momentum.</p>
          </article>
          <article className="showcase-pillar">
            <span>03</span>
            <h2>Keep the horizon wide.</h2>
            <p>The work begins in Bihar, but the ambition is connected to India and the world beyond it.</p>
          </article>
        </div>
      </section>

      <section className="showcase-quote" aria-labelledby="showcase-quote-title">
        <div className="showcase-section-label">
          <span>03 / A guiding belief</span>
          <span>Long-term thinking</span>
        </div>
        <div className="showcase-quote-grid">
          <p className="showcase-quote-mark" aria-hidden="true">↗</p>
          <div>
            <h2 id="showcase-quote-title">Bihar is not a starting point.<br /><em>It is a launchpad.</em></h2>
            <p className="showcase-quote-credit">A portfolio perspective · Diarch Group</p>
          </div>
        </div>
      </section>

      <footer className="showcase-end">
        <div>
          <p className="showcase-intro-kicker">Start a conversation</p>
          <h2>There is more to<br /><em>build together.</em></h2>
        </div>
        <a className="showcase-end-link" href="mailto:info@diarchgroup.com">info@diarchgroup.com <span aria-hidden="true">↗</span></a>
      </footer>
    </main>
  );
}
