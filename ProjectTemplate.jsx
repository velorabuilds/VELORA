import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import ProjectSlider from '../components/ProjectSlider'
import Lightbox from '../components/Lightbox'

export default function ProjectTemplate({ title, sub, heroImg, overview, challenge, solution, results, gallery = [] }){
  const [open, setOpen] = useState(false)
  const [idx, setIdx] = useState(0)
  const openAt = (i)=>{ setIdx(i); setOpen(true) }
  const prev = ()=> setIdx((i)=> (i-1+gallery.length)%gallery.length)
  const next = ()=> setIdx((i)=> (i+1)%gallery.length)

  return (
    <main>
      <section className="section hero" style={{paddingTop:60}}>
        <div className="container grid hero-grid">
          <div>
            <div className="wordmark large">V E L O R A</div>
            <h1 className="h1">{title}</h1>
            <p className="muted">{sub}</p>
            <div className="cta-row" style={{marginTop:20}}>
              <Link to="/#contact" className="btn btn-accent">Get a Similar Site</Link>
              <Link to="/" className="btn btn-ghost">Back to Velora</Link>
            </div>
          </div>
          <div>
            <img src={heroImg} alt={title} style={{width:'100%', borderRadius:12, border:'1px solid var(--line)'}} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <h2 className="h2">Overview</h2>
          <p className="muted">{overview}</p>

          <h3 className="h3" style={{marginTop:20}}>Challenge</h3>
          <p className="muted">{challenge}</p>

          <h3 className="h3" style={{marginTop:20}}>Solution</h3>
          <p className="muted">{solution}</p>

          {results && <>
            <h3 className="h3" style={{marginTop:20}}>Results</h3>
            <p className="muted">{results}</p>
          </>}

          <h3 className="h3" style={{marginTop:26}}>Gallery</h3>
          <div style={{marginTop:12}}>
            <ProjectSlider images={gallery} onOpen={(i)=> openAt(i)} />
          </div>

          <div style={{marginTop:28, textAlign:'center'}}>
            <Link to="/#contact" className="btn btn-accent">Get a Homepage Mockup</Link>
          </div>
        </div>
      </section>

      <Lightbox open={open} src={gallery[idx]} onClose={()=>setOpen(false)} onPrev={prev} onNext={next} />

    </main>
  )
}
