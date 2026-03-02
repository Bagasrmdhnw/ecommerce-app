// src/data.js

const categories = [
  "Sepatu",
  "Tas",
  "Jam Tangan",
  "Topi",
  "Headphone",
  "Baju",
  "Aksesori",
]

// Set ID gambar tetap per kategori
const categoryImageId = {
  "Sepatu": 21,
  "Tas": 30,
  "Jam Tangan": 1062,
  "Topi": 1027,
  "Headphone": 180,
  "Baju": 292,
  "Aksesori": 433,
}

const products = Array.from({ length: 50 }, (_, i) => {
  const id = i + 1
  const category = categories[i % categories.length]

  const originalPrice = Math.floor(Math.random() * 500000) + 200000
  const discountPercent = Math.floor(Math.random() * 40) + 10
  const price = Math.floor(originalPrice - (originalPrice * discountPercent) / 100)

  return {
    id,
    name: `${category} ${id}`,
    category,
    originalPrice,
    price,
    discount: discountPercent,
    rating: (Math.random() * 1 + 4).toFixed(1),
    sold: Math.floor(Math.random() * 500) + 10,
    image: `https://picsum.photos/id/${categoryImageId[category]}/400/400`,
    description: `Deskripsi menarik untuk ${category.toLowerCase()} nomor ${id}. Cocok untuk gaya harianmu!`,
    isNew: i % 5 === 0,
  }
})

export default products