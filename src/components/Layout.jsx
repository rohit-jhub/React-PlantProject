import { NavLink } from 'react-router-dom'

export default function Layout({ children }) {
  return (
    <div className="app">
      <header className="site-header">
        <div className="brand">
          <div className="logo">🌿</div>
          <div>
            <h1>GreenPals</h1>
            <small>Plant Conservation Hub</small>
          </div>
        </div>

        <nav>
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/extinct">Extinct</NavLink>
          <NavLink to="/endangered">Endangered</NavLink>
          <NavLink to="/vulnerable">Vulnerable</NavLink>
          <NavLink to="/shop">Shop</NavLink>
        </nav>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div>© {new Date().getFullYear()} GreenPals</div>
        <div>Protecting plants, one click at a time.</div>
      </footer>
    </div>
  )
}
