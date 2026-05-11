import bgimg from "@/public/Images/taller.webp"
export default function Hero() {
  return (
    <section
      id="inicio"
      className="pt-16 bg-linear-to-r from-blue-600 to-blue-800 text-white"
    >
      <div className="container-custom py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Taller Mecánico Profesional en Cusco
            </h1>
            <p className="text-lg md:text-xl text-blue-100">
              Mecánicos expertos, repuestos de calidad y servicio excepcional a
              precios justos. Tu auto merece el mejor cuidado.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contacto"
                className="btn-primary bg-white text-blue-600 hover:bg-gray-100 text-center"
              >
                Agendar Cita
              </a>
              <a
                href="#servicios"
                className="btn-secondary bg-blue-700 text-white hover:bg-blue-800"
              >
                Nuestros Servicios
              </a>
            </div>
            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-2xl font-bold">15+</div>
                <div className="text-blue-100">Años de Experiencia</div>
              </div>
              <div>
                <div className="text-2xl font-bold">5000+</div>
                <div className="text-blue-100">Autos Reparados</div>
              </div>
              <div>
                <div className="text-2xl font-bold">100%</div>
                <div className="text-blue-100">Satisfacción</div>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="bg-white rounded-lg p-4 shadow-xl">
              <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                <img className="h-full object-cover w-full" src={bgimg.src} alt="Taller Image" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
