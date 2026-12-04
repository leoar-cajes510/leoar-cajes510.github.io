import { useEffect, useRef, useState } from "react";
import type { Credential, ProjectMedia } from "./content";
import {
  credentials,
  journey,
  profile,
  skills,
  skedMedia,
  socials,
} from "./content";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./styles.css";

const links = [
  "Home",
  "About",
  "Projects",
  "Skills",
  "Credentials",
  "Journey",
  "Contact",
];
const asset = (file: string) => import.meta.env.BASE_URL + file;

function Navigation() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    for (const name of links) {
      const section = document.getElementById(name.toLowerCase());
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);
  return (
    <header
      className="header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="shell nav">
        <a className="monogram" href="#home" aria-label="Leoar, home">
          LC<span>.</span>
          <small>Leoar Cajes Jr.</small>
        </a>
        <button
          className="nav-toggle"
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="main-navigation" data-open={open} aria-label="Main navigation">
          {links.map((name) => {
            const id = name.toLowerCase();
            return (
              <a
                key={id}
                href={"#" + id}
                onClick={() => {
                  setActive(id);
                  setOpen(false);
                  if (open)
                    document.getElementById(id)?.focus({ preventScroll: true });
                }}
                aria-current={active === id ? "location" : undefined}
              >
                {name}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

function SkedStory({ screens }: { screens: ProjectMedia["screens"] }) {
  const chapters = [
    {
      screen: 0,
      title: "Start with the next class",
      copy: "Home gathers the next class and the work coming up. Personal records are masked in these captures.",
    },
    {
      screen: 2,
      title: "Open the week",
      copy: "Daily and weekly views use the same active semester. In Weekly, color-coded sessions sit under their respective days.",
    },
    {
      screen: 4,
      title: "Pick up the work",
      copy: "From a subject card, Add task leads into academic task planning. Tasks, Events and Notes each have their own place in the bottom navigation.",
    },
  ];
  const [active, setActive] = useState(0);
  const story = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const nodes =
      story.current?.querySelectorAll<HTMLElement>("[data-chapter]");
    if (!nodes) return;
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting)
            setActive(Number((entry.target as HTMLElement).dataset.chapter));
      },
      { rootMargin: "-32% 0px -32% 0px" },
    );
    nodes.forEach((node) => watcher.observe(node));
    return () => watcher.disconnect();
  }, []);
  return (
    <div className="sked-story" ref={story}>
      <div className="story-devices" aria-hidden="true">
        <img
          className="story-back"
          src={asset(screens[1].src)}
          alt=""
          loading="lazy"
        />
        <img
          key={active}
          className="story-front"
          src={asset(screens[chapters[active].screen].src)}
          alt=""
          loading="lazy"
        />
      </div>
      <div>
        {chapters.map((chapter, i) => (
          <article key={chapter.screen} data-chapter={i}>
            <h4>{chapter.title}</h4>
            <p>{chapter.copy}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function MediaShowcase({ media }: { media: ProjectMedia }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const screen = media.screens[index];
  const companion = media.screens.find(
    (other) =>
      other.title === screen.title && other.appearance !== screen.appearance,
  );
  const touch = useRef<{ x: number; y: number } | null>(null);
  const suppressTapUntil = useRef(0);
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const strip = rail.current;
    const current = strip?.querySelector<HTMLButtonElement>(
      '[aria-pressed="true"]',
    );
    if (strip && current)
      strip.scrollLeft =
        current.offsetLeft - (strip.clientWidth - current.offsetWidth) / 2;
  }, [index]);
  const trailer = media.trailer;

  useEffect(() => {
    if (playing) video.current?.focus();
  }, [playing]);

  function move(step: number) {
    setIndex(
      (current) =>
        (current + step + media.screens.length) % media.screens.length,
    );
  }

  return (
    <>
      {screen && (
        <section
          className="gallery"
          aria-label="Sked application screenshots"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              move(event.key === "ArrowRight" ? 1 : -1);
            }
          }}
        >
          <div
            className="gallery-stage"
            onTouchStart={(event) => {
              const t = event.touches[0];
              touch.current = { x: t.clientX, y: t.clientY };
              suppressTapUntil.current = 0;
            }}
            onTouchEnd={(event) => {
              if (!touch.current) return;
              const dx = event.changedTouches[0].clientX - touch.current.x;
              const dy = event.changedTouches[0].clientY - touch.current.y;
              touch.current = null;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
                suppressTapUntil.current = performance.now() + 400;
                move(dx < 0 ? 1 : -1);
              }
            }}
            onClickCapture={(event) => {
              if (event.detail > 0 && performance.now() < suppressTapUntil.current) {
                event.stopPropagation();
                suppressTapUntil.current = 0;
              }
            }}
          >
            {companion && (
              <div className="phone phone-echo" aria-hidden="true">
                <img
                  src={asset(companion.src)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </div>
            )}
            <button
              className="phone phone-main"
              type="button"
              aria-label={"Enlarge " + screen.title + ", " + screen.appearance}
              onClick={() => dialog.current?.showModal()}
            >
              <img
                key={screen.src}
                src={asset(screen.src)}
                alt={screen.alt}
                loading="lazy"
                decoding="async"
              />
            </button>
          </div>
          <div className="gallery-copy">
            <div
              className="gallery-caption"
              aria-live="polite"
              aria-atomic="true"
            >
              <p className="code">
                {screen.category} · {screen.appearance} · {index + 1} /{" "}
                {media.screens.length}
              </p>
              <strong>{screen.title}</strong>
              <p>{screen.caption}</p>
            </div>
            {media.screens.length > 1 && (
              <>
                <label className="chapter-select">
                  Explore a category
                  <select
                    value={screen.category}
                    onChange={(event) =>
                      setIndex(
                        media.screens.findIndex(
                          (item) => item.category === event.target.value,
                        ),
                      )
                    }
                  >
                    {[
                      ...new Set(media.screens.map((item) => item.category)),
                    ].map((group) => (
                      <option key={group}>{group}</option>
                    ))}
                  </select>
                </label>
                <div className="gallery-actions">
                  <button
                    type="button"
                    aria-label="Previous screen"
                    onClick={() => move(-1)}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label="Next screen"
                    onClick={() => move(1)}
                  >
                    →
                  </button>
                  <button
                    type="button"
                    onClick={() => dialog.current?.showModal()}
                  >
                    Enlarge screen ↗
                  </button>
                </div>
              </>
            )}
          </div>
          <div
            className="thumbnail-rail"
            ref={rail}
            aria-label="Screenshot thumbnails"
          >
            {media.screens.map((item, position) => (
              <button
                key={item.src}
                aria-label={item.title + " · " + item.appearance}
                aria-pressed={position === index}
                onClick={() => setIndex(position)}
              >
                <img src={asset(item.src)} alt="" loading="lazy" />
                <span>
                  {item.title}
                  {item.title === "Appearance" ? " · " + item.appearance : ""}
                </span>
              </button>
            ))}
          </div>
          <dialog
            className="media-dialog screen-dialog"
            ref={dialog}
            aria-label={screen.title + " screenshot"}
          >
            <form method="dialog">
              <button>Close preview</button>
            </form>
            <img src={asset(screen.src)} alt={screen.alt} loading="lazy" />
            <div className="dialog-nav">
              <button onClick={() => move(-1)}>Previous</button>
              <span aria-live="polite">
                {index + 1} / {media.screens.length}
              </span>
              <button onClick={() => move(1)}>Next</button>
            </div>
          </dialog>
        </section>
      )}
      {trailer && (
        <figure className="trailer">
          {playing ? (
            <video
              ref={video}
              controls
              playsInline
              autoPlay
              preload="metadata"
              poster={asset(trailer.poster)}
              aria-label="Sked product trailer"
            >
              {trailer.webm && (
                <source src={asset(trailer.webm)} type="video/webm" />
              )}
              <source src={asset(trailer.src)} type="video/mp4" />
              <track
                kind="captions"
                src={asset(trailer.captions)}
                srcLang="en"
                label="English"
                default
              />
            </video>
          ) : (
            <button
              className="trailer-cover"
              type="button"
              onClick={() => setPlaying(true)}
            >
              <img
                src={asset(trailer.poster)}
                alt=""
                width="1920"
                height="1080"
                loading="lazy"
                decoding="async"
              />
              <span className="trailer-play">
                <span aria-hidden="true">▶</span> Play the Sked trailer
              </span>
            </button>
          )}
          <figcaption>{trailer.description}</figcaption>
        </figure>
      )}
    </>
  );
}

