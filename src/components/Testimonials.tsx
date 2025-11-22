import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Andi Pratama',
    role: 'Pengusaha',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    text: 'Pelayanan sangat memuaskan! Barbernya profesional dan hasilnya selalu sesuai ekspektasi. Tempatnya juga nyaman dan bersih.'
  },
  {
    name: 'Budi Santoso',
    role: 'Karyawan Swasta',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    text: 'Saya langganan di BOZQ sudah 2 tahun. Harga terjangkau, kualitas premium. Recommended banget untuk semua kalangan!'
  },
  {
    name: 'Dimas Wijaya',
    role: 'Mahasiswa',
    image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    text: 'Barbershop favorit di Banyumas! Barbernya friendly, bisa konsultasi model rambut yang cocok. Pokoknya mantap!'
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 font-semibold tracking-wider uppercase text-sm">Testimoni</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-4 mb-6">
            Apa Kata
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-300"> Pelanggan Kami</span>
          </h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Kepuasan pelanggan adalah prioritas utama kami. Lihat apa yang mereka katakan tentang layanan kami.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-neutral-800 to-neutral-900 border border-neutral-700/50 rounded-2xl p-8 hover:border-amber-500/50 transition-all duration-500 hover:transform hover:scale-105"
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-amber-500/50"
                />
                <div>
                  <h3 className="text-white font-bold text-lg">{testimonial.name}</h3>
                  <p className="text-neutral-400 text-sm">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                ))}
              </div>

              <p className="text-neutral-300 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              <div className="mt-6 pt-6 border-t border-neutral-700/50">
                <div className="flex items-center gap-2 text-amber-500 text-sm font-semibold">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  Verified Customer
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-br from-neutral-800 to-neutral-900 border border-neutral-700/50 rounded-2xl p-8">
            <div className="flex items-center justify-center gap-8 flex-wrap">
              <div>
                <div className="text-4xl font-black text-amber-500 mb-2">4.9/5</div>
                <div className="text-neutral-400 text-sm">Rating Google</div>
              </div>
              <div className="w-px h-16 bg-neutral-700"></div>
              <div>
                <div className="text-4xl font-black text-amber-500 mb-2">500+</div>
                <div className="text-neutral-400 text-sm">Reviews</div>
              </div>
              <div className="w-px h-16 bg-neutral-700"></div>
              <div>
                <div className="text-4xl font-black text-amber-500 mb-2">98%</div>
                <div className="text-neutral-400 text-sm">Recommended</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
