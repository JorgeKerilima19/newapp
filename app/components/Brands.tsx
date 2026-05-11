const brands = [
  "Toyota", "Hyundai", "Kia", "Chevrolet", 
  "Nissan", "Volkswagen", "Ford", "Mitsubishi"
];

export default function Brands() {
  return (
    <section className="py-12 bg-gray-50 border-t border-gray-200">
      <div className="container-custom">
        <div className="text-center mb-8">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Trabajamos con todas las marcas
          </h3>
          <p className="text-gray-500">
            Especialistas en todas las marcas y modelos
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="bg-white px-6 py-3 rounded-lg shadow-sm text-gray-700 font-medium"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}