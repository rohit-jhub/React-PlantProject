import { Routes, Route } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import ExtinctPage from './pages/ExtinctPage.jsx'
import EndangeredPage from './pages/EndangeredPage.jsx'
import VulnerablePage from './pages/VulnerablePage.jsx'
import ShopPage from './pages/ShopPage.jsx'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/extinct" element={<ExtinctPage />} />
        <Route path="/endangered" element={<EndangeredPage />} />
        <Route path="/vulnerable" element={<VulnerablePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Layout>
  )
}

export default App

