import Image from "next/image";
import content from "../content.json";
import { publicPath } from "@/lib/publicPath";
import PreguntasFrecuentes from "@/lib/PreguntasFrecuentes";
import GoldLine from "@/lib/GoldLine";
import AsphaltGrayLine from "@/lib/AsphaltGrayLine";


export default function Home() {
  
  return (
    <div className="min-h-screen">
      {/* Hero - Imagen principal */}
      <section id="inicio" className="relative w-full aspect-[2269/464] overflow-hidden">
        {content.hero.leftImage && (
          <Image
            src={publicPath(content.hero.leftImage)}
            alt="Mabrique"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        )}
      </section>


      
      {/* Menú de navegación */}
      <nav className="sticky top-0 z-50 w-full bg-[#0E1E2E]/95 backdrop-blur-sm border-y border-[#C59E46]/70 shadow-md">
        <div className="max-w-7xl mx-auto px-3 md:px-8">
          <div className="flex items-center justify-center gap-2 md:gap-6 py-3 overflow-x-auto">
            <a
              href="#section2"
              className="shrink-0 px-3 py-2 text-sm md:text-base text-[#D2BB81] hover:text-white transition-colors"
            >
              {content.section2.title}
            </a>

            <a
              href="#sectionHistory"
              className="shrink-0 px-3 py-2 text-sm md:text-base text-[#D2BB81] hover:text-white transition-colors"
            >
              {content.sectionHistory.title}
            </a>

            <a
              href="#section3"
              className="shrink-0 px-3 py-2 text-sm md:text-base text-[#D2BB81] hover:text-white transition-colors"
            >
              {content.section3.title}
            </a>

            <a
              href="#section4"
              className="shrink-0 px-3 py-2 text-sm md:text-base text-[#D2BB81] hover:text-white transition-colors"
            >
              {content.section4.title}
            </a>

            <a
              href="#preguntas"
              className="shrink-0 px-3 py-2 text-sm md:text-base text-[#D2BB81] hover:text-white transition-colors"
            >
              Preguntas frecuentes
            </a>

            {content.section5 && (
              <a
                href="#section5"
                className="shrink-0 px-3 py-2 text-sm md:text-base text-[#D2BB81] hover:text-white transition-colors"
              >
                Contactanos
              </a>
            )}
          </div>
        </div>
      </nav>
      

      {/* Section 2 */}
      <section id="section2" className="container mx-auto px-4 py-16 md:py-24 bg-[#F1F2EC]/90">
        <div className="max-w-4xl mx-auto text-left space-y-6">

          {/* Título con acacia a la izquierda */}
          <div className="flex items-center gap-3 md:gap-4">
            {content.decotarionImage.acaciaImage && (
              <div className="relative w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 shrink-0">
                <Image
                  src={publicPath(content.decotarionImage.acaciaImage)}
                  alt="Acacia"
                  fill
                  sizes="(max-width: 639px) 40px, (max-width: 767px) 56px, 80px"
                  className="object-contain"
                  priority
                />
              </div>
            )}

            <h2 className="text-2xl md:text-4xl font-serif text-[#1E5ABA] ">
              {content.section2.title}
            </h2>
          </div>

          {/* Subtítulo */}
          {content.section2.subtitle && (
            <h3 className="text-lg md:text-2xl font-Arial text-[#162128]">
              {content.section2.subtitle}
            </h3>
          )}

          {/* Descripción */}
          <p className="text-base md:text-lg text-gray-600 leading-relaxed font-Arial text-justify hyphens-auto">
            {content.section2.description}
          </p>

        </div>
      </section>


      <AsphaltGrayLine />

      {/* Section History */}
      <section id="sectionHistory" className="container mx-auto px-4 py-16 md:py-24 bg-[#F1F2EC]/90">
        <div className="max-w-4xl mx-auto text-left space-y-6">

          {/* Título con acacia a la izquierda */}
          <div className="flex items-center gap-3 md:gap-4">
            {content.decotarionImage.acaciaImage && (
              <div className="relative w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 shrink-0">
                <Image
                  src={publicPath(content.decotarionImage.acaciaImage)}
                  alt="Acacia"
                  fill
                  sizes="(max-width: 639px) 40px, (max-width: 767px) 56px, 80px"
                  className="object-contain"
                  priority
                />
              </div>
            )}
            
            <h2 className="text-2xl md:text-4xl font-serif text-[#1E5ABA]">
              {content.sectionHistory.title}
            </h2>
          </div>
          
          {content.sectionHistory.subtitle && (
            <h3 className="text-lg md:text-2xl font-Arial text-[#162128]">
              {content.sectionHistory.subtitle}
            </h3>
          )}
          
          <p className="text-base md:text-lg text-gray-600 leading-relaxed font-Arial text-justify hyphens-auto">
            {content.sectionHistory.description}
          </p>

          <a href={content.sectionHistory.link} className="shrink-0 px-3 py-2 text-sm md:text-base text-gray-500 hover:text-white transition-colors">
              {content.sectionHistory.linkText}
          </a>
        </div>
      </section>

      <AsphaltGrayLine />



      {/* Section 3 */}
      <section id="section3" className="container mx-auto px-4 py-16 md:py-24 bg-[#F1F2EC]/90">
        <div className="max-w-4xl mx-auto text-left space-y-6 mb-12">
          {/* Título con acacia a la izquierda */}
          <div className="flex items-center gap-3 md:gap-4">
            {content.decotarionImage.acaciaImage && (
              <div className="relative w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 shrink-0">
                <Image
                  src={publicPath(content.decotarionImage.acaciaImage)}
                  alt="Acacia"
                  fill
                  sizes="(max-width: 639px) 40px, (max-width: 767px) 56px, 80px"
                  className="object-contain"
                  priority
                />
              </div>
            )}
            
            <h2 className="text-2xl md:text-4xl font-serif text-[#1E5ABA]">
              {content.section3.title}
            </h2>
          </div>
          
          {content.section3.subtitle && (
            <h3 className="text-lg md:text-2xl font-Arial text-[#162128]">
              {content.section3.subtitle}
            </h3>
          )}
          <p className="text-base md:text-lg text-gray-600 leading-relaxed font-Arial">
            {content.section3.description}
          </p>
        </div>

       
        {/* Features - Tarjetas interactivas */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {content.features.map((feature, index) => (
            <div
              key={index}
              className="group relative min-h-64 overflow-hidden rounded-lg bg-white/90 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Imagen y título */}
              <div className="flex h-64 flex-col items-center justify-center gap-4 p-6 transition-opacity duration-300 group-hover:opacity-0">
                <div className="relative w-28 h-28 shrink-0">
                  <Image
                    src={publicPath(feature.image)}
                    alt={`${feature.title}`}
                    fill
                    className="object-contain"
                    priority={index === 0}
                  />
                </div>

                <h3 className="text-center text-xl md:text-2xl font-serif text-gray-900">
                  {feature.title}
                </h3>
              </div>

              {/* Contenido expandido al pasar el mouse */}
              <div className="absolute inset-0 flex flex-col items-center justify-center overflow-y-auto bg-[#0E1E2E] p-6 text-center opacity-0 scale-95 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100">
                <h3 className="mb-4 text-xl md:text-2xl font-serif text-[#D2BB81]">
                  {feature.title}
                </h3>

                <p className="text-sm md:text-base text-gray-200 leading-relaxed font-Arial">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}

        </div>
      </section>
      
      <AsphaltGrayLine />

      {/* Section 4 */}
      <section id="section4" className="container mx-auto px-4 py-16 md:py-24 bg-[#F1F2EC]/90">
        <div className="max-w-4xl mx-auto text-left space-y-6">

          {/* Título con acacia a la izquierda */}
          <div className="flex items-center gap-3 md:gap-4">
            {content.decotarionImage.acaciaImage && (
              <div className="relative w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 shrink-0">
                <Image
                  src={publicPath(content.decotarionImage.acaciaImage)}
                  alt="Acacia"
                  fill
                  sizes="(max-width: 639px) 40px, (max-width: 767px) 56px, 80px"
                  className="object-contain"
                  priority
                />
              </div>
            )}
            
            <h2 className="text-2xl md:text-4xl font-serif text-[#1E5ABA]">
              {content.section4.title}
            </h2>
          </div>
          
          {/* Lema - Tarjetas interactivas */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {content.lemas.map((lema, index) => (
            <div
              key={index}
              className="group relative min-h-64 overflow-hidden rounded-lg bg-white/90 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Imagen y título */}
              <div className="flex h-64 flex-col items-center justify-center gap-4 p-6 transition-opacity duration-300 group-hover:opacity-0">
                <div className="relative w-28 h-28 shrink-0">
                  <Image
                    src={publicPath(lema.image)}
                    alt={`${lema.title}`}
                    fill
                    className="object-contain"
                    priority={index === 0}
                  />
                </div>

                <h3 className="text-center text-xl md:text-2xl font-serif text-gray-900">
                  {lema.title}
                </h3>
              </div>

              {/* Contenido expandido al pasar el mouse */}
              <div className="absolute inset-0 flex flex-col items-center justify-center overflow-y-auto bg-[#0E1E2E] p-6 text-center opacity-0 scale-95 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100">
                <h3 className="mb-4 text-xl md:text-2xl font-serif text-[#D2BB81]">
                  {lema.title}
                </h3>

                <p className="text-sm md:text-base text-gray-200 leading-relaxed font-Arial">
                  {lema.description}
                </p>
              </div>
            </div>
          ))}

        </div>
        </div>
      </section>

      <AsphaltGrayLine />
      
      
      {/* Preguntas frecuentes */}
      <section
        id="preguntas"
        className="container mx-auto px-4 py-16 md:py-24 bg-[#F1F2EC]/90"
      >
        <div className="max-w-4xl mx-auto">

          {/* Título */}
          <div className="flex items-center gap-3 md:gap-4 mb-10">
            {content.decotarionImage.acaciaImage && (
              <div className="relative w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 shrink-0">
                <Image
                  src={publicPath(content.decotarionImage.acaciaImage)}
                  alt="Acacia"
                  fill
                  sizes="(max-width: 639px) 40px, (max-width: 767px) 56px, 80px"
                  className="object-contain"
                />
              </div>
            )}

            <div>
              <h2 className="text-2xl md:text-4xl font-serif text-[#1E5ABA]">
                {content.preguntasFrecuentes.title}
              </h2>
              <p className="mt-2 text-sm md:text-base text-gray-600 font-Arial">
                Encontrá respuestas a las consultas más habituales.
              </p>
            </div>
          </div>

          <PreguntasFrecuentes />

        </div>
      </section>

      <AsphaltGrayLine />

      {/* Section 5 */}
      {content.section5 && (
        <section
          id="section5"
          className="container mx-auto px-4 py-16 md:py-24 bg-[#F1F2EC]/90"
        >
          <div className="max-w-4xl mx-auto">

            {/* Contenido y botones */}
            <div className="flex flex-col md:flex-row md:items-stretch gap-8 md:gap-10">

              {/* Texto: conserva el estilo de las demás secciones */}
              <div className="flex-1 min-w-0 text-left space-y-6">

                {/* Título con acacia a la izquierda */}
                <div className="flex items-center gap-3 md:gap-4">
                  {content.decotarionImage.tarjetas && (
                    <div className="relative w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 shrink-0">
                      <Image
                        src={publicPath(content.decotarionImage.tarjetas)}
                        alt="contactanos"
                        fill
                        sizes="(max-width: 639px) 40px, (max-width: 767px) 56px, 80px"
                        className="object-contain"
                      />
                    </div>
                  )}

                  <h2 className="text-2xl md:text-4xl font-serif text-[#1E5ABA]">
                    {content.section5.title}
                  </h2>
                </div>

                {content.section5.subtitle && (
                  <h3 className="text-lg md:text-2xl font-Arial text-[#162128]">
                    {content.section5.subtitle}
                  </h3>
                )}

                <p className="text-base md:text-lg text-gray-600 leading-relaxed font-Arial text-justify hyphens-auto">
                  {content.section5.description}
                </p>
              </div>

              {/* Botones a la derecha */}
              <div className="w-full md:w-56 lg:w-64 shrink-0 flex flex-col justify-center gap-4">
                <a
                  href={content.cta.buttonWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full min-h-14 items-center justify-center px-5 py-3 text-base font-semibold text-white bg-[#0E1E2E] rounded-full hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl text-center"
                >
                  {content.cta.buttonTextWhatsapp}
                </a>

                <a
                  href={content.cta.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full min-h-14 items-center justify-center px-5 py-3 text-base font-semibold text-white bg-[#0E1E2E] rounded-full hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl text-center"
                >
                  {content.cta.buttonTextForm}
                </a>
              </div>

            </div>
          </div>
        </section>
      )}


      <AsphaltGrayLine />
         

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center text-gray-500">
        <p>&copy; 2026 (e.·. v.·.) Todos los derechos reservados 
          <a href="#inicio" className="shrink-0 px-3 py-2 text-sm md:text-base text-gray-500 hover:text-white transition-colors">
              Inicio
          </a>
        </p>
      </footer>
    </div>
  );
}
