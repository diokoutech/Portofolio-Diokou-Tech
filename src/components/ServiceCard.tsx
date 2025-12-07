interface ServiceCardProps {
  title: string
  description: string
  className?: string
}

const ServiceCard = ({ title, description, className = '' }: ServiceCardProps) => {
  return (
    <div className={`relative ${className}`}>
      {/* Icon placeholder */}
      <div className="absolute top-0 left-0 w-[80px] h-[70px] bg-black/10 mix-blend-luminosity opacity-10"></div>
      
      <div className="pt-[74px]">
        <h3 className="font-montserrat font-bold text-[22px] text-black tracking-[4.0784px] mb-4">
          {title}
        </h3>
        <p className="font-open-sans font-light text-[14px] text-black text-justify leading-normal">
          {description}
        </p>
      </div>
    </div>
  )
}

export default ServiceCard

