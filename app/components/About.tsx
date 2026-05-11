import { Target, Heart, Eye } from "lucide-react";
import imgbg from "@/public/Images/taller1.webp"

export default function About() {
  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Sobre Nosotros
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Más de 15 años brindando el mejor servicio automotriz en Cusco
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="rounded-lg h-80 flex items-center justify-center">
              <img className="object-cover w-full h-full p-2 border border-gray-600 rounded-3xl" src={imgbg.src} alt="Taller Image" />
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-gray-600 leading-relaxed">
              En AutoCare Cusco, nos enorgullece ser el taller mecánico de
              confianza en la ciudad imperial por más de 15 años. Nuestro
              compromiso es ofrecer servicios de reparación y mantenimiento
              automotriz de la más alta calidad.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Contamos con un equipo de mecánicos altamente calificados y
              tecnología de última generación para diagnosticar y reparar
              cualquier problema que pueda presentar tu vehículo.
            </p>

            <div className="grid gap-4 pt-4">
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                  <Target className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">
                    Nuestra Misión
                  </h3>
                  <p className="text-gray-600">
                    Brindar servicios automotrices de excelencia con honestidad
                    y transparencia.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                  <Eye className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">
                    Nuestra Visión
                  </h3>
                  <p className="text-gray-600">
                    Ser el taller mecánico líder y más confiable del Cusco.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                  <Heart className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">
                    Nuestros Valores
                  </h3>
                  <p className="text-gray-600">
                    Honestidad, calidad, puntualidad y servicio al cliente.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
