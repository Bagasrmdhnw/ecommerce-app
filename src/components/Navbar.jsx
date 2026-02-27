import { useState, useContext } from "react"
import { Link } from "react-router-dom"
import Cart from "./Cart"
import { CartContext } from "../context/CartContext"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { cart } = useContext(CartContext)

  return (
    <>
      <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
        {/* Logo + Nama */}
        <Link to="/" className="flex items-center gap-2 font-bold text-xl">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Shopee_logo.svg/960px-Shopee_logo.svg.png" // ganti dengan logo asli
            alt="Logo E-Commerce"
            className="w-10 h-10 object-cover rounded-full"
          />
          E-Commerce Biasa
        </Link>

        {/* Tombol Keranjang */}
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-1 bg-blue-500 hover:bg-blue-700 px-3 py-2 rounded transition"
        >
          🛒 Keranjang ({cart.length})
        </button>
      </nav>

      {/* Keranjang */}
      {open && <Cart />}
    </>
  )
}