function CredentialRow({ item }: { item: Credential }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <article className="credential">
      <time dateTime={item.iso}>{item.date}</time>
      <div>
        <h3>{item.title}</h3>
        <p>{item.issuer} · Coursera</p>
        <p className="code">{item.id}</p>
      </div>
      <div className="credential-links">
        <a
          href={"https://coursera.org/share/" + item.share}
          aria-label={"View credential: " + item.title}
        >
          View credential ↗
        </a>
        <a
          href={"https://coursera.org/verify/" + item.id}
          aria-label={"Verify credential: " + item.title}
        >
          Verify ↗
        </a>
        {item.preview && (
          <>
            <button
              className="certificate-preview"
              aria-label={"Enlarge certificate: " + item.title}
              onClick={() => dialog.current?.showModal()}
            >
              <img
                src={asset(item.thumbnail ?? item.preview)}
                width="520"
                height="272"
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span>Enlarge certificate ↗</span>
            </button>
            <dialog
              className="media-dialog"
              ref={dialog}
              aria-label={item.title}
            >
              <form method="dialog">
                <button>Close preview</button>
              </form>
              <img
                src={asset(item.preview)}
                alt={item.title + " certificate"}
                loading="lazy"
              />
            </dialog>
          </>
        )}
      </div>
    </article>
  );
}

