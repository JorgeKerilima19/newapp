import { Shield, Clock, Award, Users, MapPin, LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Shield,
    title: "Mecánicos Certificados",
    description: "Nuestro equipo está altamente capacitado y certificado.",
  },
  {
    icon: Clock,
    title: "Servicio Rápido",
    description: "Tiempos de entrega rápidos sin comprometer la calidad.",
  },
  {
    icon: Award,
    title: "Repuestos de Calidad",
    description: "Usamos solo repuestos y equipos de primera calidad.",
  },
  {
    icon: Users,
    title: "Primero el Cliente",
    description: "Tu satisfacción es nuestra prioridad número uno.",
  },
  {
    icon: MapPin,
    title: "Ubicados en Cusco",
    description: "Fácil acceso para todos los clientes en la ciudad imperial.",
  },
];

export default function WhyUs() {
  return (
    <section id="porque" className="py-20">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            ¿Por Qué Elegirnos?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Estamos comprometidos a proporcionar servicios de reparación
            automotriz de la más alta calidad con transparencia e integridad.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-100 transition-colors duration-300">
                  <Icon className="h-10 w-10 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
