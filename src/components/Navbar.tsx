import { useState } from 'react'

interface NavbarProps {
  isScrolled: boolean
}

const Navbar = ({ isScrolled }: NavbarProps) => {
  const [activeSection, setActiveSection] = useState('')

  const navItems = [
    { id: 'about', label: 'About me', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
    { id: 'contact', label: 'CONTACT ME', href: '#contact', isButton: true },
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-primary-black h-[66px]' : 'bg-transparent h-[111px]'
      }`}
    >
      <div className="max-w-[1920px] mx-auto px-4 h-full flex items-center justify-end">
        <div className="flex items-center gap-0">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                scrollToSection(item.href)
                setActiveSection(item.id)
              }}
              className={`
                relative h-[46px] px-8 flex items-center justify-center
                font-montserrat font-bold text-[17px] text-white
                transition-all duration-300
                ${item.isButton ? 'bg-white text-black rounded-[30px] border-4 border-white' : ''}
                ${activeSection === item.id && !item.isButton ? 'text-white' : ''}
                hover:text-white
              `}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar

