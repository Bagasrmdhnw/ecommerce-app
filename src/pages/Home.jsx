import { useState } from "react"
import products from "../data"
import ProductCard from "../components/ProductCard"
import Footer from "../components/Footer"
import { motion } from "framer-motion"

export default function Home() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")

  const categories = ["All", "Sepatu", "Tas", "Jam Tangan", "Topi", "Headphone", "Baju", "Aksesori"]

  const filteredProducts = products.filter((p) => {
    const matchCategory = category === "All" || p.name.includes(category)
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch
  })

  const newProducts = filteredProducts.filter(p => p.isNew)

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
        Selamat datang di E-Commerce Biasa
      </h1>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Cari produk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Section Produk Baru */}
      {newProducts.length > 0 && (
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Produk Baru</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {newProducts.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: item.id * 0.05 }}
              >
                <ProductCard product={item} />
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Semua Produk */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Semua Produk</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: item.id * 0.02 }}
            >
              <ProductCard product={item} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer Sponsor */}
      <Footer />
    </div>
  )
}