import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ClubInfo from './components/ClubInfo'
import TeamRoster from './components/TeamRoster'
import MatchSchedule from './components/MatchSchedule'
import NewsHub from './components/NewsHub'
import Gallery from './components/Gallery'
import SponsorshipShowcase from './components/SponsorshipShowcase'
import ContactForms from './components/ContactForms'
import Footer from './components/Footer'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  return (
    <div className="min-h-screen bg-bg">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main>
        <section id="home">
          <Hero />
        </section>
        
        <section id="club" className="py-xl">
          <ClubInfo />
        </section>
        
        <section id="team" className="py-xl bg-surface">
          <TeamRoster />
        </section>
        
        <section id="matches" className="py-xl">
          <MatchSchedule />
        </section>
        
        <section id="news" className="py-xl bg-surface">
          <NewsHub />
        </section>
        
        <section id="gallery" className="py-xl">
          <Gallery />
        </section>
        
        <section id="sponsors" className="py-xl bg-surface">
          <SponsorshipShowcase />
        </section>
        
        <section id="contact" className="py-xl">
          <ContactForms />
        </section>
      </main>
      
      <Footer />
    </div>
  )
}

export default App