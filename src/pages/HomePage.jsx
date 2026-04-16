import Carousel from '../components/Carousel.jsx'
import CardSection from '../components/CardSection.jsx'
import DonationForm from '../components/DonationForm.jsx'

const cardItems = [
  { title: 'Extinct Plants', description: 'Learn about species that are no longer with us.' },
  { title: 'Endangered Plants', description: 'Plants at high risk of extinction soon.' },
  { title: 'Vulnerable Plants', description: 'Species vulnerable but still recoverable.' },
]

export default function HomePage() {
  return (
    <>
      <section className="hero-banner">
        <h2>Preserving Plants for Future Generations</h2>
        <p>GreenPals is your guide to awareness, action, and support.</p>
      </section>

      <Carousel />
      <CardSection items={cardItems} />
      <DonationForm />
    </>
  )
}
