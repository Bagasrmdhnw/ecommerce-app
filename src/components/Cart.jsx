import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { Link } from "react-router-dom"

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext)

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="fixed right-0 top-16 w-80 bg-white dark:bg-slate-800 shadow-lg p-4 z-50">
      <h2 className="font-bold mb-3">Keranjang</h2>

      {cart.length === 0 ? (
        <p>Keranjang kosong</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between mb-2">
              <span>{item.name}</span>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500"
              >
                x
              </button>
            </div>
          ))}

          <p className="font-bold mt-3">
            Total: Rp {total.toLocaleString()}
          </p>

          <Link
            to="/payment"
            className="block mt-3 bg-green-500 text-white text-center py-2 rounded"
          >
            Checkout
          </Link>

          <button
            onClick={clearCart}
            className="block mt-2 w-full bg-red-500 text-white py-2 rounded"
          >
            Clear
          </button>
        </>
      )}
    </div>
  )
}