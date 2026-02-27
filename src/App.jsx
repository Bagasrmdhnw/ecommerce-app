import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Detail from "./pages/Detail"
import Payment from "./pages/Payment" // ✨ import page baru

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<Detail />} />
        <Route path="/payment" element={<Payment />} /> {/* ✨ route payment */}
      </Routes>
    </>
  )
}