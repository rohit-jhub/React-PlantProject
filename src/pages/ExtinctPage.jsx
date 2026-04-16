import { extinctReasons, extinctionStats, speciesData } from '../data/speciesData.js'

export default function ExtinctPage() {
  const max = Math.max(...extinctionStats.map((p) => p.total))

  return (
    <>
      <section className="section-default">
        <h2>Top 10 Reasons for Plant Extinction</h2>
        <ul className="reason-list">
          {extinctReasons.map((reason, idx) => (
            <li key={idx}>{idx + 1}. {reason}</li>
          ))}
        </ul>
      </section>

      <section className="section-default">
        <h2>Extinction Trend by Year</h2>
        <div className="chart">
          <svg viewBox="0 0 500 250" aria-label="Extinction line chart">
            <polyline
              fill="none"
              stroke="#7bf7b0"
              strokeWidth="3"
              points={extinctionStats.map((p, i) => `${50 + i * 80} ${220 - (p.total / max) * 180}`).join(' ')}
            />
            {extinctionStats.map((p, i) => {
              const x = 50 + i * 80
              const y = 220 - (p.total / max) * 180
              return (
                <g key={p.year}>
                  <circle cx={x} cy={y} r="5" fill="#2fb855" />
                  <text x={x} y={y - 12} textAnchor="middle" fontSize="10" fill="#e8fdf0">
                    {p.total}
                  </text>
                  <text x={x} y="240" textAnchor="middle" fontSize="10" fill="#c5f6cf">
                    {p.year}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
      </section>

      <section className="cards" aria-label="Extinct plants">
        {speciesData.extinct.map((plant, idx) => (
          <article key={idx} className="extinct-card">
            <div className="extinct-image">🌵</div>
            <div>
              <h3>{plant.name}</h3>
              <p>Extinct year: {plant.year}</p>
              <p>Location: {plant.location}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  )
}
