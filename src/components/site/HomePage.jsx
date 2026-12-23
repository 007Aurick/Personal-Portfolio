import React, { useEffect, useState } from 'react';
import SiteLayout from './SiteLayout';
import {
  SITE_ABOUT,
  SITE_EMAIL,
  SITE_SOCIAL,
  SITE_WORK,
} from '../../data/siteContent';
import './HomePage.css';

const CALLOUT = "that's me lol";

const TURN_MS = 3500;

// Clockwise order on the wheel. It starts on the first one.
const PHOTOS = [
  {
    src: '/hero.jpg',
    alt: 'Aurick Anwar at Hack the North',
    place: 'Hack the North',
    position: '100% 50%',
    callout: true,
  },
  {
    src: '/SF.jpg',
    alt: 'Aurick Anwar at the Golden Gate Bridge',
    place: 'San Francisco, California',
    position: 'center 60%',
  },
  {
    src: '/calhacks.jpg',
    alt: 'Aurick Anwar and teammates at CalHacks',
    place: 'CalHacks',
    position: '91% 50%',
  },
  {
    src: '/photos/winter-break.jpg',
    alt: 'Aurick Anwar and friends on a winter night',
    place: 'Winter Break',
    position: '27% 50%',
  },
  {
    src: '/photos/year-2.jpg',
    alt: 'Aurick Anwar and a friend on a campus lawn',
    place: 'Year 2',
    position: '14% 50%',
  },
  {
    src: '/photos/hometown.jpg',
    alt: 'Aurick Anwar and friends under galaxy lights',
    place: 'Hometown squad',
    position: '39% 50%',
  },
  {
    src: '/photos/punta-cana.jpg',
    alt: 'A palm-lined path at night in Punta Cana',
    place: 'Punta Cana, DR',
    position: '50% 54%',
  },
  {
    src: '/photos/day1s.jpg',
    alt: 'Aurick Anwar and friends on a street at night',
    place: 'Day 1s',
    position: '28% 50%',
  },
  {
    src: '/photos/graduated.jpg',
    alt: 'Aurick Anwar and friends in graduation gowns',
    place: 'Graduated high school!',
    position: '50% 40%',
  },
];

// Signed steps from the top of the wheel: -1 is the left card, 1 the right.
function wheelSlot(index, active) {
  const half = Math.floor(PHOTOS.length / 2);
  return ((index - active + half + PHOTOS.length) % PHOTOS.length) - half;
}

function PhotoWheel() {
  // An object, so clicking the centre photo still restarts its turn.
  const [turn, setTurn] = useState({ index: 0, delay: TURN_MS });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    let id;
    const schedule = () => {
      // Hold still until the signature intro has cleared the page.
      if (document.body.classList.contains('sig-lock')) {
        id = window.setTimeout(schedule, 150);
        return;
      }
      id = window.setTimeout(() => {
        setTurn({ index: (turn.index + 1) % PHOTOS.length, delay: TURN_MS });
      }, turn.delay);
    };
    schedule();
    return () => window.clearTimeout(id);
  }, [turn]);

  return (
    <div className="home-wheel" role="group" aria-label="Photos">
      {PHOTOS.map((photo, index) => {
        const slot = wheelSlot(index, turn.index);
        const side = slot < 0 ? ' is-left' : ' is-right';
        const state =
          slot === 0 ? ' is-active' : side + (Math.abs(slot) > 1 ? ' is-away' : '');
        return (
          <button
            key={photo.src}
            type="button"
            className={`home-spoke${state}`}
            style={{ '--slot': slot }}
            aria-pressed={slot === 0}
            onClick={() => setTurn({ index, delay: TURN_MS })}
          >
            <span className="home-card">
              <span className="home-card-media">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  style={{ objectPosition: photo.position }}
                />
                {photo.callout && slot === 0 && <AboutCallout />}
              </span>
              <span className="home-card-place">
                <span aria-hidden="true">📍</span>
                {photo.place}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function AboutCallout() {
  const [text, setText] = useState('');
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reduceMotion) {
      setText(CALLOUT);
      return undefined;
    }
    let i = 0;
    let id;
    const tick = () => {
      i += 1;
      setText(CALLOUT.slice(0, i));
      if (i < CALLOUT.length) id = window.setTimeout(tick, 55);
    };
    id = window.setTimeout(tick, 400);
    return () => window.clearTimeout(id);
  }, [reduceMotion]);

  return (
    <span className="home-callout" aria-hidden="true">
      <span className="home-callout-text">
        {text}
        <span
          className={`home-callout-caret${
            text.length >= CALLOUT.length ? ' is-done' : ''
          }`}
        />
      </span>
      <svg
        className="home-callout-arrow"
        viewBox="0 0 100 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker
            id="home-me-arrow"
            markerWidth="7"
            markerHeight="7"
            refX="5.5"
            refY="3.5"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M0 0 L7 3.5 L0 7 Z" fill="#fff" />
          </marker>
        </defs>
        <path
          d="M8 4 C 8 36, 40 54, 92 46"
          stroke="#fff"
          strokeWidth="2.75"
          strokeLinecap="round"
          markerEnd="url(#home-me-arrow)"
        />
      </svg>
    </span>
  );
}

export default function HomePage() {
  useEffect(() => {
    document.title = 'Aurick Anwar';
  }, []);

  return (
    <SiteLayout home>
      <section className="home-hero">
        <div className="home-hero-copy">
          <div className="home-intro">
            <p className="home-headline">{SITE_ABOUT.blurb}</p>
            <p className="home-muted">
              <a href={SITE_ABOUT.schoolHref} target="_blank" rel="noopener noreferrer">
                {SITE_ABOUT.school}
              </a>
            </p>
            <div className="home-contacts home-muted">
              <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>
              <span className="home-sep" aria-hidden="true" />
              <span className="home-location">
                <span aria-hidden="true">📍</span>
                {SITE_ABOUT.location}
              </span>
              <span className="home-sep home-sep--socials" aria-hidden="true" />
              <span className="home-socials">
                {SITE_SOCIAL.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="home-social"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                  >
                    <img
                      src={item.icon}
                      alt=""
                      style={
                        item.iconScale
                          ? { transform: `scale(${item.iconScale})` }
                          : undefined
                      }
                    />
                  </a>
                ))}
              </span>
            </div>
          </div>

          <section className="home-work" aria-labelledby="work-heading">
            <h2 id="work-heading" className="home-work-title">
              Work experience
            </h2>
            <div className="home-work-list">
              {SITE_WORK.map((entry) => (
                <a
                  key={entry.id}
                  href={entry.url}
                  className="home-work-item"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span
                    className={`home-work-logo${
                      entry.logoTheme === 'light' ? ' home-work-logo--light' : ''
                    }`}
                  >
                    <img
                      src={entry.logo}
                      alt=""
                      style={{
                        objectFit: entry.logoFit === 'contain' ? 'contain' : 'cover',
                        transform: entry.logoScale ? `scale(${entry.logoScale})` : undefined,
                      }}
                    />
                  </span>
                  <span className="home-work-main">
                    <span className="home-work-company">{entry.company}</span>
                    <span className="home-work-detail">{entry.role}</span>
                  </span>
                  <span className="home-work-side">
                    <span className="home-work-detail">{entry.datesCompact}</span>
                    <span className="home-work-detail">{entry.location}</span>
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>

        <PhotoWheel />
      </section>
    </SiteLayout>
  );
}
