import { useState, useContext } from "react"
import products from "../data"
import { CartContext } from "../context/CartContext"
import Hero from "../components/Hero"

export default function Home() {
  const { addToCart } = useContext(CartContext)
  const [selectedCategory, setSelectedCategory] = useState(null)

  // Data kategori (gambar + deskripsi)
  const categories = [
    {
      name: "Sepatu",
      image: "https://picsum.photos/1200/600?random=11",
      description: "Temukan sepatu trendy untuk segala aktivitas."
    },
    {
      name: "Tas",
      image: "https://picsum.photos/1200/600?random=12",
      description: "Tas stylish untuk gaya kasual hingga formal."
    },
    {
      name: "Jam Tangan",
      image: "https://picsum.photos/1200/600?random=13",
      description: "Jam elegan untuk menunjang penampilanmu."
    },
    {
      name: "Topi",
      image: "https://picsum.photos/1200/600?random=14",
      description: "Topi keren untuk tampilan lebih percaya diri."
    },
    {
      name: "Headphone",
      image: "https://picsum.photos/1200/600?random=15",
      description: "Nikmati musik dengan kualitas suara terbaik."
    },
    {
      name: "Baju",
      image: "https://picsum.photos/1200/600?random=16",
      description: "Koleksi pakaian nyaman dan fashionable."
    },
    {
      name: "Aksesori",
      image: "https://picsum.photos/1200/600?random=17",
      description: "Lengkapi gayamu dengan aksesori menarik."
    }
  ]

  const filteredProducts = selectedCategory
    ? products.filter(p => p.category === selectedCategory)
    : []

  return (
    <div className="p-6">

      {/* ============================= */}
      {/* HERO + KATEGORI AWAL */}
      {/* ============================= */}

      {!selectedCategory && (
        <>
          <Hero
            categories={categories}
            onSelectCategory={setSelectedCategory}
          />

          <h1 className="text-3xl font-bold mb-8 text-center">
            Jelajahi Kategori
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {categories.map(cat => (
              <div
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className="cursor-pointer bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-2xl transition overflow-hidden group"
              >
                <div className="overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-4">
                  <h2 className="text-xl font-bold mb-2">
                    {cat.name}
                  </h2>

                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {cat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ============================= */}
      {/* PRODUK DALAM KATEGORI */}
      {/* ============================= */}

      {selectedCategory && (
        <>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">
              Kategori: {selectedCategory}
            </h2>

            <button
              onClick={() => setSelectedCategory(null)}
              className="text-blue-600 font-semibold hover:underline"
            >
              ← Kembali ke Kategori
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredProducts.map(product => (
              <div
                key={product.id}
                className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow hover:shadow-lg transition"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 object-cover mb-3"
                />

                <h3 className="font-semibold text-sm mb-1">
                  {product.name}
                </h3>

                <p className="text-orange-600 font-bold mb-3">
                  Rp {product.price.toLocaleString()}
                </p>

                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition"
                >
                  Tambah ke Keranjang
                </button>
              </div>
            ))}
          </div>
        </>
      )}

    </div>
  )
}