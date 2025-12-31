'use client'

import { useState, FormEvent } from 'react'

export default function BookingForm() {
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData)
    
    if (!data.name || !data.email || !data.eventType || !data.date || !data.location) {
      setMessage({ text: 'Bitte füllen Sie alle Pflichtfelder aus.', type: 'error' })
      return
    }
    
    // In production, send to API
    console.log('Booking Request:', data)
    
    setMessage({ 
      text: 'Vielen Dank für Ihre Anfrage! Ich werde mich in Kürze bei Ihnen melden.', 
      type: 'success' 
    })
    
    e.currentTarget.reset()
    
    setTimeout(() => {
      setMessage(null)
    }, 5000)
  }

  return (
    <>
      <form id="bookingForm" className="booking-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input type="text" id="name" name="name" required />
        </div>
        <div className="form-group">
          <label htmlFor="email">E-Mail *</label>
          <input type="email" id="email" name="email" required />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Telefon</label>
          <input type="tel" id="phone" name="phone" />
        </div>
        <div className="form-group">
          <label htmlFor="eventType">Event-Typ *</label>
          <select id="eventType" name="eventType" required>
            <option value="">Bitte wählen</option>
            <option value="hochzeit">Hochzeit</option>
            <option value="beerdigung">Beerdigung</option>
            <option value="baumarkt">Baumarkteröffnung</option>
            <option value="anderes">Anderes Event</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="date">Datum *</label>
          <input type="date" id="date" name="date" required />
        </div>
        <div className="form-group">
          <label htmlFor="location">Ort *</label>
          <input type="text" id="location" name="location" required />
        </div>
        <div className="form-group">
          <label htmlFor="guests">Geschätzte Anzahl Gäste</label>
          <input type="number" id="guests" name="guests" min="1" />
        </div>
        <div className="form-group">
          <label htmlFor="message">Weitere Informationen</label>
          <textarea id="message" name="message" rows={5}></textarea>
        </div>
        <button type="submit" className="submit-button">Anfrage senden</button>
      </form>
      {message && (
        <div className={`form-message ${message.type}`}>
          {message.text}
        </div>
      )}
    </>
  )
}

