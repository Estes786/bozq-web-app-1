import { Scissors, MapPin, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20"></div>

      <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/50 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-amber-500/20 border border-amber-500/30 rounded-full">
          <Scissors className="w-4 h-4 text-amber-500" />
          <span className="text-amber-500 text-sm font-medium tracking-wide">BARBERSHOP PROFESIONAL</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tight">
          CUKUR RAMBUT
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-300">
            BOZQ
          </span>
        </h1>

        <p className="text-2xl md:text-3xl text-amber-400 font-bold mb-4 tracking-wide">
          Duduk Anteng, Pulang Ganteng
        </p>

        <p className="text-lg md:text-xl text-neutral-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Pengalaman cukur rambut premium dengan sentuhan profesional.
          Kami hadirkan gaya terbaik untuk penampilan maksimal Anda.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href="#contact"
            className="group px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold rounded-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/50"
          >
            Booking Sekarang
            <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <a
            href="#services"
            className="px-8 py-4 bg-white/10 text-white font-bold rounded-lg border-2 border-white/20 hover:bg-white/20 hover:border-amber-500/50 transition-all duration-300 backdrop-blur-sm"
          >
            Lihat Layanan
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="group bg-neutral-800/50 backdrop-blur-sm border border-neutral-700/50 rounded-xl p-6 hover:border-amber-500/50 hover:bg-neutral-800/70 transition-all duration-300">
            <MapPin className="w-8 h-8 text-amber-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-white font-bold mb-2">Lokasi Strategis</h3>
            <p className="text-neutral-400 text-sm">Kedungrandu, Patikraja, Banyumas</p>
          </div>

          <div className="group bg-neutral-800/50 backdrop-blur-sm border border-neutral-700/50 rounded-xl p-6 hover:border-amber-500/50 hover:bg-neutral-800/70 transition-all duration-300">
            <Clock className="w-8 h-8 text-amber-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-white font-bold mb-2">Buka Setiap Hari</h3>
            <p className="text-neutral-400 text-sm">08.00 - 21.00 WIB</p>
          </div>

          <div className="group bg-neutral-800/50 backdrop-blur-sm border border-neutral-700/50 rounded-xl p-6 hover:border-amber-500/50 hover:bg-neutral-800/70 transition-all duration-300">
            <Scissors className="w-8 h-8 text-amber-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-white font-bold mb-2">Barber Profesional</h3>
            <p className="text-neutral-400 text-sm">Berpengalaman & Terampil</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-amber-500 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
