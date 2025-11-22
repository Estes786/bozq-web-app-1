import { Scissors, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-900 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center">
                <Scissors className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-white font-black text-xl">BOZQ</div>
                <div className="text-amber-500 text-xs font-semibold">BARBERSHOP</div>
              </div>
            </div>
            <p className="text-neutral-400 mb-4 leading-relaxed">
              Barbershop profesional dengan layanan premium dan harga terjangkau.
              Duduk Anteng, Pulang Ganteng - itu janji kami untuk setiap pelanggan.
            </p>
            <p className="text-neutral-500 text-sm">
              © 2024 BOZQ Barbershop. All rights reserved.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-neutral-400 hover:text-amber-500 transition-colors">
                  Layanan
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-neutral-400 hover:text-amber-500 transition-colors">
                  Galeri
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-neutral-400 hover:text-amber-500 transition-colors">
                  Testimoni
                </a>
              </li>
              <li>
                <a href="#contact" className="text-neutral-400 hover:text-amber-500 transition-colors">
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Jam Buka</h3>
            <ul className="space-y-2 text-neutral-400 text-sm">
              <li className="flex justify-between">
                <span>Senin - Jumat</span>
                <span className="text-amber-500 font-semibold">08:00 - 21:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sabtu - Minggu</span>
                <span className="text-amber-500 font-semibold">08:00 - 21:00</span>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-neutral-800">
              <p className="text-neutral-400 text-sm">
                📍 Kedungrandu, Patikraja<br />
                Banyumas, Jawa Tengah
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-neutral-800 text-center">
          <p className="text-neutral-500 text-sm flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for BOZQ Barbershop
          </p>
        </div>
      </div>
    </footer>
  );
}
