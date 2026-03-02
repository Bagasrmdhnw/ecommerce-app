import { useState, useEffect } from "react"

export default function Hero({ categories, onSelectCategory }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % categories.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [categories.length])

  const currentCategory = categories[current]

  return (
    <div className="relative w-full h-[400px] overflow-hidden mb-10">
      {/* 🔥 GAMBAR BISA DIKLIK */}
      <div
        onClick={() => onSelectCategory(currentCategory.name)}
        className="cursor-pointer"
      >
        <img
          src={currentCategory.image}
          alt={currentCategory.name}
          className="w-full h-full object-cover transition duration-700 hover:scale-105"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white text-center px-4 pointer-events-none">
        <h1 className="text-4xl font-bold mb-4">
          {currentCategory.name}
        </h1>

        <p className="max-w-xl text-lg">
          {currentCategory.description}
        </p>

      </div>
      {/* Indicator dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {categories.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full ${
              index === current ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
    
  )
}
