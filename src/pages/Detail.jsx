import { useParams, useNavigate } from "react-router-dom"
import { useContext } from "react"
import products from "../data"
import { CartContext } from "../context/CartContext"

export default function Detail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id))
  const { addToCart } = useContext(CartContext)
  const navigate = useNavigate()

  if (!product) return <p className="p-6">Produk tidak ditemukan</p>

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Tombol Kembali */}
      <button
  onClick={() => navigate(-1)}
  className="mb-6 inline-flex items-center px-4 py-2 rounded-lg bg-gradient-to-r from-gray-200 to-gray-300 text-gray-800 font-medium shadow hover:from-gray-300 hover:to-gray-400 hover:text-gray-900 transform hover:scale-105 transition-all duration-300"
>
  ← Kembali
</button>

      <div className="flex flex-col md:flex-row gap-10">
        {/* Gambar Produk */}
        <div className="flex-1 relative group overflow-hidden rounded-lg shadow-lg">
          {product.isNew && (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded z-10 animate-pulse">
              New
            </span>
          )}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover transform transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Info Produk */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
            <p className="text-gray-500 mt-1 text-sm tracking-wide">
              Kategori: {product.name.split(' ')[0]}
            </p>
            <p className="text-gradient-to-r from-blue-500 via-purple-500 to-pink-500 font-extrabold text-3xl mt-4">
              Rp {product.price.toLocaleString()}
            </p>
            <p className="mt-4 text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          <button
            onClick={() => addToCart(product)}
            className="mt-6 w-full py-3 rounded-lg bg-gradient-to-r from-green-400 to-green-600 text-white font-semibold shadow-lg hover:from-green-500 hover:to-green-700 transform hover:scale-105 transition-all duration-300"
          >
            Tambah ke Keranjang
          </button>
        </div>
      </div>
    </div>
  )
}