import React from 'react'
import ProjectTemplate from './ProjectTemplate'

export default function Page(){
  return <ProjectTemplate
    title="SmileWorks Dental"
    sub="Clean clinic website focusing on trust & appointments."
    heroImg="/images/smileworks-dental.jpg"
    overview=["Family dental clinic wanting more direct appointment bookings and clearer services pages."]
    challenge="Outdated site, confusing navigation, and low appointment requests."
    solution="Clear service pages, online booking link, insurance & pricing overview, and trust badges."
    results="Better online bookings and fewer calls for pricing queries."
    gallery=['"/images/smileworks-dental.jpg"']
  />
}
