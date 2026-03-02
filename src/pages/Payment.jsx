import { useContext, useState } from "react"
import { CartContext } from "../context/CartContext"

export default function Payment() {
  const { cart, clearCart } = useContext(CartContext)
  const [step, setStep] = useState(1)
  const [selectedMethod, setSelectedMethod] = useState(null)

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  if (cart.length === 0 && step !== 4) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold mb-4">Pembayaran</h1>
        <p>Tidak ada produk untuk dibayar.</p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Pembayaran</h1>

      {/* ================= STEP 1 ================= */}
      {step === 1 && (
        <>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between mb-2">
              <span>{item.name}</span>
              <span>Rp {item.price.toLocaleString()}</span>
            </div>
          ))}

          <div className="flex justify-between font-bold text-xl mt-4">
            <span>Total</span>
            <span>Rp {total.toLocaleString()}</span>
          </div>

          <button
            onClick={() => setStep(2)}
            className="mt-6 w-full bg-blue-600 text-white py-3 rounded"
          >
            Lanjut ke Pembayaran
          </button>
        </>
      )}

      {/* ================= STEP 2 ================= */}
      {step === 2 && (
        <>
          <h2 className="text-xl font-semibold mb-4">
            Pilih Metode Pembayaran
          </h2>

          <div className="space-y-3">
            {["Transfer Bank", "E-Wallet", "COD"].map((method) => (
              <div
                key={method}
                onClick={() => setSelectedMethod(method)}
                className={`p-4 border rounded cursor-pointer ${
                  selectedMethod === method
                    ? "border-blue-600 bg-blue-50"
                    : ""
                }`}
              >
                {method}
              </div>
            ))}
          </div>

          <button
            disabled={!selectedMethod}
            onClick={() => setStep(3)}
            className="mt-6 w-full bg-green-600 text-white py-3 rounded disabled:bg-gray-400"
          >
            Lanjutkan
          </button>
        </>
      )}

      {/* ================= STEP 3 ================= */}
      {step === 3 && (
        <>
          <h2 className="text-xl font-semibold mb-4">
            Detail Pembayaran ({selectedMethod})
          </h2>

          {selectedMethod === "Transfer Bank" && (
            <div className="mb-4">
              <p>Bank BCA</p>
              <p>No Rekening: 1234567890</p>
              <p>Atas Nama: PT E-Commerce Biasa</p>
            </div>
          )}

          {selectedMethod === "E-Wallet" && (
            <div className="mb-4">
              <p>OVO / GoPay / Dana</p>
              <p>Nomor: 0812-3456-7890</p>
            </div>
          )}

          {selectedMethod === "COD" && (
            <div className="mb-4">
              <p>Bayar langsung saat barang diterima.</p>
            </div>
          )}

          <div className="font-bold mb-6">
            Total Bayar: Rp {total.toLocaleString()}
          </div>

          <button
            onClick={() => {
              setStep(4)
              clearCart()
            }}
            className="w-full bg-blue-600 text-white py-3 rounded"
          >
            Konfirmasi Pembayaran
          </button>
        </>
      )}

      {/* ================= STEP 4 ================= */}
      {step === 4 && (
        <div className="text-center">
          <h2 className="text-2xl font-bold text-green-600 mb-4">
            🎉 Pembayaran Berhasil!
          </h2>

          <p className="mb-2">Metode: {selectedMethod}</p>
          <p className="mb-4">
            Total: Rp {total.toLocaleString()}
          </p>

          <p className="text-gray-600">
            Terima kasih telah berbelanja di E-Commerce Biasa.
          </p>
        </div>
      )}
    </div>
  )
}