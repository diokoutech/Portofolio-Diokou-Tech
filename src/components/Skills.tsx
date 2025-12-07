import { Skill } from '../types'

const skills: Skill[] = [
  // Using Now
  { id: 'html', name: 'HTML5', category: 'using-now' },
  { id: 'css', name: 'CSS3', category: 'using-now' },
  { id: 'sass', name: 'SASS', category: 'using-now' },
  { id: 'js', name: 'JAVASCRIPT', category: 'using-now' },
  { id: 'react', name: 'REACT', category: 'using-now' },
  { id: 'bootstrap', name: 'BOOTSTRAP', category: 'using-now' },
  { id: 'git', name: 'GIT', category: 'using-now' },
  { id: 'figma', name: 'FIGMA', category: 'using-now' },
  
  // Learning
  { id: 'typescript', name: 'TYPESCRIPT', category: 'learning' },
  { id: 'nodejs', name: 'NODEJS', category: 'learning' },
  { id: 'mysql', name: 'MySQL', category: 'learning' },
  { id: 'mongodb', name: 'MONGODB', category: 'learning' },
  
  // Other Skills
  { id: 'english', name: 'ANGIELSKI C1/C2', category: 'other' },
  { id: 'spanish', name: 'HISZPAŃSKI B1/B2', category: 'other' },
  { id: 'cpp', name: 'C++', category: 'other' },
  { id: 'c', name: 'C', category: 'other' },
]

const Skills = () => {
  const usingNow = skills.filter(s => s.category === 'using-now')
  const learning = skills.filter(s => s.category === 'learning')
  const other = skills.filter(s => s.category === 'other')

  const SkillGrid = ({ skills, title }: { skills: Skill[], title: string }) => (
    <div className="mb-16">
      <h3 className="font-montserrat font-bold text-[30px] text-black tracking-[5.5614px] mb-8">
        {title}
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {skills.map((skill) => (
          <div key={skill.id} className="flex flex-col items-center">
            <div className="w-[100px] h-[100px] bg-gray-200 rounded mb-4 flex items-center justify-center">
              {/* Icon placeholder */}
              <div className="w-16 h-16 bg-black/20 rounded"></div>
            </div>
            <p className="font-montserrat text-[24px] text-black tracking-[3.2491px] text-center">
              {skill.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="px-[24px]">
      <SkillGrid skills={usingNow} title="USING NOW:" />
      <SkillGrid skills={learning} title="LEARNING:" />
      <SkillGrid skills={other} title="OTHER SKILLS:" />
    </div>
  )
}

export default Skills

