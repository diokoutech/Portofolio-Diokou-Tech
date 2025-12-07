import { useState } from 'react'
import SectionHeader from './SectionHeader'
import Button from './Button'
import ServiceCard from './ServiceCard'
import Skills from './Skills'

const About = () => {
  return (
    <section id="about" className="relative bg-white min-h-[3017px] py-[142px] px-0">
      <div className="max-w-[1920px] mx-auto">
        {/* Section Header */}
        <div className="flex justify-center mb-[89px]">
          <SectionHeader title="ABOUT ME" />
        </div>

        {/* Separator */}
        <div className="flex justify-center mb-[89px]">
          <div className="w-[170px] h-[12px] bg-black"></div>
        </div>

        {/* Description */}
        <p className="text-center font-open-sans text-[15px] text-[#050505] leading-[1.387] max-w-[763px] mx-auto mb-[67px]">
          Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem varius finibus. Sed ornare sit amet lorem sed viverra. In vel urna quis libero viverra facilisis ut ac est.
        </p>

        {/* Button */}
        <div className="flex justify-center mb-[85px]">
          <Button variant="secondary">
            EXPLORE
          </Button>
        </div>

        {/* Separator */}
        <div className="flex justify-center mb-[89px]">
          <div className="w-[170px] h-[12px] bg-black"></div>
        </div>

        {/* Services */}
        <div className="max-w-[1066px] mx-auto mb-[89px] px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              title="DESIGN"
              description="I can design the site based on your needs and suggestions. I can also design the site from scratch and consult you during the job."
            />
            <ServiceCard
              title="DEVELOPMENT"
              description="I can design the site based on your needs and suggestions. I can also design the site from scratch and consult you during the job."
            />
            <ServiceCard
              title="MAINTENANCE"
              description="I can design the site based on your needs and suggestions. I can also design the site from scratch and consult you during the job."
              className="md:col-start-2 lg:col-start-3"
            />
          </div>
        </div>

        {/* Separator */}
        <div className="flex justify-center mb-[89px]">
          <div className="w-[170px] h-[12px] bg-black"></div>
        </div>

        {/* Skills Section */}
        <div className="max-w-[1004px] mx-auto">
          <div className="flex justify-center mb-[89px]">
            <SectionHeader title="SKILLS" />
          </div>
          <Skills />
        </div>
      </div>
    </section>
  )
}

export default About

