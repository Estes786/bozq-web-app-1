import { Scissors, Sparkles, Waves, Zap } from 'lucide-react';

const services = [
  {
    icon: Scissors,
    title: 'Haircut Premium',
    description: 'Potongan rambut presisi dengan gaya modern dan klasik sesuai karakter wajah Anda',
    price: 'Mulai 25K',
    features: ['Konsultasi Style', 'Shampoo Premium', 'Hair Styling']
  },
  {
    icon: Sparkles,
    title: 'Grooming Lengkap',
    description: 'Perawatan menyeluruh untuk penampilan sempurna dari rambut hingga jenggot',
    price: 'Mulai 45K',
    features: ['Haircut', 'Beard Trim', 'Face Treatment']
  },
  {
    icon: Waves,
    title: 'Hair Treatment',
    description: 'Perawatan rambut profesional untuk kesehatan dan kilau rambut optimal',
    price: 'Mulai 35K',
    features: ['Creambath', 'Hair Spa', 'Scalp Treatment']
  },
  {
    icon: Zap,
    title: 'Styling & Coloring',
    description: 'Transformasi total dengan pewarnaan dan styling sesuai tren terkini',
    price: 'Mulai 75K',
    features: ['Hair Coloring', 'Bleaching', 'Professional Styling']
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 font-semibold tracking-wider uppercase text-sm">Layanan Kami</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-4 mb-6">
            Layanan Profesional untuk
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-300"> Penampilan Sempurna</span>
          </h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Kami menyediakan berbagai layanan barbering dengan standar kualitas tinggi dan harga terjangkau
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-neutral-800 to-neutral-900 border border-neutral-700/50 rounded-2xl p-8 hover:border-amber-500/50 transition-all duration-500 hover:transform hover:scale-105 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-amber-500/0 group-hover:from-amber-500/5 group-hover:to-amber-500/10 transition-all duration-500"></div>

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-neutral-400 text-sm mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="border-t border-neutral-700/50 pt-4 mb-4">
                    <div className="text-2xl font-bold text-amber-500 mb-3">
                      {service.price}
                    </div>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="text-neutral-400 text-sm flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className="w-full py-3 bg-neutral-700/50 text-white font-semibold rounded-lg border border-neutral-600/50 hover:bg-amber-500 hover:border-amber-500 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-amber-500/20">
                    Pilih Layanan
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-neutral-400 mb-4">Paket Combo tersedia dengan harga spesial!</p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold rounded-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-300 transform hover:scale-105"
          >
            Tanya Paket Promo
          </a>
        </div>
      </div>
    </section>
  );
}
