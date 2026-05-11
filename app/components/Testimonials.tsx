"use client";
import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Carlos Mendoza",
    location: "Cusco",
    rating: 5,
    text: "Excelente servicio, repararon mi auto rápidamente y a un precio justo. Muy profesionales, los recomiendo totalmente.",
    car: "Toyota Hilux 2020",
  },
  {
    id: 2,
    name: "María González",
    location: "Sacsayhuamán",
    rating: 5,
    text: "El mejor taller mecánico de Cusco. Me diagnosticaron un problema que otros no pudieron encontrar. Muy agradecida.",
    car: "Hyundai Tucson 2019",
  },
  {
    id: 3,
    name: "Juan Pérez",
    location: "San Blas",
    rating: 5,
    text: "Atención rápida y eficiente. Me explicaron todo el proceso y los costos antes de empezar. Volveré sin duda.",
    car: "Kia Sportage 2021",
  },
  {
    id: 4,
    name: "Ana Flores",
    location: "Wanchaq",
    rating: 4,
    text: "Muy contenta con el servicio de cambio de aceite y revisión general. Personal muy amable y atento.",
    car: "Chevrolet Spark 2022",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  return (
    <section id="testimonios" className="py-20 bg-blue-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Lo Que Dicen Nuestros Clientes
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            La satisfacción de nuestros clientes es nuestro mejor respaldo
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            {/* Rating Stars */}
            <div className="flex justify-center mb-4">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 text-yellow-400 fill-current"
                />
              ))}
            </div>

            <p className="text-gray-700 text-lg md:text-xl text-center mb-6 italic">
              &quot;{testimonials[currentIndex].text}&quot;
            </p>

            <div className="text-center mb-2">
              <h4 className="font-semibold text-gray-800 text-lg">
                {testimonials[currentIndex].name}
              </h4>
              <p className="text-gray-500">
                {testimonials[currentIndex].location}
              </p>
              <p className="text-sm text-blue-600 mt-1">
                {testimonials[currentIndex].car}
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              <ChevronLeft className="h-6 w-6 text-gray-600" />
            </button>
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              <ChevronRight className="h-6 w-6 text-gray-600" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentIndex ? "w-8 bg-blue-600" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
