import { useLocation, useNavigate } from "react-router-dom"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { FaCreditCard, FaQrcode, FaMoneyBillWave } from "react-icons/fa"

export default function Payment() {
  const { state } = useLocation()
  const items = state?.items || []
  const navigate = useNavigate()
  const { removeSelectedItems } = useContext(CartContext)

  const totalPrice = items.reduce((total, item) => total + item.price * item.quantity, 0)

  const handlePayment = (method) => {
    alert(`🎉 Pembayaran berhasil dengan ${method}!`)
    removeSelectedItems(items.map(i => i.id))
    navigate("/")
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">Pembayaran</h1>

      {/* Daftar Barang */}
      <div className="mb-8">
        {items.map(item => (
          <div key={item.id} className="flex items-center gap-4 p-4 border rounded-lg shadow hover:shadow-lg transition mb-3">
            <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded" />
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{item.name}</h3>
              <p className="text-blue-600 font-bold">Rp {(item.price * item.quantity).toLocaleString()}</p>
              <p className="text-gray-500">Jumlah: {item.quantity}</p>
            </div>
          </div>
        ))}
        <p className="text-right font-bold text-xl mt-3">Total: Rp {totalPrice.toLocaleString()}</p>
      </div>

      {/* Pilihan Metode Pembayaran */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Pilih Metode Pembayaran:</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => handlePayment("Transfer Bank")}
            className="flex items-center gap-3 justify-center bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            <FaCreditCard /> Transfer Bank
          </button>
          <button
            onClick={() => handlePayment("QRIS / E-Wallet")}
            className="flex items-center gap-3 justify-center bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition font-semibold"
          >
            <FaQrcode /> QRIS / E-Wallet
          </button>
          <button
            onClick={() => handlePayment("Cash on Delivery")}
            className="flex items-center gap-3 justify-center bg-gray-600 text-white px-4 py-3 rounded-lg hover:bg-gray-700 transition font-semibold"
          >
            <FaMoneyBillWave /> Cash on Delivery
          </button>
        </div>
      </div>
    </div>
  )
}