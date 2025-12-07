interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  className?: string
}

const Button = ({ children, onClick, variant = 'primary', className = '' }: ButtonProps) => {
  const baseStyles = 'relative h-[32px] px-[69.5px] flex items-center justify-center font-montserrat font-semibold text-[15px] transition-all duration-300'
  
  const variants = {
    primary: 'text-white',
    secondary: 'text-black',
  }

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      <div className="absolute left-0 top-0 h-full w-0 flex items-center justify-center">
        <div className="h-full w-[32px] border-l border-current"></div>
      </div>
      <span>{children}</span>
      <div className="absolute right-0 top-0 h-full w-0 flex items-center justify-center">
        <div className="h-full w-[32px] border-r border-current"></div>
      </div>
    </button>
  )
}

export default Button

