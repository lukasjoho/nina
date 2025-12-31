'use client'

import Image from 'next/image'
import LaserShow from '@/components/LaserShow'
import Header from '@/components/Header'
import BookingForm from '@/components/BookingForm'
import BackgroundMusic from '@/components/BackgroundMusic'
import StrobeLights from '@/components/StrobeLights'
import GlitterEffect from '@/components/GlitterEffect'
import FloatingElements from '@/components/FloatingElements'
import DiscoBallCSS from '@/components/DiscoBallCSS'
import WorldMap from '@/components/WorldMap'

export default function Home() {
  return (
    <>
      <LaserShow />
      <StrobeLights />
      <GlitterEffect />
      <FloatingElements />
      <BackgroundMusic />
      
      <DiscoBallCSS />
      
      <Header />
      
      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <h1 className="hero-title mega-glow">DJ NINA</h1>
            <p className="hero-subtitle pulse-text">Drum&apos;n&apos;Bass • Tropical House • Partyschlager</p>
            <a href="#booking" className="cta-button mega-button">JETZT BUCHEN</a>
          </div>
        </section>

        <section id="services" className="services">
          <div className="container">
            <h2 className="section-title mega-title">Meine Services</h2>
            <div className="services-grid">
              <div className="service-card glow-card">
                <div className="service-icon pulse-icon">💒</div>
                <h3>Hochzeiten</h3>
                <p>Unvergessliche Musik für Ihren besonderen Tag. Von der Trauung bis zur Party - ich sorge für die perfekte Stimmung mit meinem vielfältigen Repertoire.</p>
              </div>
              <div className="service-card glow-card">
                <div className="service-icon pulse-icon">🕊️</div>
                <h3>Beerdigungen</h3>
                <p>Würdevoll und respektvoll. Ich begleite die Trauerfeier mit passender Musik und schaffe eine angemessene Atmosphäre.</p>
              </div>
              <div className="service-card glow-card">
                <div className="service-icon pulse-icon">🔨</div>
                <h3>Baumarkteröffnungen</h3>
                <p>Energiegeladene Musik für Ihre Eröffnungsfeier. Ich bringe die richtige Stimmung für ein erfolgreiches Event.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <div className="container">
            <h2 className="section-title mega-title">Über mich</h2>
            <div className="about-content">
              <div className="image-wrapper">
                <Image
                  src="/nina.png"
                  alt="DJ Nina"
                  width={400}
                  height={400}
                  className="dj-image mega-glow-image"
                  priority
                />
                <div className="image-glow-ring"></div>
              </div>
              <p className="glow-text">Mit jahrelanger Erfahrung im DJ-Bereich biete ich professionelle Musikbegleitung für die unterschiedlichsten Anlässe. Ob fröhliche Hochzeitsfeiern, würdevoll Beerdigungen oder energiegeladene Eröffnungsfeiern - ich passe mein Repertoire und meine Performance an jeden Anlass an.</p>
              <p className="glow-text">Meine Ausstattung umfasst modernste Technik, hochwertige Soundsysteme und natürlich eine beeindruckende Lasershow, die jeden Event zu einem unvergesslichen Erlebnis macht.</p>
              <div className="genres">
                <span className="genre-tag pulse-tag">Drum&apos;n&apos;Bass</span>
                <span className="genre-tag pulse-tag">Tropical House</span>
                <span className="genre-tag pulse-tag">Partyschlager</span>
              </div>
            </div>
          </div>
        </section>

        <section id="map" className="map-section">
          <div className="container">
            <WorldMap />
          </div>
        </section>

        <section id="booking" className="booking">
          <div className="container">
            <h2 className="section-title mega-title">Buchungsanfrage</h2>
            <BookingForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 DJ Nina. Alle Rechte vorbehalten.</p>
        </div>
      </footer>
    </>
  )
}
