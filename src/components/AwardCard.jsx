import "./AwardCard.css";

function AwardCard({ award }) {
  return (
    <article className="award-card">
      <div className="award-visual">
        <img src={award.image} alt={award.group} />
      </div>

      <div className="award-details">
        <div className="award-title-row">
          <h3>{award.group}</h3>
          <span>{award.year}</span>
        </div>

        <div className="award-info">
          <div className="award-column">
            <h4>Category</h4>

            {award.categories.map((category) => (
              <p key={category}>{category}</p>
            ))}
          </div>

          <div className="award-column">
            <h4>Awards</h4>

            {award.results.map((result, index) => (
              <p key={`${result}-${index}`}>{result}</p>
            ))}
          </div>
        </div>
      </div>

      <div className="award-number">
        {String(award.id).padStart(2, "0")}
      </div>
    </article>
  );
}

export default AwardCard;