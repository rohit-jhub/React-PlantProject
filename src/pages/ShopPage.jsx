import { useState } from 'react'
import { shopProducts } from '../data/speciesData.js'

export default function ShopPage() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => setCart((items) => [...items, product])
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <>
      <section className="section-default">
        <h2>Shop for Nature</h2>
        <div className="cards">
          {shopProducts.map((product) => (
            <article key={product.id} className="shop-card">
              <div className="shop-image">🛒</div>
              <div>
                <h3>{product.name}</h3>
                <p>${product.price}</p>
                <button onClick={() => addToCart(product)}>Add to cart</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-default">
        <h2>Your Cart</h2>
        {cart.length ? (
          <ul className="reason-list">
            {cart.map((item, idx) => (
              <li key={idx}>{item.name} - ${item.price}</li>
            ))}
          </ul>
        ) : (
          <p>No items yet.</p>
        )}
        <p className="cart-total">Total: ${total}</p>
      </section>
    </>
  )
}
