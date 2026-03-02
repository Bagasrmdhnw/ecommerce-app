import { useEffect, useState } from "react"
import { Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Detail from "./pages/Detail"
import Payment from "./pages/Payment"

export default function App() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  )

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }, [darkMode])

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-300">

      {/* ===== NAVBAR ===== */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* ===== MAIN CONTENT ===== */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<Detail />} />
          <Route path="/payment" element={<Payment />} />
        </Routes>
      </main>

      {/* ===== FOOTER ===== */}
      <Footer />

    </div>
  )
}