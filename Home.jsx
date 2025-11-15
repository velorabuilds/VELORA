import React from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'

const Check = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="icon"><path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>)
const ArrowRight = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="icon"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>)

export default function Home(){
  return (
    <main className="scroll-snap">
      <section id="hero" className="section hero">
        <div className="container grid hero-grid">
          <div>
            <div className="wordmark large">V E L O R A</div>
            <h1 className="h1">Design that sells. Websites that work.</h1>
            <p className="muted">We build clean, modern websites for businesses that want to look professional and convert better. Mobile‑first, SEO‑ready, delivered fast.</p>
            <div className="cta-row">
              <a className="btn btn-accent" href="#contact">Get a Free Homepage Mockup <ArrowRight /></a>
              <a className="btn btn-ghost" href="#work">View Portfolio</a>
            </div>
            <div className="badges">
              <span><Check /> 2–4 day delivery</span>
              <span><Check /> Mobile‑first</span>
              <span><Check /> SEO‑ready</span>
            </div>
          </div>
          <div>
            <div className="mockup" />
            <div className="tiny muted">Replace this image with your best project screenshot.</div>
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <Reveal><h2 className="h2">What we do</h2></Reveal>
          <div className="cards">
            <div className="card"><h3 className="h3">Modern Business Sites</h3><p className="muted">Clean, credible, conversion‑focused websites for local businesses and startups.</p></div>
            <div className="card"><h3 className="h3">Landing Pages</h3><p className="muted">High‑converting pages for offers, launches, and ads.</p></div>
            <div className="card"><h3 className="h3">Branding Basics</h3><p className="muted">Typography, color, and a polished visual identity.</p></div>
            <div className="card"><h3 className="h3">SEO Foundations</h3><p className="muted">Fast, mobile‑first builds with on‑page SEO best practices.</p></div>
          </div>
        </div>
      </section>

      <section id="work" className="section section-alt">
        <div className="container">
          <Reveal><h2 className="h2">Selected work</h2></Reveal>
          <p className="muted">A few polished mock projects to showcase our style and approach.</p>
          <div className="grid projects" style={{marginTop:20}}>
            <Link to="/projects/brew-chamber" className="card-3d project" tabIndex={0}>
              <div className="card-inner">
                <div className="card-front">
                  <div className="project-image" style={{backgroundImage:'url(/images/brew-chamber.jpg)', backgroundSize:'cover'}} />
                  <div className="project-meta"><div>The Brew Chamber</div><div className="muted tiny">Café & Bakery</div></div>
                </div>
                <div className="card-back">
                  <div style={{textAlign:'center'}}><div className="h3">The Brew Chamber</div><div className="muted tiny">Café & Bakery</div><div style={{height:8}} /><a className="btn btn-accent" href="/projects/brew-chamber">View Case Study</a></div>
                </div>
              </div>
            </Link>

            <Link to="/projects/apex-fitness" className="card-3d project" tabIndex={0}>
              <div className="card-inner">
                <div className="card-front">
                  <div className="project-image" style={{backgroundImage:'url(/images/apex-fitness-1.jpg)', backgroundSize:'cover'}} />
                  <div className="project-meta"><div>Apex Fitness Studio</div><div className="muted tiny">Fitness Landing Page</div></div>
                </div>
                <div className="card-back">
                  <div style={{textAlign:'center'}}><div className="h3">Apex Fitness Studio</div><div className="muted tiny">Fitness Landing Page</div><div style={{height:8}} /><a className="btn btn-accent" href="/projects/apex-fitness">View Case Study</a></div>
                </div>
              </div>
            </Link>

            <Link to="/projects/luxora-interiors" className="card-3d project" tabIndex={0}>
              <div className="card-inner">
                <div className="card-front">
                  <div className="project-image" style={{backgroundImage:'url(/images/luxora-interiors.jpg)', backgroundSize:'cover'}} />
                  <div className="project-meta"><div>Luxora Interiors</div><div className="muted tiny">Interior Design Portfolio</div></div>
                </div>
                <div className="card-back">
                  <div style={{textAlign:'center'}}><div className="h3">Luxora Interiors</div><div className="muted tiny">Interior Design Portfolio</div><div style={{height:8}} /><a className="btn btn-accent" href="/projects/luxora-interiors">View Case Study</a></div>
                </div>
              </div>
            </Link>

            <Link to="/projects/smileworks-dental" className="card-3d project" tabIndex={0}>
              <div className="card-inner">
                <div className="card-front">
                  <div className="project-image" style={{backgroundImage:'url(/images/smileworks-dental.jpg)', backgroundSize:'cover'}} />
                  <div className="project-meta"><div>SmileWorks Dental</div><div className="muted tiny">Clinic Website</div></div>
                </div>
                <div className="card-back">
                  <div style={{textAlign:'center'}}><div className="h3">SmileWorks Dental</div><div className="muted tiny">Clinic Website</div><div style={{height:8}} /><a className="btn btn-accent" href="/projects/smileworks-dental">View Case Study</a></div>
                </div>
              </div>
            </Link>

            <Link to="/projects/nova-realty" className="card-3d project" tabIndex={0}>
              <div className="card-inner">
                <div className="card-front">
                  <div className="project-image" style={{backgroundImage:'url(/images/nova-realty.jpg)', backgroundSize:'cover'}} />
                  <div className="project-meta"><div>Nova Realty</div><div className="muted tiny">Real Estate One‑Pager</div></div>
                </div>
                <div className="card-back">
                  <div style={{textAlign:'center'}}><div className="h3">Nova Realty</div><div className="muted tiny">Real Estate One‑Pager</div><div style={{height:8}} /><a className="btn btn-accent" href="/projects/nova-realty">View Case Study</a></div>
                </div>
              </div>
            </Link>

            <Link to="/projects/silk-ember" className="card-3d project" tabIndex={0}>
              <div className="card-inner">
                <div className="card-front">
                  <div className="project-image" style={{backgroundImage:'url(/images/silk-ember.jpg)', backgroundSize:'cover'}} />
                  <div className="project-meta"><div>Silk & Ember</div><div className="muted tiny">Boutique Clothing</div></div>
                </div>
                <div className="card-back">
                  <div style={{textAlign:'center'}}><div className="h3">Silk & Ember</div><div className="muted tiny">Boutique Clothing</div><div style={{height:8}} /><a className="btn btn-accent" href="/projects/silk-ember">View Case Study</a></div>
                </div>
              </div>
            </Link>

          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container grid two">
          <div>
            <h2 className="h2">Why Velora?</h2>
            <p className="muted">We combine minimal aesthetics with business‑first thinking. Every section, font, and pixel is designed to build trust and drive action. No fluff. Just websites that work.</p>
            <ul className="list">
              <li><Check /> Clean, timeless design</li>
              <li><Check /> Fast loading & mobile optimized</li>
              <li><Check /> 2–4 day delivery</li>
              <li><Check /> SEO‑ready foundations</li>
              <li><Check /> Easy to edit, no‑code stack</li>
            </ul>
          </div>
          <div className="panel">
            <h3 className="h3">Our simple process</h3>
            <ol className="steps">
              <li><b>1) Discovery —</b> a quick call or chat to align on goals.</li>
              <li><b>2) Free mockup —</b> we design your homepage concept.</li>
              <li><b>3) Build —</b> fast, clean implementation with no‑code tools.</li>
              <li><b>4) Launch —</b> connect domain, basic SEO, handoff & training.</li>
            </ol>
          </div>
        </div>
      </section>

      <section id="pricing" className="section section-alt">
        <div className="container">
          <h2 className="h2">Transparent pricing</h2>
          <p className="muted">Start simple. Upgrade when you need more. Custom quotes for complex projects.</p>
          <div className="cards three" style={{marginTop:20}}>
            <div className="card tier"><div className="tier-head"><div className="h3">Starter</div><div className="price">₹4,999</div></div><ul className="list muted"><li><Check /> 1‑page modern website</li><li><Check /> Mobile optimized</li><li><Check /> SEO‑ready</li><li><Check /> Delivery: 2 days</li></ul><a className="btn btn-accent full">Choose Starter</a></div>
            <div className="card tier tier-featured"><div className="tier-head"><div className="h3">Business</div><div className="price">₹9,999</div></div><ul className="list muted"><li><Check /> 3‑page website</li><li><Check /> Custom design</li><li><Check /> Brand colors & typography</li><li><Check /> Delivery: 3–4 days</li></ul><a className="btn btn-accent full">Choose Business</a></div>
            <div className="card tier"><div className="tier-head"><div className="h3">Premium</div><div className="price">₹19,999+</div></div><ul className="list muted"><li><Check /> Multi‑page site</li><li><Check /> Advanced features</li><li><Check /> Custom animations</li><li><Check /> Delivery: 5–7 days</li></ul><a className="btn btn-accent full">Choose Premium</a></div>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container narrow center">
          <h2 className="h2">Get a free website mockup</h2>
          <p className="muted">Tell us about your business and we’ll send a homepage concept within 24 hours.</p>
          <form className="form">
            <input placeholder="Name" />
            <input placeholder="Company" />
            <input placeholder="Email" type="email" />
            <input placeholder="Phone (optional)" />
            <textarea placeholder="Tell us what you need (industry, pages, vibe)" rows="5" />
            <button className="btn btn-accent full">Request Free Mockup <ArrowRight /></button>
          </form>
          <div className="tiny muted">Or reach us at <b>velorabuilds@gmail.com</b> • WhatsApp: <b>+91 8008558614</b></div>
        </div>
      </section>
    </main>
  )
}
