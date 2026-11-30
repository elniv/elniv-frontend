import { useState, useRef, type FormEvent } from "react";
import { PublicLayout } from "../components/PublicLayout";
import { Mark } from "../components/Logo";
import { Icon } from "../components/Icon";
import { Footer } from "../components/Footer";
import { Link, navigate } from "../lib/router";
import { usePageMeta } from "../lib/hooks";
import { BRAND } from "../lib/brand";
import { configIssues } from "../lib/config";

export function LandingPage() {
  usePageMeta(null, { index: true });
  const [thought, setThought] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e?: FormEvent) => {
    if (e) e.preventDefault();
    navigate("/checkin");
  };

  const handlePillClick = () => {
    inputRef.current?.focus();
  };

  return (
    <PublicLayout subtleNav>
      <div className="warm-landing">
        {/* Split Hero Section */}
        <section className="warm-hero" aria-label="Welcome to Elniv">
          {/* Left Column: Value Prop, Input Pill & Social Proof */}
          <div className="warm-hero__content">
            {/* Top CBT Science Badge */}
            <div className="warm-cbt-badge">
              <span className="warm-cbt-badge__dot" aria-hidden="true" />
              <span>Built with CBT (Cognitive Behavioral Therapy) principles</span>
            </div>

            {/* Headline */}
            <h1 className="warm-hero__title">
              A quiet place to think things through.
            </h1>

            {/* Empathetic Subtext */}
            <p className="warm-hero__subtext">
              Talk it out with a calm companion. No noise, no judgment, no pressure.
            </p>

            {/* Conversational Input Pill */}
            <form onSubmit={handleSubmit} className="warm-pill-form" role="search">
              <div className="warm-pill" onClick={handlePillClick}>
                <span className="warm-pill__icon" aria-hidden="true">
                  <Icon name="sparkle" size={20} />
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={thought}
                  onChange={(e) => setThought(e.target.value)}
                  placeholder="I'm feeling a bit overwhelmed today..."
                  className="warm-pill__input"
                  aria-label="What's on your mind today?"
                  autoComplete="off"
                  spellCheck={false}
                />
                <button
                  type="submit"
                  className="warm-pill__submit"
                  aria-label="Start talking"
                >
                  <Icon name="arrow" size={17} />
                </button>
              </div>
            </form>

            {/* Social Proof & Trust Anchor */}
            <div className="warm-trust-anchor">
              <div className="warm-trust-anchor__row">
                {/* Overlapping Avatar Stack */}
                <div className="warm-avatars" aria-hidden="true">
                  <span className="warm-avatar warm-avatar--1">🌱</span>
                  <span className="warm-avatar warm-avatar--2">✨</span>
                  <span className="warm-avatar warm-avatar--3">🌊</span>
                  <span className="warm-avatar warm-avatar--4">🌤️</span>
                </div>
                <div className="warm-trust-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
                <span className="warm-trust-anchor__text">
                  Join <strong>500+</strong> early users finding clarity with Elniv
                </span>
              </div>
              <div className="warm-trust-anchor__sub">
                <span>Private &amp; Secure</span>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Glassmorphism Chat Window Mockup */}
          <div className="warm-hero__visual" aria-hidden="true">
            <div className="warm-mockup-wrap">
              <div className="warm-mockup-glow" />
              <div className="warm-chat-mockup" role="region" aria-label="Simulated conversation preview">
                {/* App Window Chrome Header */}
                <div className="mockup-header">
                  <div className="mockup-header__controls">
                    <span className="mockup-dot mockup-dot--close" />
                    <span className="mockup-dot mockup-dot--minimize" />
                    <span className="mockup-dot mockup-dot--maximize" />
                  </div>
                  <div className="mockup-header__identity">
                    <span className="mockup-header__status-dot" />
                    <span className="mockup-header__title">Elniv</span>
                    <span className="mockup-header__badge">CBT Session</span>
                  </div>
                  <div className="mockup-header__actions">
                    <Icon name="sparkle" size={15} />
                  </div>
                </div>

                {/* Simulated Conversation Body */}
                <div className="mockup-body">
                  {/* User Message */}
                  <div className="mockup-msg mockup-msg--user">
                    <div className="mockup-bubble mockup-bubble--user">
                      I have a huge presentation tomorrow and I'm panicking.
                    </div>
                    <span className="mockup-time">Just now</span>
                  </div>

                  {/* Elniv Assistant Message with Mascot Avatar */}
                  <div className="mockup-msg mockup-msg--bot">
                    <div className="mockup-avatar">
                      <Mark size={28} />
                    </div>
                    <div className="mockup-bot-content">
                      <div className="mockup-bot-meta">
                        <span className="mockup-bot-name">Elniv</span>
                        <span className="mockup-bot-tag">Cognitive Reframing</span>
                      </div>
                      <div className="mockup-bubble mockup-bubble--bot">
                        That sounds really heavy. It seems your mind is jumping to the worst-case scenario. What is the actual evidence you have that you will fail?
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulated Input Bar (Purely Visual) */}
                <div className="mockup-footer">
                  <div className="mockup-input-bar">
                    <span className="mockup-input-bar__placeholder">Type your thought gently...</span>
                    <div className="mockup-input-bar__btn">
                      <Icon name="arrow" size={14} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Headspace-Style 3 Warm Sticker Cards */}
        <section className="warm-stickers" aria-label="Key features">
          <div className="warm-stickers__grid">
            {/* Card 1: Cognitive Reframing */}
            <article className="warm-card warm-card--brain">
              <div className="warm-card__illustration" aria-hidden="true">
                <div className="warm-card__icon-box">
                  <Icon name="sparkle" size={24} />
                </div>
              </div>
              <div className="warm-card__body">
                <span className="warm-card__tag">CBT-Based AI</span>
                <h2 className="warm-card__title">Cognitive Reframing</h2>
                <p className="warm-card__desc">
                  Gently identify thinking traps and reframe anxious thoughts into balanced, constructive perspectives.
                </p>
              </div>
            </article>

            {/* Card 2: Mindful Activities */}
            <article className="warm-card warm-card--mindful">
              <div className="warm-card__illustration" aria-hidden="true">
                <div className="warm-card__icon-box">
                  <Icon name="wind" size={24} />
                </div>
              </div>
              <div className="warm-card__body">
                <span className="warm-card__tag">Breathing &amp; Journaling</span>
                <h2 className="warm-card__title">Mindful Activities</h2>
                <p className="warm-card__desc">
                  Ground yourself during high-stress moments with guided 4-7-8 breathing, emotional check-ins, and prompts.
                </p>
              </div>
            </article>

            {/* Card 3: Private & Secure */}
            <article className="warm-card warm-card--privacy">
              <div className="warm-card__illustration" aria-hidden="true">
                <div className="warm-card__icon-box">
                  <Icon name="check" size={24} />
                </div>
              </div>
              <div className="warm-card__body">
                <span className="warm-card__tag">Zero Tracking &bull; BYOK</span>
                <h2 className="warm-card__title">Private &amp; Secure</h2>
                <p className="warm-card__desc">
                  Your reflections stay strictly yours. Zero telemetry on your thoughts, encrypted storage, and BYOK support.
                </p>
              </div>
            </article>
          </div>
        </section>

        <p className="disclaimer">
          Elniv is an AI companion for reflection. It isn't a therapist, doesn't give medical advice, and isn't a crisis service.
        </p>
      </div>
    </PublicLayout>
  );
}

