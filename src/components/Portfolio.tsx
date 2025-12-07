import { useState } from 'react'
import SectionHeader from './SectionHeader'
import ProjectCard from './ProjectCard'
import { FilterType, Project } from '../types'

const projects: Project[] = [
  {
    id: '1',
    title: 'eatsome.',
    description: 'Restaurant browsing in React.js (Using Yelp API)',
    image: '',
    tags: ['React', 'Yelp API'],
    type: 'both',
    demoUrl: '#',
  },
  {
    id: '2',
    title: 'Project 2',
    description: 'Description du projet 2',
    image: '',
    tags: ['React', 'TypeScript'],
    type: 'coded',
  },
  {
    id: '3',
    title: 'Project 3',
    description: 'Description du projet 3',
    image: '',
    tags: ['Design', 'Figma'],
    type: 'designed',
  },
]

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all')

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.type === activeFilter || (activeFilter === 'coded' && p.type === 'both') || (activeFilter === 'designed' && p.type === 'both'))

  return (
    <section id="portfolio" className="relative bg-primary-dark min-h-[1305px]">
      {/* Section Header with Image */}
      <div className="relative h-[321px] w-full">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black">
          {/* Image placeholder - remplacez par votre image de fond */}
        </div>
        <div className="absolute inset-0 bg-black/32"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative border-8 border-black px-8 py-4">
            <h2 className="font-montserrat font-bold text-[30px] text-black tracking-[13.0614px] relative z-10">
              PORTFOLIO
            </h2>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="max-w-[587px] mx-auto pt-[32px] pb-[32px]">
        <div className="flex items-center justify-center gap-0 border-b border-gray-filter">
          {(['all', 'coded', 'designed'] as FilterType[]).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`
                relative h-[48px] px-[74.5px] flex items-center justify-center
                font-montserrat font-semibold text-[14px] uppercase
                transition-all duration-300
                ${activeFilter === filter ? 'text-white-off' : 'text-gray-filter'}
                ${activeFilter === filter ? 'border-b-2 border-white-off' : ''}
              `}
            >
              {filter === 'all' ? 'ALL' : filter === 'coded' ? 'CODED' : 'DESIGNED'}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-[1920px] mx-auto px-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              isFeatured={index === 0}
            />
          ))}
        </div>
      </div>

      {/* Footer Text */}
      <div className="text-center py-16">
        <p className="font-montserrat font-semibold text-[20px] text-white-off">
          And many more to come!
        </p>
      </div>
    </section>
  )
}

export default Portfolio

