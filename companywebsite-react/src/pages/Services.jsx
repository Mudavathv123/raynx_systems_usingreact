import React from 'react'

export default function Services() {
  return (
    <main className="slider-container" id="services" style={{minHeight:'100vh'}}>
      <div className="slides-wrapper" style={{transform:'none', width:'100%'}}>
        {/* Slide 1: Key Products and Services */}
        <section className="slide" id="slide-1" style={{width:'100%'}}>
          <div className="slide-content">
            <div className="text-content">
              <h2>KEY PRODUCTS<br/>AND SERVICES</h2>
              <p>
                At Raynx Systems, we deliver end-to-end IT solutions tailored for modern businesses. Our services
                include Custom Software Development, Full Stack Web & Mobile App Development, and robust Backend
                Architecture & APIs. We also build smart, scalable tools using AI & NLP technologies, offer Startup Tech
                Consulting, and provide Freelance Development Support to help teams scale faster and smarter.
              </p>
            </div>
            <div className="image-content">
              <img src="/Pictures/keypr1.jfif" alt="Team collaborating on a project" className="main-image1" />
              <img src="/Pictures/keypr2.jfif" alt="Team collaborating on a project" className="main-image2" />
              <div className="yellow-box"></div>
            </div>
          </div>
        </section>

        {/* Slide 2: Market Analysis */}
        <section className="slide" id="slide-2" style={{width:'100%'}}>
          <div className="slide-content">
            <div className="text-content">
              <h1>MARKET ANALYSIS</h1>
              <h3 className="highlight-title title-a">Target Audience</h3>
              <p>
                We primarily serve startups, SMEs, and tech-driven businesses seeking custom software development, backend
                architecture, or digital transformation.
              </p>
              <h3 className="highlight-title title-b">Current Market Trends</h3>
              <p>
                The demand for AI integration, automation tools, and full-stack solutions continues to rise, especially in
                fast-evolving sectors like EdTech, HealthTech, Retail, and Enterprise SaaS. With the global shift toward
                remote work, cloud-native systems, and on-demand talent, our agile model aligns perfectly with today’s
                market needs.
              </p>
            </div>
            <div className="chart-content">
              <svg className="market-chart" viewBox="0 0 500 300" preserveAspectRatio="xMidYMid meet">
                <line x1="50" y1="250" x2="480" y2="250" stroke="#335c6d" strokeWidth="1" />
                <text x="20" y="255" fill="#000" fontSize="12">0</text>
                <line x1="50" y1="200" x2="480" y2="200" stroke="#335c6d" strokeWidth="1" />
                <text x="20" y="205" fill="#000" fontSize="12">10</text>
                <line x1="50" y1="150" x2="480" y2="150" stroke="#335c6d" strokeWidth="1" />
                <text x="20" y="155" fill="#000" fontSize="12">20</text>
                <line x1="50" y1="100" x2="480" y2="100" stroke="#335c6d" strokeWidth="1" />
                <text x="20" y="105" fill="#000" fontSize="12">30</text>
                <line x1="50" y1="50" x2="480" y2="50" stroke="#335c6d" strokeWidth="1" />
                <text x="20" y="55" fill="#000" fontSize="12">40</text>
                <text x="20" y="5" fill="#000" fontSize="12">50</text>
                <text x="80" y="270" fill="#000" fontSize="12">Item 1</text>
                <text x="160" y="270" fill="#000" fontSize="12">Item 2</text>
                <text x="240" y="270" fill="#000" fontSize="12">Item 3</text>
                <text x="320" y="270" fill="#000" fontSize="12">Item 4</text>
                <text x="400" y="270" fill="#000" fontSize="12">Item 5</text>
                <polyline className="chart-line series-1" points="80,250 160,152 240,200 320,102 400,0" />
                <polyline className="chart-line series-2" points="80,180 160,110 240,150 320,50 400,30" />
                <polyline className="chart-line series-3" points="80,130 160,250 240,50 320,120 400,80" />
              </svg>
            </div>
          </div>
        </section>

        {/* Slide 3: Business Model */}
        <section className="slide" id="slide-3" style={{width:'100%'}}>
          <div className="business-model-content" id="bm">
            <div className="business-header">
              <h1>BUSINESS MODEL</h1>
              <p>At Raynx Systems, we operate through a dual-mode business model</p>
            </div>
            <div className="business-model-container">
              <div className="business-box">
                <div className="business-text">
                  <h3>Core IT Software</h3>
                  <p>
                    We build full-cycle web and mobile applications that are scalable, secure, and business-driven,
                    combining clean architecture with agile delivery to solve real-world problems efficiently and
                    effectively.
                  </p>
                </div>
                <div className="business-image-wrapper">
                  <img src="/Pictures/core_IT.png" alt="Team working on software" className="business-image" />
                  <div className="yellow-accent"></div>
                </div>
              </div>
              <div className="business-box" id="bb">
                <div className="business-text">
                  <h3 style={{marginTop:'-52px'}}>Freelance Partnerships</h3>
                  <p>
                    Offering skilled backend/frontend developers for on-demand projects. This model allows us to stay
                    lean, flexible, and client-focused.
                  </p>
                </div>
                <div className="business-image-wrapper">
                  <img src="/Pictures/businessmodel.png" alt="Freelancer collaborating" className="business-image" />
                  <div className="yellow-accent"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
