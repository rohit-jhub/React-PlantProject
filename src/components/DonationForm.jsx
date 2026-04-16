import { useState } from 'react'

export default function DonationForm({ onSuccess }) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    mobile: '',
    email: '',
    country: '',
    amount: '',
  })
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const confirmAndSubmit = async (e) => {
    e.preventDefault()

    const details = `Please confirm the details:\nName: ${form.firstName} ${form.lastName}\nMobile: ${form.mobile}\nEmail: ${form.email}\nCountry: ${form.country}\nAmount: ${form.amount}`
    if (!window.confirm(details)) return

    setStatus('loading')
    setMessage('Sending donation...')

    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(form),
        headers: { 'Content-Type': 'application/json' },
      })

      if (!res.ok) throw new Error('Failed to send')

      const json = await res.json()
      setStatus('success')
      setMessage('Donation saved successfully! Thank you.')
      setForm({ firstName: '', lastName: '', mobile: '', email: '', country: '', amount: '' })
      onSuccess?.(json)
    } catch (err) {
      setStatus('error')
      setMessage(`Submission failed: ${err.message}`)
    }
  }

  return (
    <section className="donation-form">
      <h2>Donation Form</h2>
      <form onSubmit={confirmAndSubmit}>
        <div className="grid-2">
          <label>
            First Name
            <input required name="firstName" value={form.firstName} onChange={handleChange} />
          </label>
          <label>
            Last Name
            <input required name="lastName" value={form.lastName} onChange={handleChange} />
          </label>
        </div>

        <div className="grid-2">
          <label>
            Mobile
            <input required name="mobile" value={form.mobile} onChange={handleChange} />
          </label>
          <label>
            Email
            <input required type="email" name="email" value={form.email} onChange={handleChange} />
          </label>
        </div>

        <div className="grid-2">
          <label>
            Country
            <input required name="country" value={form.country} onChange={handleChange} />
          </label>
          <label>
            Amount
            <input required type="number" min="1" name="amount" value={form.amount} onChange={handleChange} />
          </label>
        </div>

        <button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Submitting...' : 'Submit Donation'}
        </button>
      </form>

      {message && <div className={`status ${status}`}>{message}</div>}
    </section>
  )
}
