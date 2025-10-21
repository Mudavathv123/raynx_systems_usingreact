import React from 'react'

export default function About() {
  return (
    <main>
      {/* About & Values */}
      <section className="about-section" id="about">
        <div className="about-container">
          <div className="about-img">
            <img src="/Pictures/newimage1.jpg" alt="Team working" />
          </div>
          <div className="about-text">
            <h2>ABOUT US</h2>
            <p>
              Raynx Systems is a new-age software development startup committed to delivering high-quality,
              scalable, and customized tech solutions. We focus on creating value through meaningful innovation.
              Whether it's web platforms, enterprise tools, or automation systems—we build software that solves
              real-world problems.
            </p>
          </div>
        </div>
      </section>

      <section className="values-section" id="companyvalues">
        <div className="values-title">
          <div className="yellow-bar"></div>
          <h2>COMPANY<br/>VALUES</h2>
        </div>
        <div className="values-content">
          <div className="vision">
            <div className="icon-box white-box"></div>
            <h3 className="yellow"><b>Vision</b></h3>
            <pre className="d1">
To become a trusted tech partner
for businesses across the globe
by delivering impactful software
that drives change and scales
growth.
            </pre>
          </div>
          <div className="mission">
            <div className="icon-box yellow-box-bg"></div>
            <h3 className="white"><b>Mission</b></h3>
            <pre className="d2">
To empower startups, enterprises,
and individuals with digital
products that are reliable,
intelligent, and future-focused.
            </pre>
          </div>
        </div>
        <div className="values-image">
          <img src="/Pictures/valueimg.png" alt="Company Meeting" />
        </div>
      </section>

      {/* Team */}
      <section className="team-section" id="team">
        <h2>Our Leadership Team</h2>
        <div className="founder-info">
          <div className="card">
            <div className="card-image">
              <img src="/gallery/venkanna_director.jpg" alt="Director – Finance" />
            </div>
            <div className="card-info">
              <h2>Mr. Boda Venkanna Nayak</h2>
              <p>Director – Finance</p>
              <p>Senior leader with expertise in financial management and strategic planning. Focused on driving sustainable growth and supporting technology-driven initiatives.</p>
            </div>
            <div className="card-social">
              <a href="https://www.linkedin.com/in/venkanna-boda-38081037a/" className="social-icon" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>

          <div className="card centered-card">
            <div className="card-image">
              <img src="/gallery/chander_ceo.jpg" alt="CEO and Founder" />
            </div>
            <div className="card-info">
              <h2>Mr. Pathlavath Chender</h2>
              <p>CEO – Raynx Systems Pvt. Ltd.</p>
              <p>MBA graduate with 10+ years in education, training, and program management. Passionate about building impactful software solutions.</p>
            </div>
            <div className="card-social">
              <a href="https://www.linkedin.com/in/chender-pathlavath-b7883025b/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>

          <div className="card">
            <div className="card-image">
              <img src="/gallery/director2.jpg" alt="Director – Administration" />
            </div>
            <div className="card-info">
              <h2>Mr. Ambati Thirupathi Goud</h2>
              <p>Director – Administration</p>
              <p>Overseeing operations, policy development, and coordination—ensuring efficiency and supporting business growth.</p>
            </div>
            <div className="card-social">
              <a href="https://www.linkedin.com/in/ambati-thirupathi-goud-0b7a7b1b3/" className="social-icon" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </div>
      </section>

      {/* Life at Raynx Systems (Gallery) */}
      <section id="company-gallery">
        <h2 className="sec">Life at Raynx Systems</h2>
        <div className="scroll-gallery">
          <div className="scroll-track">
            <img src="/gallery/image1.jpg" alt="Team Photo" />
            <img src="/gallery/image10.jpeg" alt="Team Photo" />
            <img src="/gallery/image11.jpeg" alt="Team Photo" />
            <img src="/gallery/image4.jpg" alt="Team Photo" />
            <img src="/gallery/image7.jpg" alt="Team Photo" />
            <img src="/gallery/image10.jpeg" alt="Team Photo" />
          </div>
        </div>
      </section>
    </main>
  )
}
