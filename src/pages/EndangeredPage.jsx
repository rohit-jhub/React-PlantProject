import { useState } from 'react'
import { speciesData } from '../data/speciesData.js'
import DonationForm from '../components/DonationForm.jsx'

export default function EndangeredPage() {
  const [selected, setSelected] = useState(speciesData.endangered[0])

  return (
    <>
      <section className="section-default">
        <h2>Top 10 Endangered Plants</h2>
        <div className="cards">
          {speciesData.endangered.map((plant, idx) => (
            <article key={idx} className="extinct-card">
              <div className="extinct-image">🍃</div>
              <div>
                <h3>{plant.name}</h3>
                <p>Danger year: {plant.year}</p>
                <p>Location: {plant.location}</p>
                <button onClick={() => setSelected(plant)}>View on Map</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-default">
        <h2>Map View</h2>
        <div className="map-placeholder">
          <span>{selected.name} is shown here at approximately {selected.location}.</span>
        </div>
      </section>

      <DonationForm />
    </>
  )
}
