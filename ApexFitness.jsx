import React from 'react'
import ProjectTemplate from './ProjectTemplate'

export default function Page(){
  return <ProjectTemplate
    title="Apex Fitness Studio"
    sub="High-energy landing page for classes and bookings."
    heroImg="/images/apex-fitness-1.jpg"
    overview=["A boutique gym wanting to increase trial signups and class bookings with a high-conversion landing page."]
    challenge="Poor conversion from social ads and no clear schedule or trainer info on site."
    solution="Bold hero, class timetable, trainer profiles, and clear CTA for trial signups. Added structured pricing & social proof."
    results="Higher trial conversion from ads and clearer user journey to book classes."
    gallery=['"/images/apex-fitness-1.jpg"']
  />
}
