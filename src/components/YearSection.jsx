import AwardCard from "./AwardCard";

function YearSection({ year, awards }) {
  if (awards.length === 0) {
    return null;
  }

  return (
    <section className="year-section">
      <div className="year-heading">
        <span>{String(year).slice(2)}</span>
        <h2>{year}</h2>
      </div>

      <div className="awards-list">
        {awards.map((award) => (
          <AwardCard key={award.id} award={award} />
        ))}
      </div>
    </section>
  );
}

export default YearSection;