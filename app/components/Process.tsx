import { ClipboardList, Search, Wrench, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "1. Agendar Cita",
    description:
      "Contáctanos y agenda una cita en el horario que mejor te convenga.",
  },
  {
    icon: Search,
    title: "2. Diagnóstico",
    description: "Realizamos un diagnóstico completo de tu vehículo.",
  },
  {
    icon: Wrench,
    title: "3. Reparación",
    description:
      "Ejecutamos las reparaciones necesarias con repuestos de calidad.",
  },
  {
    icon: CheckCircle,
    title: "4. Entrega",
    description:
      "Revisamos todo y entregamos tu auto en perfectas condiciones.",
  },
];

export default function Process() {
  return (
    <section id="proceso" className="py-20 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Nuestro Proceso de Trabajo
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Un proceso simple y transparente para que tengas tranquilidad
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="text-center relative">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-2/3 w-full h-0.5 bg-blue-200"></div>
                )}
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                  <Icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
