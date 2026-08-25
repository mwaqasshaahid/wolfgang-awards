import { useState } from "react";
import "./App.css";
import awards from "./data/awards";
import YearSection from "./components/YearSection";

function App() {
  const [selectedGroup, setSelectedGroup] = useState("All");

  const groups = [...new Set(awards.map((award) => award.group))];

  const filteredAwards =
    selectedGroup === "All"
      ? awards
      : awards.filter((award) => award.group === selectedGroup);

  return (
    <main className="awards-page">
      <header className="site-header">
        <a href="/" className="logo">
          WOLFGANG
        </a>

        <nav className="navigation">
          <a href="/">Services</a>
          <a href="/">Work</a>
          <a href="/">About Us</a>
          <a href="/">Insights</a>
          <a href="/">Careers</a>
          <a href="/">Contact Us</a>
        </nav>

        <button className="menu-button">Menu</button>
      </header>

      <section className="hero">
        <div className="hero-top">
          <span>WOLFGANG DIGITAL</span>
          <span>AWARDS / 01</span>
        </div>

        <h1>Our Awards</h1>

        <div className="hero-bottom">
          <div className="hero-image">
            <img
              src="https://cdn.craft.cloud/019bb305-cbff-7138-bff5-e8fd056893a9/assets/images/Global-Search-Awards/003_awards_global-search-awards_freddieg_2025_54874290098_o.jpg?width=1200&height=900&quality=90&fit=cover&s=TFpQlU7TXuz3uPHez5EeaKsydcPiMqSz9DG306G7Djc"
              alt="Wolfgang Digital awards"
            />
          </div>

          <div className="hero-copy">
            <p>
              SIX-TIME BEST GLOBAL LARGE AGENCY, DELIVERING
              AWARD-WINNING STRATEGY, CREATIVITY, AND
              PERFORMANCE WORLDWIDE.
            </p>
          </div>
        </div>
      </section>

      <section className="filter-section">
        <div className="filter-heading">
          <span>Filter</span>
        </div>

        <div className="filter-control">
          <label htmlFor="award-group">By Award Group</label>

          <select
            id="award-group"
            value={selectedGroup}
            onChange={(event) => setSelectedGroup(event.target.value)}
          >
            <option value="All">All Award Groups</option>

            {groups.map((group) => (
              <option key={group} value={group}>
                {group}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="awards-section">
        {[2025, 2024].map((year) => {
          const yearAwards = filteredAwards.filter(
            (award) => award.year === year
          );

          return (
            <YearSection
              key={year}
              year={year}
              awards={yearAwards}
            />
          );
        })}
      </section>

      <section className="cta">
        <span>WOLFGANG DIGITAL</span>

        <h2>Ready to Own Your Category?</h2>

        <p>
          Search is changing. You need a strategy that wins on Google
          today and establishes your authority for AI tomorrow.
        </p>

        <a href="/">Get in Touch ↗</a>
      </section>

      <footer className="footer">
        <div className="footer-logo">WOLFGANG</div>

        <div className="footer-links">
          <a href="/">Services</a>
          <a href="/">Work</a>
          <a href="/">About Us</a>
          <a href="/">Insights</a>
          <a href="/">Careers</a>
          <a href="/">Contact Us</a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Wolfgang</span>
          <span>Privacy Policy</span>
        </div>
      </footer>
    </main>
  );
}

export default App;