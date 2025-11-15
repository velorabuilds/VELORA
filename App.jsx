import React from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Home from './pages/Home.jsx'
import BrewChamber from './projects/BrewChamber.jsx'
import ApexFitness from './projects/ApexFitness.jsx'
import Luxora from './projects/Luxora.jsx'
import Smileworks from './projects/Smileworks.jsx'
import NovaRealty from './projects/NovaRealty.jsx'
import SilkEmber from './projects/SilkEmber.jsx'

function Header(){
  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="wordmark"><Link to="/" style={{color:'inherit', textDecoration:'none'}}>V E L O R A</Link></div>
        <nav className="links">
          <Link to="/#services">Services</Link>
          <Link to="/#work">Work</Link>
          <Link to="/#pricing">Pricing</Link>
          <Link to="/#about">About</Link>
          <Link to="/#contact">Contact</Link>
        </nav>
        <Link className="btn btn-accent" to="/#contact">Get a Free Mockup</Link>
      </div>
      <div className="nav-line" />
    </header>
  )
}

function Footer(){
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="wordmark">V E L O R A</div>
        <div className="tiny muted">© 2025 Velora Studio • All rights reserved</div>
        <div className="links">
          <a href="#">Instagram</a>
          <a href="#">LinkedIn</a>
          <a href="#">X</a>
        </div>
      </div>
    </footer>
  )
}

export default function App(){
  const location = useLocation()
  return (
    <div>
      <Header />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path='/' element={<Home/>} />
          <Route path='/projects/brew-chamber' element={<BrewChamber/>} />
          <Route path='/projects/apex-fitness' element={<ApexFitness/>} />
          <Route path='/projects/luxora-interiors' element={<Luxora/>} />
          <Route path='/projects/smileworks-dental' element={<Smileworks/>} />
          <Route path='/projects/nova-realty' element={<NovaRealty/>} />
          <Route path='/projects/silk-ember' element={<SilkEmber/>} />
          <Route path='*' element={<Home/>} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  )
}
