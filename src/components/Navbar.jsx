import { useState, useContext } from "react"
import { Link } from "react-router-dom"
import Cart from "./Cart"
import { CartContext } from "../context/CartContext"

export default function Navbar({ darkMode, setDarkMode }) {
  const [open, setOpen] = useState(false)
  const { cart } = useContext(CartContext)

  return (
    <>
      <nav className="bg-blue-600 dark:bg-slate-800 text-white p-4 flex justify-between items-center shadow-md">
        <Link to="/" className="font-bold text-xl">
          ShopMart.com
        </Link>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-white/20 transition"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <button
            onClick={() => setOpen(!open)}
            className="bg-blue-500 hover:bg-blue-700 px-3 py-2 rounded"
          >
            🛒 ({cart.length})
          </button>
        </div>
      </nav>

      {open && <Cart />}
    </>
  )
}