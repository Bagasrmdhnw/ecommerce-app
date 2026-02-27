export default function Footer() {
  const sponsors = [
    {
      name: "PT Jet Indonesia",
      logoSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/J%26T_Express_logo.svg/1920px-J%26T_Express_logo.svg.png",
      website: "https://jet.co.id/",
    },
    {
      name: "PT JNE Indonesia",
      logoSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/New_Logo_JNE.png/1920px-New_Logo_JNE.png",
      website: "https://jne.co.id/",
    },
    {
      name: "PT Shopee Express Indonesia",
      logoSrc: "https://spx.co.id/new_static/assets/images/sea-logo.svg",
      website: "https://spx.co.id/id",
    },
    {
      name: "PT Shopee Indonesia",
      logoSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Shopee.svg/1920px-Shopee.svg.png",
      website: "https://shopee.co.id/",
    },
    {
      name: "PT Bank BRI",
      logoSrc: "https://upload.wikimedia.org/wikipedia/commons/6/6d/BRI_2025.png",
      website: "https://www.bri.co.id",
    },
    {
      name: "PT Bank BSI",
      logoSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Bank_Syariah_Indonesia.svg/1920px-Bank_Syariah_Indonesia.svg.png",
      website: "https://www.bsi.co.id",
    },
    {
      name: "PT Bank BCA",
      logoSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Bank_Central_Asia.svg/1920px-Bank_Central_Asia.svg.png",
      website: "https://www.bca.co.id",
    },
    {
      name: "PT Bank Mandiri",
      logoSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Logo_Mandiri_Tunas_Finance.jpg/1920px-Logo_Mandiri_Tunas_Finance.jpg",
      website: "https://www.mandiri.co.id",
    },
    {
      name: "PT Grab Indonesia",
      logoSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Grab_Logo.svg/1920px-Grab_Logo.svg.png",
      website: "https://www.grab.com/id/",
    },
    {
      name: "PT Gojek",
      logoSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Gojek_logo_2022.svg/1920px-Gojek_logo_2022.svg.png",
      website: "https://www.gojek.com",
    },
  ]

  return (
    <footer className="bg-gray-100 border-t mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h2 className="text-lg font-semibold mb-6 text-center text-gray-700">
          Sponsored by
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {sponsors.map((sponsor) => (
            <a
              key={sponsor.name}
              href={sponsor.website}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white w-full h-32 flex items-center justify-center p-3 rounded shadow hover:shadow-lg transition transform hover:scale-105"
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

        <p className="text-center text-gray-500 text-sm mt-6">
          © 2026 E-Commerce Biasa. All rights reserved.
        </p>
      </div>
    </footer>
  )
}