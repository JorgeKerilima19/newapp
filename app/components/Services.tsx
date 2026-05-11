import {
  Wrench,
  Battery,
  Car,
  Gauge,
  Settings,
  LucideIcon,
} from "lucide-react";

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: Wrench,
    title: "Diagnóstico por Computadora",
    description:
      "Diagnóstico avanzado para identificar problemas del motor de forma rápida y precisa.",
  },
  {
    icon: Wrench,
    title: "Cambio de Aceite",
    description:
      "Cambios regulares de aceite para mantener tu motor funcionando sin problemas.",
  },
  {
    icon: Battery,
    title: "Reparación Eléctrica",
    description: "Diagnóstico y reparación completa del sistema eléctrico.",
  },
  {
    icon: Settings,
    title: "Servicio de Frenos",
    description:
      "Inspección, reparación y reemplazo de frenos para tu seguridad.",
  },
  {
    icon: Car,
    title: "Transmisión",
    description: "Reparación y mantenimiento experto de transmisiones.",
  },
  {
    icon: Gauge,
    title: "Aire Acondicionado",
    description:
      "Servicios de aire acondicionado y calefacción para tu comodidad.",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-20 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ofrecemos una amplia gama de servicios de reparación y mantenimiento
            automotriz para mantener tu vehículo en óptimas condiciones.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
