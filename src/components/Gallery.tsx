import { Award, Users, TrendingUp } from 'lucide-react';

const images = [
  'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1805600/pexels-photo-1805600.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3998365/pexels-photo-3998365.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=800'
];

const stats = [
  { icon: Users, value: '5000+', label: 'Pelanggan Puas' },
  { icon: Award, value: '8+', label: 'Tahun Pengalaman' },
  { icon: TrendingUp, value: '100%', label: 'Profesional' }
];

export default function Gallery() {
  return (
    <section className="py-20 bg-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 font-semibold tracking-wider uppercase text-sm">Portofolio</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-4 mb-6">
            Hasil Karya
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-300"> Terbaik Kami</span>
          </h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Setiap potongan adalah karya seni. Lihat transformasi yang kami ciptakan untuk klien kami.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer"
            >
              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
              <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <p className="font-bold text-sm">Premium Haircut</p>
                <p className="text-xs text-amber-400">BOZQ Signature Style</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center p-8 bg-gradient-to-br from-neutral-900 to-neutral-900/50 border border-neutral-700/50 rounded-2xl hover:border-amber-500/50 transition-all duration-300 group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-black text-white mb-2 group-hover:text-amber-400 transition-colors">
                  {stat.value}
                </div>
                <div className="text-neutral-400 font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
