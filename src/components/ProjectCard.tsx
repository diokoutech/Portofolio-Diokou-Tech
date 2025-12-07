import { Project } from '../types'

interface ProjectCardProps {
  project: Project
  isFeatured?: boolean
}

const ProjectCard = ({ project, isFeatured = false }: ProjectCardProps) => {
  if (isFeatured) {
    return (
      <div className="relative col-span-1 md:col-span-2 lg:col-span-3 h-[400px] group">
        <div className="absolute inset-0 bg-black/80">
          {/* Image placeholder */}
          <div className="w-full h-full bg-gray-600"></div>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10">
          <p className="font-montserrat font-semibold italic text-[10px] text-white tracking-[0.95px] mb-2">
            coded, designed
          </p>
          <h3 className="font-montserrat font-bold text-[25px] text-white tracking-[5.1345px] mb-4">
            {project.title}
          </h3>
          <p className="font-montserrat font-medium text-[10px] text-white tracking-[-0.15px] mb-6 max-w-[315px] text-center">
            {project.description}
          </p>
          <div className="flex items-center gap-4">
            <button className="relative h-[27px] px-[57px] flex items-center justify-center font-montserrat font-semibold text-[12px] text-white-off tracking-[1.14px] border border-white-off">
              <span>DEMO</span>
            </button>
            <button className="relative h-[27px] px-[57px] flex items-center justify-center font-montserrat font-semibold text-[12px] text-white-off tracking-[1.14px] border border-white-off">
              <span>MORE</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-[401px] group cursor-pointer overflow-hidden">
      <div className="w-full h-full bg-gray-600">
        {/* Image placeholder */}
      </div>
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
    </div>
  )
}

export default ProjectCard

