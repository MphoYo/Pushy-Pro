import React from "react";

export default function Lookbook() {
  // ✅ image paths (must match file names)
  const looks = [
    "/images/look1.jpg",
    "/images/look2.jpg",
    "/images/look3.jpg",
    "/images/look4.jpg",
    "/images/look5.jpg",
    "/images/look6.jpg",
  ];

  return (
    <section className="pt-10 px-6">
      <h2 className="text-3xl font-bold text-center mb-6">Lookbook</h2>
      <p className="text-center text-gray-600 mb-10">
        Explore our latest creations and timeless designs — each crafted to
        perfection for every occasion.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {looks.map((src, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition"
          >
            <img
              src={src}
              alt={`Look ${index + 1}`}
              className="w-full h-[400px] object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = "/images/placeholder.jpg";
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
