import React from 'react'

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <div className="hero-container" id="home">
        <main className="hero-section">
          <div className="hero-background-graphic">
            <img src="/Pictures/watermark1.png" alt="Tech Watermark" className="watermark-image" />
          </div>
          <div className="hero-text-content">
            <h1>
              <span className="text-white">RAYNX</span>
              <span className="text-yellow">SYSTEMS</span>
            </h1>
            <p className="subtitle"> PRIVATELIMITED</p>
            <p className="tagline">Empowering businesses through innovation and technology.</p>
          </div>
        </main>
      </div>

      {/* About summary */}
      <section className="about-section" id="about">
        <div className="about-container">
          <div className="about-img">
            <img src="/Pictures/newimage1.jpg" alt="Team working" />
          </div>
          <div className="about-text">
            <h2>ABOUT US</h2>
            <p>
              Raynx Systems delivers high-quality, scalable, and customized software solutions.
              We build web platforms, enterprise tools, and automation systems that solve real-world problems.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights / Stats */}
      <section style={{padding:'40px 20px', textAlign:'center'}}>
        <h3 style={{fontFamily:'Anton'}}>Highlights</h3>
        <p>10+ projects delivered • 5+ partner companies • 100% client satisfaction</p>
      </section>

      {/* CTA */}
      <section style={{display:'grid', placeItems:'center', paddingBottom:40}}>
        <a href="/contact" className="primary-btn">Let’s build together</a>
      </section>
    </main>
  )
}
