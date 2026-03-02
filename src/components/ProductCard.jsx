import { useContext } from "react"
import { CartContext } from "../context/CartContext"

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext)

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl 
                    transition-all duration-300 hover:scale-105 
                    overflow-hidden group">

      {/* IMAGE */}
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-110 transition duration-300"
        />

        {/* Badge Diskon */}
        {product.discount > 0 && (
          <span className="absolute top-3 left-3 bg-red-500 text-white 
                           text-xs px-3 py-1 rounded-full font-semibold shadow">
            -{product.discount}%
          </span>
        )}

        {/* Badge NEW */}
        {product.isNew && (
          <span className="absolute top-3 right-3 bg-emerald-500 text-white 
                           text-xs px-3 py-1 rounded-full font-semibold shadow">
            NEW
          </span>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-4">

        {/* Nama Produk */}
        <h3 className="text-lg font-semibold text-gray-800 mb-1 truncate">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center text-sm mb-2">
          <span className="text-yellow-400">⭐ {product.rating}</span>
          <span className="text-gray-500 ml-2">
            ({product.sold} terjual)
          </span>
        </div>

        {/* Harga */}
        <div className="mb-3">
          <p className="text-sm text-gray-400 line-through">
            Rp {product.originalPrice.toLocaleString()}
          </p>
          <p className="text-lg font-bold text-indigo-600">
            Rp {product.price.toLocaleString()}
          </p>
        </div>

        {/* Button */}
        <button
          onClick={() => addToCart(product)}
          className="w-full bg-indigo-600 text-white py-2 rounded-xl 
                     hover:bg-indigo-700 active:scale-95 
                     transition duration-200 font-medium"
        >
          + Keranjang
        </button>
      </div>
    </div>
  )
}