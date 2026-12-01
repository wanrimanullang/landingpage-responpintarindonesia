import { Target, Rocket, Users, Heart, Zap, Globe, Award, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/language-context';

export default function AboutPage() {
  const { locale } = useLanguage();
  const isEn = locale === 'en';

  const industries = [
    {
      title: 'E-Commerce',
      desc: isEn
        ? 'Quick responses for product inquiries and orders'
        : 'Respon cepat untuk pertanyaan produk dan pesanan',
      svg: (
        <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
          <rect x="6" y="14" width="28" height="20" rx="3" stroke="var(--brand-primary)" strokeWidth="2" fill="var(--brand-primary)" fillOpacity="0.1" />
          <path d="M14 14V10a6 6 0 0 1 12 0v4" stroke="var(--brand-primary)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="20" cy="25" r="3" fill="var(--brand-primary)" fillOpacity="0.5" />
        </svg>
      ),
    },
    {
      title: isEn ? 'Healthcare' : 'Kesehatan',
      desc: isEn
        ? '24/7 consultation and health information services'
        : 'Layanan konsultasi dan informasi kesehatan 24/7',
      svg: (
        <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
          <rect x="4" y="4" width="32" height="32" rx="8" stroke="var(--brand-primary)" strokeWidth="2" fill="var(--brand-primary)" fillOpacity="0.1" />
          <path d="M20 12v16M12 20h16" stroke="var(--brand-primary)" strokeWidth="3" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: isEn ? 'Education' : 'Pendidikan',
      desc: isEn
        ? 'Learning support and student administration'
        : 'Dukungan pembelajaran dan administrasi siswa',
      svg: (
        <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
          <path d="M20 8L4 18l16 10 16-10L20 8z" stroke="var(--brand-primary)" strokeWidth="2" fill="var(--brand-primary)" fillOpacity="0.1" />
          <path d="M10 23v7l10 5 10-5v-7" stroke="var(--brand-primary)" strokeWidth="2" fill="var(--brand-primary)" fillOpacity="0.05" />
          <line x1="36" y1="18" x2="36" y2="32" stroke="var(--brand-primary)" strokeWidth="2" />
        </svg>
      ),
    },
    {
      title: isEn ? 'Banking' : 'Perbankan',
      desc: isEn
        ? 'Customer service and financial product information'
        : 'Layanan nasabah dan informasi produk finansial',
      svg: (
        <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
          <path d="M20 4L4 14h32L20 4z" stroke="var(--brand-primary)" strokeWidth="2" fill="var(--brand-primary)" fillOpacity="0.1" />
          <rect x="4" y="32" width="32" height="4" rx="1" fill="var(--brand-primary)" fillOpacity="0.3" />
          <rect x="9" y="16" width="4" height="16" rx="1" fill="var(--brand-primary)" fillOpacity="0.2" stroke="var(--brand-primary)" strokeWidth="1" />
          <rect x="18" y="16" width="4" height="16" rx="1" fill="var(--brand-primary)" fillOpacity="0.2" stroke="var(--brand-primary)" strokeWidth="1" />
          <rect x="27" y="16" width="4" height="16" rx="1" fill="var(--brand-primary)" fillOpacity="0.2" stroke="var(--brand-primary)" strokeWidth="1" />
        </svg>
      ),
    },
    {
      title: isEn ? 'Hospitality' : 'Perhotelan & Hospitality',
      desc: isEn
        ? 'Better booking and guest service experience'
        : 'Pengalaman reservasi dan layanan tamu yang lebih baik',
      svg: (
        <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
          <rect x="6" y="12" width="28" height="22" rx="3" stroke="var(--brand-primary)" strokeWidth="2" fill="var(--brand-primary)" fillOpacity="0.1" />
          <rect x="16" y="6" width="8" height="8" rx="2" stroke="var(--brand-primary)" strokeWidth="2" fill="var(--brand-primary)" fillOpacity="0.15" />
          <path d="M6 20h28" stroke="var(--brand-primary)" strokeWidth="1.5" opacity="0.4" />
          <rect x="12" y="24" width="6" height="6" rx="1" fill="var(--brand-primary)" fillOpacity="0.2" />
          <rect x="22" y="24" width="6" height="6" rx="1" fill="var(--brand-primary)" fillOpacity="0.2" />
        </svg>
      ),
    },
    {
      title: isEn ? 'Technology' : 'Teknologi',
      desc: isEn
        ? 'Technical support and user onboarding'
        : 'Dukungan teknis dan onboarding pengguna',
      svg: (
        <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
          <rect x="10" y="4" width="20" height="32" rx="4" stroke="var(--brand-primary)" strokeWidth="2" fill="var(--brand-primary)" fillOpacity="0.1" />
          <line x1="10" y1="10" x2="30" y2="10" stroke="var(--brand-primary)" strokeWidth="1.5" opacity="0.3" />
          <line x1="10" y1="30" x2="30" y2="30" stroke="var(--brand-primary)" strokeWidth="1.5" opacity="0.3" />
          <circle cx="20" cy="33" r="1.5" fill="var(--brand-primary)" fillOpacity="0.5" />
          <path d="M16 18l3 3 5-6" stroke="var(--brand-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];

  return (
    <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-6">
            <Users className="w-4 h-4 text-[var(--brand-primary)]" />
            <span className="text-sm">{isEn ? 'About Us' : 'Tentang Kami'}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl mb-4">
            {isEn ? 'Digital Transformation for ' : 'Transformasi Digital untuk '}
            <span className="bg-gradient-to-r from-[var(--brand-gradient-start)] to-[var(--brand-gradient-end)] bg-clip-text text-transparent">
              Customer Service
            </span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {isEn
              ? 'ResponPintar is a technology company focused on AI solutions for various industries, helping businesses solve customer service challenges with innovative and easy-to-use technology.'
              : 'ResponPintar adalah perusahaan teknologi yang berfokus pada solusi AI dan omnichannel untuk berbagai industri, membantu bisnis menyelesaikan tantangan customer service dengan teknologi yang inovatif dan mudah digunakan.'}
          </p>
        </div>

        {/* Company Story */}
        <section className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border">
                <Heart className="w-4 h-4 text-[var(--brand-primary)]" />
                <span className="text-sm">{isEn ? 'Our Story' : 'Cerita Kami'}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl">
                {isEn ? 'Building the Future of ' : 'Membangun Masa Depan '}
                <span className="bg-gradient-to-r from-[var(--brand-gradient-start)] to-[var(--brand-gradient-end)] bg-clip-text text-transparent">
                  Customer Service
                </span>
              </h2>

              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  {isEn
                    ? 'ResponPintar was founded with the mission of empowering businesses across Southeast Asia with AI technology accessible to everyone. We understand that every industry has unique needs when it comes to serving their customers.'
                    : 'ResponPintar didirikan dengan misi memberdayakan bisnis di Asia Tenggara melalui teknologi AI yang mudah diakses semua kalangan. Kami memahami bahwa setiap industri memiliki kebutuhan unik dalam melayani pelanggannya.'}
                </p>
                <p>
                  {isEn
                    ? 'From e-commerce to healthcare, from education to banking — we provide solutions that can be customized to meet the specific needs of every business. Our team consists of AI experts, experienced developers, and customer experience specialists dedicated to creating technology that truly makes a difference.'
                    : 'Dari e-commerce hingga kesehatan, dari pendidikan hingga perbankan — kami menghadirkan solusi yang dapat disesuaikan dengan kebutuhan spesifik setiap bisnis. Tim kami terdiri dari praktisi AI, engineer berpengalaman, dan spesialis customer experience.'}
                </p>
                <p>
                  {isEn
                    ? 'We don’t just provide a platform — we become a partner in your digital transformation journey. With 24/7 support and continuous innovation, we ensure your business stays one step ahead.'
                    : 'Kami tidak sekadar menyediakan platform — kami menjadi mitra dalam perjalanan transformasi digital Anda. Dengan dukungan 24/7 dan inovasi berkelanjutan, kami memastikan bisnis Anda selalu selangkah lebih maju.'}
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand-gradient-start)] to-[var(--brand-gradient-end)] opacity-20 blur-3xl rounded-3xl" />
              <div className="relative bg-card border border-border rounded-2xl p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-6 bg-secondary/50 rounded-xl border border-border">
                    <div className="text-3xl bg-gradient-to-r from-[var(--brand-gradient-start)] to-[var(--brand-gradient-end)] bg-clip-text text-transparent mb-2">
                      10K+
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {isEn ? 'Active Users' : 'Pengguna Aktif'}
                    </p>
                  </div>
                  <div className="text-center p-6 bg-secondary/50 rounded-xl border border-border">
                    <div className="text-3xl bg-gradient-to-r from-[var(--brand-gradient-start)] to-[var(--brand-gradient-end)] bg-clip-text text-transparent mb-2">
                      50M+
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {isEn ? 'Messages Processed' : 'Pesan Diproses'}
                    </p>
                  </div>
                  <div className="text-center p-6 bg-secondary/50 rounded-xl border border-border">
                    <div className="text-3xl bg-gradient-to-r from-[var(--brand-gradient-start)] to-[var(--brand-gradient-end)] bg-clip-text text-transparent mb-2">
                      98%
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {isEn ? 'Customer Satisfaction' : 'Kepuasan Pelanggan'}
                    </p>
                  </div>
                  <div className="text-center p-6 bg-secondary/50 rounded-xl border border-border">
                    <div className="text-3xl bg-gradient-to-r from-[var(--brand-gradient-start)] to-[var(--brand-gradient-end)] bg-clip-text text-transparent mb-2">
                      24/7
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {isEn ? 'Support Available' : 'Dukungan Tersedia'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="mb-20">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-xl hover:shadow-[var(--brand-primary)]/5 transition-all">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--brand-gradient-start)] to-[var(--brand-gradient-end)] flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>

              <h2 className="text-2xl mb-4">{isEn ? 'Our Vision' : 'Visi Kami'}</h2>

              <p className="text-muted-foreground leading-relaxed">
                {isEn
                  ? 'To be the leader in digital transformation of customer service in Southeast Asia through sustainable and impactful AI innovation.'
                  : 'Menjadi pemimpin transformasi digital layanan pelanggan di Asia Tenggara melalui inovasi AI yang berkelanjutan dan berdampak nyata.'}
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-xl hover:shadow-[var(--brand-primary)]/5 transition-all">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--brand-gradient-start)] to-[var(--brand-gradient-end)] flex items-center justify-center mb-6">
                <Rocket className="w-7 h-7 text-white" />
              </div>

              <h2 className="text-2xl mb-4">{isEn ? 'Our Mission' : 'Misi Kami'}</h2>

              <p className="text-muted-foreground leading-relaxed">
                {isEn
                  ? 'To empower every business with AI technology that is accessible, efficient, and affordable to improve the quality of their customer service.'
                  : 'Memberdayakan setiap bisnis dengan teknologi AI yang mudah diakses, efisien, dan terjangkau untuk meningkatkan kualitas layanan pelanggan mereka.'}
              </p>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">
              {isEn ? 'Our ' : 'Nilai-Nilai '}
              <span className="bg-gradient-to-r from-[var(--brand-gradient-start)] to-[var(--brand-gradient-end)] bg-clip-text text-transparent">
                {isEn ? 'Values' : 'Kami'}
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              {isEn
                ? 'The principles that guide every decision and innovation we make'
                : 'Prinsip yang memandu setiap keputusan dan inovasi yang kami bangun'}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card border border-border rounded-xl p-6 text-center hover:border-[var(--brand-primary)]/20 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 mx-auto rounded-lg bg-gradient-to-br from-[var(--brand-gradient-start)] to-[var(--brand-gradient-end)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg mb-2">{isEn ? 'Innovation' : 'Inovasi'}</h3>
              <p className="text-sm text-muted-foreground">
                {isEn
                  ? 'Continuously innovating to deliver the best solutions'
                  : 'Terus berinovasi untuk menghadirkan solusi terbaik'}
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 text-center hover:border-[var(--brand-primary)]/20 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 mx-auto rounded-lg bg-gradient-to-br from-[var(--brand-gradient-start)] to-[var(--brand-gradient-end)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg mb-2">{isEn ? 'Customer First' : 'Fokus Pelanggan'}</h3>
              <p className="text-sm text-muted-foreground">
                {isEn
                  ? 'Customer satisfaction is our top priority'
                  : 'Kepuasan pelanggan adalah prioritas utama kami'}
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 text-center hover:border-[var(--brand-primary)]/20 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 mx-auto rounded-lg bg-gradient-to-br from-[var(--brand-gradient-start)] to-[var(--brand-gradient-end)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg mb-2">{isEn ? 'Excellence' : 'Keunggulan'}</h3>
              <p className="text-sm text-muted-foreground">
                {isEn
                  ? 'Committed to quality and excellence'
                  : 'Berkomitmen pada kualitas dan standar terbaik'}
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 text-center hover:border-[var(--brand-primary)]/20 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 mx-auto rounded-lg bg-gradient-to-br from-[var(--brand-gradient-start)] to-[var(--brand-gradient-end)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg mb-2">{isEn ? 'Accessibility' : 'Aksesibilitas'}</h3>
              <p className="text-sm text-muted-foreground">
                {isEn
                  ? 'Technology accessible to everyone'
                  : 'Teknologi yang mudah diakses semua kalangan'}
              </p>
            </div>
          </div>
        </section>

        {/* Industries We Serve */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl mb-4">
              {isEn ? 'Industries We ' : 'Industri yang Kami '}
              <span className="bg-gradient-to-r from-[var(--brand-gradient-start)] to-[var(--brand-gradient-end)] bg-clip-text text-transparent">
                {isEn ? 'Serve' : 'Layani'}
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              {isEn
                ? 'Custom solutions for various industry sectors'
                : 'Solusi yang dapat disesuaikan untuk berbagai sektor industri'}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 hover:border-[var(--brand-primary)]/20 hover:shadow-lg transition-all"
              >
                <div className="mb-4">{industry.svg}</div>
                <h3 className="text-lg mb-2">{industry.title}</h3>
                <p className="text-sm text-muted-foreground">{industry.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-[var(--brand-gradient-start)] to-[var(--brand-gradient-end)] rounded-2xl p-12 text-center text-white">
          <TrendingUp className="w-12 h-12 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl mb-4">
            {isEn
              ? 'Ready to Transform Your Customer Service?'
              : 'Siap Mentransformasi Layanan Pelanggan Anda?'}
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            {isEn
              ? 'Join thousands of businesses that have experienced the benefits of AI technology from ResponPintar'
              : 'Bergabunglah dengan ribuan bisnis yang telah merasakan manfaat teknologi AI dan omnichannel dari ResponPintar'}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href={
                isEn
                  ? 'https://wa.me/6282189885080?text=Hello,%20I%20got%20information%20from%20the%20ResponPintar%20website.%20May%20I%20know%20more%20about%20the%20application?'
                  : 'https://wa.me/6282189885080?text=Halo,%20saya%20mendapatkan%20informasi%20dari%20website%20ResponPintar.%20Boleh%20tahu%20lebih%20lanjut%20tentang%20aplikasinya?'
              }
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-white text-[var(--brand-primary)] rounded-lg hover:bg-gray-100 transition-all hover:scale-105 font-medium"
            >
              {isEn ? 'Contact Sales' : 'Hubungi Sales'}
            </a>
            <Link
              to="/demo"
              className="px-8 py-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-lg hover:bg-white/20 transition-all inline-block"
            >
              {isEn ? 'View Demo' : 'Lihat Demo'}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
