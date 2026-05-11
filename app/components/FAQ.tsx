"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "¿Cuánto tiempo toma una reparación general?",
    answer:
      "El tiempo varía según el tipo de reparación. Las revisiones generales toman aproximadamente 1-2 horas, mientras que reparaciones mayores pueden tomar de 1 a 3 días. Te daremos un tiempo estimado preciso después del diagnóstico inicial.",
  },
  {
    question: "¿Ofrecen garantía en sus reparaciones?",
    answer:
      "Sí, todas nuestras reparaciones tienen garantía de 6 meses o 10,000 kilómetros, lo que ocurra primero. Los repuestos nuevos también tienen garantía del fabricante.",
  },
  {
    question: "¿Necesito agendar una cita?",
    answer:
      "Recomendamos agendar una cita para evitar esperas, pero también atendemos emergencias sin cita previa según disponibilidad.",
  },
  {
    question: "¿Trabajan con seguros?",
    answer:
      "Sí, trabajamos con los principales seguros del Perú. Contáctanos para verificar si tu seguro está cubierto.",
  },
  {
    question: "¿Realizan diagnóstico gratuito?",
    answer:
      "Ofrecemos diagnóstico básico gratuito. Para diagnósticos computarizados completos, hay un costo que se descuenta si realizas la reparación con nosotros.",
  },
  {
    question: "¿Tienen servicio de tow truck?",
    answer:
      "Sí, contamos con servicio de grúa 24/7 para emergencias en toda la ciudad de Cusco y alrededores.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Preguntas Frecuentes
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Resolvemos tus dudas sobre nuestros servicios
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors flex justify-between items-center"
              >
                <span className="font-semibold text-gray-800">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 text-gray-600 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-6 py-4 bg-white">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
