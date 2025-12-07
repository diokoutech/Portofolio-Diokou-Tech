const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-primary-dark h-[326px]">
      <div className="max-w-[1920px] mx-auto h-full flex flex-col items-center justify-center">
        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          className="flex flex-col items-center mb-8 group"
        >
          <div className="w-[15px] h-[15px] mb-2 transform rotate-90 group-hover:translate-y-[-4px] transition-all duration-300">
            {/* Double arrow icon placeholder */}
            <div className="w-full h-full border-2 border-white"></div>
          </div>
          <p className="font-montserrat font-bold text-[15px] text-white tracking-[2.7807px]">
            BACK TO TOP
          </p>
        </button>

        {/* Social Icons */}
        <div className="flex items-center gap-8 mb-8">
          <a href="#" className="w-[30px] h-[30px] bg-white/20 rounded hover:bg-white/40 transition-all duration-300">
            {/* Social icon placeholder */}
          </a>
          <a href="#" className="w-[30px] h-[30px] bg-white/20 rounded hover:bg-white/40 transition-all duration-300">
            {/* Social icon placeholder */}
          </a>
          <a href="#" className="w-[30px] h-[30px] bg-white/20 rounded hover:bg-white/40 transition-all duration-300">
            {/* Social icon placeholder */}
          </a>
          <a href="#" className="w-[30px] h-[30px] bg-white/20 rounded hover:bg-white/40 transition-all duration-300">
            {/* Social icon placeholder */}
          </a>
        </div>

        {/* Copyright */}
        <p className="font-nunito text-[18px] text-white">
          <span className="font-bold">@2020 Tomasz Gajda </span>
          <span className="font-normal">All Rights Reserved.</span>
        </p>
      </div>
    </footer>
  )
}

export default Footer

