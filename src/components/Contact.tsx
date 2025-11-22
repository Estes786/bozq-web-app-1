import { MapPin, Phone, Clock, Instagram, Facebook, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 font-semibold tracking-wider uppercase text-sm">Hubungi Kami</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-4 mb-6">
            Siap untuk
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-300"> Tampil Ganteng?</span>
          </h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Kunjungi kami atau hubungi untuk booking. Kami siap melayani Anda dengan sepenuh hati.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-gradient-to-br from-neutral-900 to-neutral-900/50 border border-neutral-700/50 rounded-2xl p-8 mb-6">
              <h3 className="text-2xl font-bold text-white mb-6">Informasi Kontak</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Alamat</h4>
                    <p className="text-neutral-400 leading-relaxed">
                      Jl. Raya Kedungrandu, RT.01/RW.03<br />
                      Kebumen, Kedungrandu, Patikraja<br />
                      Banyumas, Jawa Tengah 53171
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Telepon / WhatsApp</h4>
                    <a href="tel:+628123456789" className="text-amber-400 hover:text-amber-300 transition-colors">
                      +62 812-3456-789
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Jam Operasional</h4>
                    <p className="text-neutral-400">
                      Senin - Minggu<br />
                      08.00 - 21.00 WIB
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-neutral-700/50">
                <h4 className="text-white font-bold mb-4">Media Sosial</h4>
                <div className="flex gap-3">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-neutral-700/50 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-amber-500 hover:to-amber-600 transition-all duration-300 hover:scale-110"
                  >
                    <Instagram className="w-5 h-5 text-white" />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-neutral-700/50 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-amber-500 hover:to-amber-600 transition-all duration-300 hover:scale-110"
                  >
                    <Facebook className="w-5 h-5 text-white" />
                  </a>
                  <a
                    href="https://wa.me/628123456789"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-neutral-700/50 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-amber-500 hover:to-amber-600 transition-all duration-300 hover:scale-110"
                  >
                    <Send className="w-5 h-5 text-white" />
                  </a>
                </div>
              </div>
            </div>

            <a
              href="https://maps.app.goo.gl/wWfsBmf2ys6AXowe9"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold rounded-xl hover:from-amber-600 hover:to-amber-700 transition-all duration-300 transform hover:scale-105 text-center"
            >
              Lihat di Google Maps →
            </a>
          </div>

          <div className="bg-gradient-to-br from-neutral-900 to-neutral-900/50 border border-neutral-700/50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Booking Online</h3>

            <form className="space-y-6">
              <div>
                <label className="block text-neutral-300 font-semibold mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="Masukkan nama Anda"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-2">Nomor WhatsApp</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="08xx-xxxx-xxxx"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-2">Pilih Layanan</label>
                <select className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-amber-500 transition-colors">
                  <option>Haircut Premium</option>
                  <option>Grooming Lengkap</option>
                  <option>Hair Treatment</option>
                  <option>Styling & Coloring</option>
                </select>
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-2">Tanggal & Waktu</label>
                <input
                  type="datetime-local"
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-2">Catatan (Opsional)</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white focus:outline-none focus:border-amber-500 transition-colors resize-none"
                  placeholder="Ada permintaan khusus?"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold rounded-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Kirim Booking
              </button>
            </form>

            <p className="text-neutral-500 text-sm text-center mt-6">
              Kami akan konfirmasi booking Anda melalui WhatsApp
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
