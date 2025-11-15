import React from 'react'
import ProjectTemplate from './ProjectTemplate'

export default function Page(){
  return <ProjectTemplate
    title="The Brew Chamber"
    sub="Modern caf\u00e9 & bakery \u2014 warm tones, minimalist layout."
    heroImg="/images/brew-chamber.jpg"
    overview=["A local caf\u00e9 needed a clean online presence to showcase their menu, opening hours, and table reservations. The target audience: nearby office workers and weekend visitors."]
    challenge="No site, no online menu, and frequent phone-based reservations leading to missed leads."
    solution="We designed a one-page site with prominent menu cards, reservation CTA, location map, and an Instagram feed section to boost social proof."
    results="Client reported smoother reservation flow and an uptick in weekend walk-ins after sharing the new site on social channels."
    gallery=['"/images/brew-chamber.jpg"']
  />
}
