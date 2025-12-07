interface SectionHeaderProps {
  title: string
  className?: string
  variant?: 'default' | 'with-image'
  imageUrl?: string
}

const SectionHeader = ({ title, className = '', variant = 'default', imageUrl }: SectionHeaderProps) => {
  if (variant === 'with-image' && imageUrl) {
    return (
      <div className={`relative h-[321px] w-full ${className}`}>
        <div className="absolute inset-0">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/32"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="absolute inset-0 border-8 border-black"></div>
            <h2 className="relative font-montserrat font-bold text-[30px] text-black tracking-[13.0614px] px-8 py-4">
              {title}
            </h2>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`flex flex-col ${className.includes('justify-start') ? 'items-start' : 'items-center'} ${className}`}>
      <div className="relative border-8 border-black h-[107px] flex items-center justify-center px-8">
        <h2 className="font-montserrat font-bold text-[30px] text-black tracking-[10.6614px]">
          {title}
        </h2>
      </div>
    </div>
  )
}

export default SectionHeader

