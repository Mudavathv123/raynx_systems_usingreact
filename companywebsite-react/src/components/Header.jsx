import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  // Close menu on route change
  useEffect(() => { setOpen(false) }, [location.pathname])

  return (
    <header className="main-header" style={{position:'sticky', top:0, background:'#f0eded', zIndex:1000, padding:'8px 16px'}}>
      <nav className="navbar">
        <div className="logo">
          <Link to="/" className="skip-link">
            <span className="logo-text">Raynx Systems</span>
            <img src="/Pictures/bluelogo.png" alt="Raynx Systems Logo" className="logo-image" />
          </Link>
        </div>
        <div
          id="menu-toggle"
          className="menu-toggle"
          role="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(v => !v)}
        >
          &#9776;
        </div>
        <ul className={`nav-links ${open ? 'show' : ''}`} id="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/products">Products</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/careers">Careers</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/blog">Blog</Link></li>
        </ul>
      </nav>
    </header>
  )
}
