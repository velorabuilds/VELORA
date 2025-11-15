import React from 'react'
import ProjectTemplate from './ProjectTemplate'

export default function Page(){
  return <ProjectTemplate
    title="Luxora Interiors"
    sub="Luxury interior design portfolio with refined typography."
    heroImg="/images/luxora-interiors.jpg"
    overview=["Boutique interior studio needed an online portfolio to attract premium residential clients."]
    challenge="Unpolished portfolio and inconsistent photography made the studio look small."
    solution="We built a gallery-led site with case studies, hero imagery, and a discovery form for leads."
    results="Increased inquiry quality \u2014 clients reached out with clear project scopes and budgets."
    gallery=['"/images/luxora-interiors.jpg"']
  />
}
