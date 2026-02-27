// src/data.js
const categories = ["Sepatu", "Tas", "Jam Tangan", "Topi", "Headphone", "Baju", "Aksesori"]

const products = Array.from({ length: 50 }, (_, i) => {
  const id = i + 1
  const category = categories[i % categories.length] // siklus kategori
  return {
    id,
    name: `${category} ${id}`,
    category, // ini penting untuk filter
    price: Math.floor(Math.random() * 500000) + 50000,
    image: `https://picsum.photos/300/300?random=${id}`,
    description: `Deskripsi menarik untuk ${category.toLowerCase()} nomor ${id}. Cocok untuk gaya harianmu!`,
    isNew: i % 5 === 0, // setiap 5 produk ada badge "NEW"
  }
})

export default products