export function AboutPage() {
  usePageMeta("About & safety", { index: true });
  return (
    <PublicLayout>
      <div className="page">
        <header className="page__head">
          <h1>About Elniv</h1>
          <p>{BRAND.description}</p>
        </header>
        <div className="prose-page">
          <h2>What Elniv is</h2>
          <p>A place to put your thoughts into words and have them reflected back with care. You can have open-ended conversations, keep short check-ins, and come back to either whenever you like.</p>
          <h2>What Elniv isn't</h2>
          <ul>
            <li>It is not a therapist, counsellor or doctor, and it can't diagnose or treat anything.</li>
            <li>It is not a crisis service. If you are in immediate danger or thinking about harming yourself, contact your local emergency number or a crisis line now.</li>
            <li>It can be wrong. Treat what it says as something to think about, not as advice you must follow.</li>
          </ul>
          <h2>Your conversations and data</h2>
          <ul>
            <li>Conversations and check-ins are saved to your account so you can return to them. You can delete any conversation or check-in, or every conversation at once, from the app.</li>
            <li>Messages are sent to a language model to generate replies. By default that is Elniv's model; if you add your own key in Settings, your chosen provider receives them instead.</li>
            <li>An API key you add is encrypted before it is stored and is never shown again.</li>
            <li>Voice messages are sent to a speech-to-text provider and turned into text. The audio itself isn't saved.</li>
          </ul>
          <h2>Get in touch</h2>
          <p>
            Questions, feedback or data requests: <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          </p>
        </div>
      </div>
    </PublicLayout>
  );
}

export function NotFoundPage({ signedIn }: { signedIn: boolean }) {
  usePageMeta("Page not found");
  return (
    <PublicLayout showFooter={false}>
      <div className="center-screen" style={{ background: "none", minHeight: "60dvh" }}>
        <div>
          <Mark size={72} motion="float" />
          <h1>We couldn't find that page</h1>
          <p>The link may be old, or the page may have moved.</p>
          <Link to={signedIn ? "/chat" : "/"} className="btn btn--primary">
            {signedIn ? "Back to Elniv" : "Go home"}
          </Link>
        </div>
      </div>
      <Footer compact />
    </PublicLayout>
  );
}

export function ConfigMissingPage() {
  const missing = configIssues();
  return (
    <div className="center-screen">
      <div>
        <Mark size={72} />
        <h1>Elniv isn't configured yet</h1>
        <p>This build is missing required settings. Set the following variables and rebuild:</p>
        <ul className="prose-page" style={{ textAlign: "left" }}>
          {missing.map((name) => (
            <li key={name}>
              <code>{name}</code>
            </li>
          ))}
        </ul>
        <p className="small faint">See .env.example in the repository.</p>
      </div>
    </div>
  );
}

export function LoadingScreen() {
  return (
    <div className="center-screen" role="status" aria-label="Loading Elniv">
      <div>
        <Mark size={72} motion="think" />
      </div>
    </div>
  );
}
