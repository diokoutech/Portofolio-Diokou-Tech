import Button from './Button'
import SectionHeader from './SectionHeader'

const ITBerries = () => {
  return (
    <section id="itberries" className="relative bg-primary-darker min-h-[1878px] py-[49px] px-[5%]">
      <div className="max-w-[1920px] mx-auto relative">
        <div className="mb-[111px]">
          <SectionHeader
            title="IT BERRIES"
            className="justify-start"
          />
        </div>

        <p className="font-open-sans text-[15px] text-white text-justify leading-[1.387] mb-[26px] max-w-[1148px]">
          Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem varius finibus. Sed ornare sit amet lorem sed viverra. In vel urna quis libero viverra facilisis ut ac est. Morbi commodo, eros in dignissim tempus, lacus odio rutrum augue, in semper sem magna quis tellus. Etiam enim erat, suscipit eu semper a, dictum sit amet elit. Nunc egestas nisi eget enim gravida facilisis. Pellentesque laoreet varius turpis vel pharetra. Ut ante justo, consequat vitae elementum tempor, accumsan nec eros.
        </p>

        <Button variant="primary" className="mt-[26px]">
          READ MORE
        </Button>

        {/* Logo ITB décoratif */}
        <div className="absolute right-[3%] top-[-215px] w-[588px] h-[683px] opacity-50 pointer-events-none hidden lg:block">
          <div className="relative w-full h-full">
            <div className="absolute top-[94px] left-[222px] w-[240px] h-[245px] bg-white/20 rounded-full transform rotate-[49.155deg]"></div>
            <div className="absolute top-[73px] left-[108px] w-[135px] h-[175px] bg-white/20 rounded-full transform rotate-[355.582deg]"></div>
            <div className="absolute top-[0px] left-0 w-[504px] h-[494px] bg-white/30 transform rotate-[23.887deg]"></div>
            <div className="absolute top-[248px] left-[96px] font-varela text-[280px] text-black/20 transform rotate-[23.887deg] tracking-[3.7867px]">
              IT
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ITBerries

