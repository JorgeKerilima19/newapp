"use client";
import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

const galleryImages = [
  {
    id: 1,
    title: "Reparación de Motor",
    category: "reparaciones",
    path: "/images/gallery/motor-repair.jpg", // Changed to lowercase 'images'
    description: "Reparación completa de motor para Toyota Hilux",
  },
  {
    id: 2,
    title: "Cambio de Aceite",
    category: "mantenimiento",
    path: "/images/gallery/oil-change.jpg", // Changed to lowercase 'images'
    description: "Servicio de cambio de aceite y filtros",
  },
  {
    id: 3,
    title: "Diagnóstico Computarizado",
    category: "diagnostico",
    path: "/images/gallery/diagnostic.jpg", // Changed to lowercase 'images'
    description: "Diagnóstico electrónico avanzado",
  },
  {
    id: 4,
    title: "Reparación de Frenos",
    category: "reparaciones",
    path: "/images/gallery/break-repair.webp", // Changed to lowercase 'images'
    description: "Mantenimiento y reparación del sistema de frenos",
  },
  {
    id: 5,
    title: "Alineamiento y Balanceo",
    category: "mantenimiento",
    path: "/images/gallery/alignment.jpg", // Changed to lowercase 'images'
    description: "Alineamiento y balanceo de ruedas",
  },
];

const categories = [
  { name: "Todos", value: "all" },
  { name: "Reparaciones", value: "reparaciones" },
  { name: "Mantenimiento", value: "mantenimiento" },
  { name: "Diagnóstico", value: "diagnostico" },
  { name: "Instalaciones", value: "instalaciones" },
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<
    (typeof galleryImages)[0] | null
  >(null);
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});

  const filteredImages =
    selectedCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  const handleImageError = (id: number) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="galeria" className="py-20 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Nuestro Trabajo
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Mira algunos de los trabajos que hemos realizado para nuestros
            clientes
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category.value
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              onClick={() => setSelectedImage(image)}
              className="group cursor-pointer"
            >
              <div className="relative bg-gray-300 rounded-lg overflow-hidden h-64">
                {!imageErrors[image.id] ? (
                  <Image
                    src={image.path}
                    alt={image.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    onError={() => handleImageError(image.id)}
                  />
                ) : (
                  // Fallback div when image fails to load
                  <div className="w-full h-full flex items-center justify-center bg-gray-200">
                    <div className="text-center">
                      <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <p className="mt-2 text-sm text-gray-500">
                        Imagen no disponible
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {image.title}
                      </p>
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                  <span className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0">
                    Ver más
                  </span>
                </div>
              </div>
              <p className="text-center mt-3 text-gray-700 font-medium">
                {image.title}
              </p>
            </div>
          ))}
        </div>

        {/* Lightbox Modal with Image Component */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            >
              <X className="h-8 w-8" />
            </button>

            <div
              className="max-w-5xl w-full max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="relative bg-gray-800 rounded-lg overflow-hidden"
                style={{ height: "70vh" }}
              >
                <Image
                  src={selectedImage.path}
                  alt={selectedImage.title}
                  fill
                  className="object-contain"
                  sizes="90vw"
                  priority
                  onError={(e) => {
                    // For lightbox fallback
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                    const parent = target.parentElement;
                    if (parent) {
                      const fallback = document.createElement("div");
                      fallback.className =
                        "w-full h-full flex items-center justify-center bg-gray-800";
                      fallback.innerHTML = `
                        <div class="text-center">
                          <svg class="mx-auto h-16 w-16 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <p class="mt-4 text-gray-400">Imagen no disponible</p>
                        </div>
                      `;
                      parent.appendChild(fallback);
                    }
                  }}
                />
              </div>

              <div className="bg-white rounded-b-lg p-4 mt-1">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {selectedImage.title}
                </h3>
                <p className="text-gray-600">{selectedImage.description}</p>
                <p className="text-sm text-blue-600 mt-2">
                  Categoría:{" "}
                  {
                    categories.find((c) => c.value === selectedImage.category)
                      ?.name
                  }
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}