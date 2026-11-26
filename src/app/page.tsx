
import Countdown from "./components/Countdown";
export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <a href="/" className="brand">✳ Christmas Together</a>
        <a href="#about" className="nav-link">About the party</a>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">✦ THE MOST WONDERFUL TIME OF THE YEAR ✦</span>

          <h1>
            A little more <span>Christmas,</span>
            <br />a lot more together.
          </h1>

          <p className="hero-description">
            Good food, thoughtful gifts, festive laughs
            and the people who make Christmas special.
            You're invited!
          </p>

          <a href="/rsvp" className="primary-button">
          Know more <span>→</span>
          </a>

          <p className="hero-note">
            ✨ One party. Many memories. Endless Christmas spirit.
          </p>
        </div>

        <div className="hero-decoration" aria-hidden="true">
          <div className="ornament ornament-one">✦</div>
          <div className="ornament ornament-two">❄</div>
          <div className="ornament ornament-three">✳</div>
          <div className="gift-box">🎁</div>
          <div className="tree">🎄</div>
        </div>
      </section>
      <Countdown />
      <section className="features" id="about">
        <div className="section-heading">
          <span className="eyebrow">THE CHRISTMAS EXPERIENCE</span>
          <h2>More than just a party.</h2>
          <p>Three little traditions to make this celebration special.</p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon">🎁</div>
            <h3>Secret Santa</h3>
            <p>
              Get matched with someone special.
              Discover their interests and surprise
              them with a thoughtful gift.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">🍰</div>
            <h3>Christmas Potluck</h3>
            <p>
              Everyone brings something to the table.
              From delicious mains to desserts,
              let's create a Christmas feast.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">❤️</div>
            <h3>Good Company</h3>
            <p>
              Bring your Christmas spirit, meet
              wonderful people and make memories
              worth keeping.
            </p>
          </article>
        </div>
      </section>

      <section className="closing">
        <span>🎄 ✨ 🎄</span>
        <h2>Christmas is better together.</h2>
        <p>We can't wait to celebrate with you.</p>
      </section>

      <footer>
        <span>✳ Christmas Together</span>
        <span>Being Hosted by Kush, Madhavi & Joy</span>
      </footer>
    </main>
  );
}
