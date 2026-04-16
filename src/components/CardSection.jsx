export default function CardSection({ items }) {
  return (
    <section className="cards">
      {items.map((item, idx) => (
        <article key={idx} className="card">
          <div className="card-image">🌿</div>
          <div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </article>
      ))}
    </section>
  )
}