function App() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("arrived");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <section id="home" tabIndex={-1} className="hero">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="code hero-name">
                Aspiring software engineer · Frontend development
              </p>
              <h1 aria-label={profile.name}>
                <span>Leoar P.</span>
                <em>Cajes Jr.</em>
              </h1>
              <p className="lead">
                I’m a computer science student in Davao City, building an
                Android app for student life and learning to make useful,
                thoughtful software.
              </p>
              <div className="actions">
                <a className="primary" href="#projects">
                  Explore my work <span aria-hidden="true">↘</span>
                </a>
                <a href="#contact">
                  Contact <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <figure className="portrait">
              <img
                src={asset("assets/portrait.jpg")}
                width="800"
                height="1029"
                fetchPriority="high"
                alt="Leoar wearing clear glasses and a navy shirt"
              />
              <figcaption>{profile.location}</figcaption>
            </figure>
          </div>
          <div className="shell hero-foot">
            <span>{profile.motto}</span>
            <a href="#about">Scroll to explore ↓</a>
          </div>
        </section>
        <section id="about" tabIndex={-1} className="blush">
          <div className="shell section split">
            <div data-reveal>
              <p className="code">About</p>
              <h2>I start with what feels harder than it should.</h2>
            </div>
            <div className="prose">
              <p>
                When I build something, I like to ask where a person might get
                stuck. That can mean figuring out what belongs on a student’s
                home screen or how a property manager moves between reservations
                and housekeeping.
              </p>
              <p>
                I’m studying Computer Science at {profile.school}. Outside
                coursework, I’m building Sked, planning Stayora and practicing
                responsive frontend development. I’m also exploring mobile and
                web architecture and how to make interfaces easier to use.
              </p>
              <p>
                My Christian faith and relationship with Jesus Christ ground how
                I approach work and how I treat people. Away from the keyboard,
                I’m often playing competitive games, pickleball or badminton, or
                listening to music. I also enjoy experimenting with vibe coding
                as part of learning to build with AI.
              </p>
              <p className="code languages">
                Languages · {profile.languages.join(" / ")}
              </p>
            </div>
          </div>
        </section>
        <section id="projects" tabIndex={-1} className="paper">
          <div className="shell section">
            <h2 data-reveal>Selected projects</h2>
            <article id="sked" className="project sked">
              <div className="project-mast">
                <img
                  className="sked-mark"
                  src={asset("assets/sked/sked-mark.webp")}
                  width="112"
                  height="112"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <p className="code">Android · Active development</p>
                <h3>Sked</h3>
                <p>Academic organization for students.</p>
              </div>
              <div className="project-body">
                <p className="project-intro">
                  Classes, schedules and academic information often live in
                  different places. Sked brings them together in a mobile
                  workspace built around a student’s day.
                </p>
                <details>
                  <summary>Read the case study</summary>
                  <div className="case">
                    <p>
                      <strong>Design direction.</strong> Make the day easy to
                      scan and keep the information students return to close at
                      hand. The project explores an offline-first approach for
                      use between classes.
                    </p>
                    <p>
                      <strong>Development.</strong> My project exposure includes
                      Kotlin, Jetpack Compose, Material Design, Room for local
                      data and DataStore for preferences.
                    </p>
                    <p>
                      <strong>Search and appearance.</strong> Academic search
                      offers one starting point when you don’t know where to
                      look. Light, dark and system appearance options let
                      students decide how the app looks.
                    </p>
                    <p>
                      <strong>Testing.</strong> My workflow includes Android SDK
                      and ADB device checks, build verification and automated
                      tests. I use those checks alongside interface review as
                      the app evolves.
                    </p>
                    <p>
                      <strong>Next.</strong> Continue refining the core academic
                      workflows and check how they behave on real devices.
                    </p>
                  </div>
                </details>
              </div>
              <SkedStory screens={skedMedia.screens} />
              <MediaShowcase media={skedMedia} />
            </article>
            <article className="project stayora">
              <div className="project-mast">
                <p className="code">Hospitality · Product concept</p>
                <h3>Stayora</h3>
                <p>A proposed workspace for short-term rental operations.</p>
                <figure className="stayora-concept">
                  <p className="concept-name">The rhythm of a stay</p>
                  <ol aria-label="Conceptual property operations sequence">
                    <li>
                      Prepare<span>Availability & upkeep</span>
                    </li>
                    <li>
                      Host<span>Reservations & guests</span>
                    </li>
                    <li>
                      Reset<span>Housekeeping & records</span>
                    </li>
                  </ol>
                  <figcaption>Product concept · Operations map</figcaption>
                </figure>
              </div>
              <div className="project-body">
                <p className="project-intro">
                  Stayora explores how property managers could coordinate
                  bookings, guest needs and property upkeep from one place.
                </p>
                <details>
                  <summary>Read the product concept</summary>
                  <div className="case">
                    <p>
                      <strong>Product vision.</strong> Bring reservation and
                      availability management together with property
                      organization, guest experience, housekeeping, maintenance,
                      operational tracking and financial records.
                    </p>
                    <p>
                      <strong>Planned technical direction.</strong> A responsive
                      web application with progressive web app capabilities,
                      considering Next.js, React, TypeScript, PostgreSQL and
                      Supabase.
                    </p>
                  </div>
                </details>
              </div>
            </article>
          </div>
        </section>
        <section id="skills" tabIndex={-1} className="navy">
          <div className="shell section split">
            <div data-reveal>
              <h2>How I work</h2>
              <p>Technical practice and the habits I bring to a project.</p>
            </div>
            <div className="skill-list">
              {skills.map((skill) => (
                <article key={skill.title}>
                  <h3>{skill.title}</h3>
                  <p>{skill.items}</p>
                </article>
              ))}
              <article>
                <h3>Collaboration and initiative</h3>
                <p>
                  In academic collaboration and project planning, I practice
                  coordinating work, dividing tasks and presenting decisions
                  clearly. Independent projects give me room to take initiative,
                  break down problems and adapt when an approach needs a second
                  pass.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section id="credentials" tabIndex={-1} className="paper">
          <div className="shell section">
            <h2 data-reveal>Course credentials</h2>
            <p className="credential-note">
              Certificate images from the official Coursera verification pages.
            </p>
            <div className="credentials">
              {(credentials as Credential[]).map((item) => (
                <CredentialRow item={item} key={item.id} />
              ))}
            </div>
          </div>
        </section>
        <section id="journey" tabIndex={-1} className="blush">
          <div className="shell section split">
            <div data-reveal>
              <h2>Developer journey</h2>
              <p>
                {profile.degree}
                <br />
                {profile.school}
                <br />
                Expected graduation: {profile.graduation}
              </p>
            </div>
            <ol className="timeline">
              {journey.map(([when, title, description]) => (
                <li key={when}>
                  <p className="code">{when}</p>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="contact" tabIndex={-1} className="rose">
          <div className="shell section split">
            <h2 data-reveal>Let’s connect.</h2>
            <div>
              <p className="lead">
                I’m open to freelance projects. If you’re building a website or
                have a software idea you’d like to discuss, send me an email.
              </p>
              <a className="primary" href={"mailto:" + profile.email}>
                Email Leoar ↗
              </a>
              <p className="email-address">{profile.email}</p>
              <ul className="socials" aria-label="Social profiles">
                {socials.map(({ label, url }) => (
                  <li key={label}>
                    <a href={url}>
                      {label} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <footer className="navy">
        <div className="shell footer">
          <a className="monogram" href="#home" aria-label="Leoar, home">
            LC<span>.</span>
          </a>
          <small>© 2026 {profile.name}</small>
          <a href="#projects">Projects</a>
          <a href={profile.github}>GitHub ↗</a>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
