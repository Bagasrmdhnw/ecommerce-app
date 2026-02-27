import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import { CartContext } from "../context/CartContext"

export default function Cart({ onClose }) {
  const { cart, increaseQty, decreaseQty } = useContext(CartContext)
  const [selectedItems, setSelectedItems] = useState([])
  const navigate = useNavigate()

  const handleSelect = (id) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  const handleCheckout = () => {
    if (selectedItems.length === 0) {
      alert("Pilih minimal 1 barang untuk checkout!")
      return
    }
    const itemsToCheckout = cart.filter(item => selectedItems.includes(item.id))
    navigate("/payment", { state: { items: itemsToCheckout } })
    onClose()
  }

  return (
    <div className="fixed right-0 top-0 w-96 h-full bg-white shadow-2xl p-5 overflow-y-auto z-50 transition-transform transform">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Keranjang</h2>
        <button
          onClick={onClose}
          className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500 transition"
        >
          ✖
        </button>
      </div>

      {cart.length === 0 && (
        <p className="text-center text-gray-500 mt-10">Keranjang kosong 😔</p>
      )}

      <div className="flex flex-col gap-4">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center gap-4 p-3 border rounded-lg shadow hover:shadow-lg transition">
            <input
              type="checkbox"
              checked={selectedItems.includes(item.id)}
              onChange={() => handleSelect(item.id)}
              className="w-5 h-5 accent-blue-600"
            />
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-cover rounded"
            />
            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-blue-600 font-semibold">
                Rp {(item.price * item.quantity).toLocaleString()}
              </p>
              <div className="flex gap-2 mt-2 items-center">
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 transition"
                >
                  -
                </button>
                <span className="font-medium">{item.quantity}</span>
                <button
                  onClick={() => increaseQty(item.id)}
                  className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 transition"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {cart.length > 0 && (
        <button
          onClick={handleCheckout}
          className="mt-6 w-full bg-green-600 text-white py-3 font-bold rounded-lg hover:bg-green-700 transition"
        >
          Checkout Selected 🛒
        </button>
      )}
    </div>
  )
}