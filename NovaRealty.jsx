import React from 'react'
import ProjectTemplate from './ProjectTemplate'

export default function Page(){
  return <ProjectTemplate
    title="Nova Realty"
    sub="Real estate landing page for listings & valuations."
    heroImg="/images/nova-realty.jpg"
    overview=["Real estate agent required a high-trust listing page to convert sellers and buyers."]
    challenge="No online listing previews and low lead capture."
    solution="Featured listings, search-friendly SEO titles, and a lead magnet: free home valuation form."
    results="More seller leads and quicker qualification calls for listings."
    gallery=['"/images/nova-realty.jpg"']
  />
}
