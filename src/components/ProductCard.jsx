import { Link } from "react-router-dom"
import { motion } from "framer-motion"

export default function ProductCard({ product }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-2xl transition relative"
    >
      {product.isNew && (
        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
          New
        </span>
      )}
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="font-semibold text-lg">{product.name}</h2>
        <p className="text-blue-600 font-bold mt-1">
          Rp {product.price.toLocaleString()}
        </p>
        <Link to={`/product/${product.id}`}>
          <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
            Detail
          </button>
        </Link>
      </div>
    </motion.div>
  )
}