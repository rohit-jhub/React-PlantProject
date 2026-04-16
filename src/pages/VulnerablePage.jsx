import { vulnerableItems } from '../data/speciesData.js'
import DonationForm from '../components/DonationForm.jsx'

export default function VulnerablePage() {
  return (
    <>
      <section className="section-default">
        <h2>Vulnerable Plant Highlights</h2>
        <ul className="reason-list">
          {vulnerableItems.map((item, idx) => (
            <li key={idx}>{idx + 1}. {item}</li>
          ))}
        </ul>
      </section>

      <section className="cards">
        {vulnerableItems.slice(0, 4).map((item) => (
          <article key={item} className="card">
            <div className="card-image">🍀</div>
            <div>
              <h3>{item}</h3>
              <p>Support conservation efforts to keep this species alive.</p>
            </div>
          </article>
        ))}
      </section>

      <DonationForm />
    </>
  )
}
