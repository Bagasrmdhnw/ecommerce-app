export default function Footer() {
  const sponsors = [
    {
      name: "PT Jet Indonesia",
      logoSrc:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/J%26T_Express_logo.svg/1920px-J%26T_Express_logo.svg.png",
      website: "https://jet.co.id/",
    },
    {
      name: "PT JNE Indonesia",
      logoSrc:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/New_Logo_JNE.png/1920px-New_Logo_JNE.png",
      website: "https://jne.co.id/",
    },
    {
      name: "PT Shopee Express Indonesia",
      logoSrc:
        "https://spx.co.id/new_static/assets/images/sea-logo.svg",
      website: "https://spx.co.id/id",
    },
    {
      name: "PT Shopee Indonesia",
      logoSrc:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Shopee.svg/1920px-Shopee.svg.png",
      website: "https://shopee.co.id/",
    },
    {
      name: "PT Bank BRI",
      logoSrc:
        "https://upload.wikimedia.org/wikipedia/commons/6/6d/BRI_2025.png",
      website: "https://www.bri.co.id",
    },
    {
      name: "PT Bank BSI",
      logoSrc:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Bank_Syariah_Indonesia.svg/1920px-Bank_Syariah_Indonesia.svg.png",
      website: "https://www.bsi.co.id",
    },
    {
      name: "PT Bank BCA",
      logoSrc:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Bank_Central_Asia.svg/1920px-Bank_Central_Asia.svg.png",
      website: "https://www.bca.co.id",
    },
    {
      name: "PT Bank Mandiri",
      logoSrc:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Logo_Mandiri_Tunas_Finance.jpg/1920px-Logo_Mandiri_Tunas_Finance.jpg",
      website: "https://www.mandiri.co.id",
    },
    {
      name: "PT Grab Indonesia",
      logoSrc:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Grab_Logo.svg/1920px-Grab_Logo.svg.png",
      website: "https://www.grab.com/id/",
    },
    {
      name: "PT Gojek",
      logoSrc:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Gojek_logo_2022.svg/1920px-Gojek_logo_2022.svg.png",
      website: "https://www.gojek.com",
    },
  ]

  return (
    <footer className="bg-gray-100 dark:bg-slate-900 border-t mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* ===== SECTION SPONSOR ===== */}
        <h2 className="text-xl font-bold mb-8 text-center text-gray-700 dark:text-gray-200">
          Official Partners
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-12">
          {sponsors.map((sponsor) => (
            <a
              key={sponsor.name}
              href={sponsor.website}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white dark:bg-slate-800 h-28 flex items-center justify-center p-4 rounded-xl shadow-sm hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
              title={sponsor.name}
            >
              <img
                src={sponsor.logoSrc}
                alt={sponsor.name}
                className="max-h-full max-w-full object-contain"
              />
            </a>
          ))}
        </div>

        {/* ===== SECTION INFO ===== */}
        <div className="grid md:grid-cols-3 gap-8 text-sm text-gray-600 dark:text-gray-400 border-t pt-8">
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">
              Tentang Kami
            </h3>
            <p>
              E-Commerce Biasa adalah platform belanja online yang
              menyediakan berbagai produk berkualitas dengan harga terbaik.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">
              Bantuan
            </h3>
            <ul className="space-y-2">
              <li className="hover:text-blue-600 cursor-pointer">
                Cara Belanja
              </li>
              <li className="hover:text-blue-600 cursor-pointer">
                Kebijakan Pengembalian
              </li>
              <li className="hover:text-blue-600 cursor-pointer">
                Syarat & Ketentuan
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">
              Kontak
            </h3>
            <p>Email: support@ecommercebiasa.com</p>
            <p>WhatsApp: 0812-3456-7890</p>
          </div>
        </div>

        {/* ===== COPYRIGHT ===== */}
        <div className="text-center text-gray-500 dark:text-gray-400 text-xs mt-10 border-t pt-6">
          © 2026 E-Commerce Biasa. All rights reserved.
        </div>
      </div>
    </footer>
  )
}