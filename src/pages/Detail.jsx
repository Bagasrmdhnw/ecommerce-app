import { useParams } from "react-router-dom"
import products from "../data"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"

export default function Detail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id))
  const { addToCart } = useContext(CartContext)

  if (!product) return <p>Produk tidak ditemukan</p>

  return (
    <div className="p-6">
      <img src={product.image} className="w-60 mb-4" />
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p className="my-2">{product.description}</p>
      <p className="text-orange-600 font-bold text-xl">
        Rp {product.price.toLocaleString()}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Tambah ke Keranjang
      </button>
    </div>
  )
}