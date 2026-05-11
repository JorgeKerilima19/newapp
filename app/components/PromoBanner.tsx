import { Gift } from "lucide-react";

export default function PromoBanner() {
  return (
    <section className="py-12 bg-linear-to-r from-orange-500 to-red-500 text-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <Gift className="h-8 w-8 text-red-400" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-1">¡Oferta Especial!</h3>
              <p className="text-white text-opacity-90">
                20% de descuento en mantenimiento preventivo y cambio de aceite
              </p>
            </div>
          </div>
          <a
            href="#contacto"
            className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap"
          >
            Aprovechar Oferta
          </a>
        </div>
      </div>
    </section>
  );
}
