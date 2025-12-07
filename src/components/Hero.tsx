const Hero = () => {
  return (
    <section className="relative bg-gray-light min-h-[1022px] w-full overflow-hidden">
      <div className="max-w-[1920px] mx-auto relative h-[1022px]">
        {/* Logo */}
        <div className="absolute left-[5%] top-[72px] w-[60px] h-[50px] z-10">
          {/* Logo placeholder - remplacez par votre logo */}
          <div className="w-full h-full bg-primary-black opacity-20"></div>
        </div>

        {/* Navigation */}
        <div className="absolute right-[5%] top-[65px] flex items-center gap-0 z-10">
          <a href="#about" className="px-8 h-[46px] flex items-center font-montserrat font-bold text-[17px] text-white hover:opacity-80 transition-opacity">
            About me
          </a>
          <a href="#skills" className="px-8 h-[46px] flex items-center font-montserrat font-bold text-[17px] text-white hover:opacity-80 transition-opacity">
            Skills
          </a>
          <a href="#portfolio" className="px-8 h-[46px] flex items-center font-montserrat font-bold text-[17px] text-white hover:opacity-80 transition-opacity">
            Portfolio
          </a>
          <a href="#contact" className="px-8 h-[46px] flex items-center font-montserrat font-bold text-[15px] text-black bg-white rounded-[30px] border-4 border-white hover:bg-gray-100 transition-colors">
            CONTACT ME
          </a>
        </div>

        {/* Contenu principal */}
        <div className="absolute left-[18%] top-[409px] flex flex-col z-10">
          <h2 className="font-raleway font-bold text-[40px] text-black mb-4">
            Hi, I am
          </h2>
          <h1 className="font-raleway font-bold text-[80px] text-black mb-4 leading-tight">
            Tomasz Gajda
          </h1>
          <p className="font-raleway font-extrabold text-[25px] text-gray-text">
            Front-end Developer / UI Designer
          </p>
        </div>

        {/* Image de profil */}
        <div className="absolute right-[14%] top-[145px] w-[783px] h-[877px] z-10">
          <div className="w-full h-full bg-gray-medium rounded-lg overflow-hidden">
            {/* Placeholder pour l'image - remplacez par votre image */}
            <img 
              src="https://via.placeholder.com/783x877" 
              alt="Tomasz Gajda" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Note sur l'image */}
        <p className="absolute right-[31%] bottom-[66px] font-roboto text-[15px] text-black text-justify w-[136px] z-10">
          this is not my photo, but I dearly hope to get one just like this
        </p>

        {/* Réseaux sociaux */}
        <div className="absolute left-[14%] bottom-[240px] flex items-center gap-4 z-10">
          <a href="#" className="w-[61px] h-[56px] bg-gray-medium shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] rounded flex items-center justify-center hover:bg-gray-500 transition-colors">
            {/* Icon placeholder */}
          </a>
          <a href="#" className="w-[61px] h-[56px] bg-gray-medium shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] rounded flex items-center justify-center hover:bg-gray-500 transition-colors">
            {/* Icon placeholder */}
          </a>
          <a href="#" className="w-[61px] h-[56px] bg-gray-medium shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] rounded flex items-center justify-center hover:bg-gray-500 transition-colors">
            {/* Icon placeholder */}
          </a>
        </div>

        {/* Élément décoratif */}
        <div className="absolute right-[-10%] top-[-192px] w-[2007px] h-[1657px] opacity-20 pointer-events-none">
          <div className="w-full h-full bg-gray-medium transform rotate-[9.667deg]"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero

