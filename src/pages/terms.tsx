import { FileText, Scale, DollarSign, Award, AlertCircle, XCircle, Gavel, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import BackgroundScene from '../components/showcase/BackgroundScene';
import { useLanguage } from '../context/language-context';

export default function TermsPage() {
  const { locale } = useLanguage();
  const isEn = locale === 'en';

  return (
    <main className="landing-subpage bg-[#0B0C0E] text-[#E9EBEF] relative font-sans selection:bg-[#8FE3B0]/20 selection:text-[#8FE3B0]">
      {/* Background Interactive Particle Field & Mesh */}
      <BackgroundScene />

      <div className="landing-container relative z-10">
        <div className="max-w-4xl mx-auto space-y-12 sm:space-y-14">
          {/* Header */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[rgba(244,245,247,0.12)] bg-[#16181D]/80 text-[#AEB4BD] text-xs font-mono tracking-wider uppercase mb-6 backdrop-blur-md">
              <Scale className="w-3.5 h-3.5 text-[#8FE3B0]" />
              <span>{isEn ? 'Service Terms & Agreement' : 'Ketentuan Layanan & Kontrak'}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#E9EBEF] mb-4">
              {isEn ? (
                <>
                  Terms of <span className="chrome-text">Service</span>
                </>
              ) : (
                <>
                  Syarat &amp; <span className="chrome-text">Ketentuan</span>
                </>
              )}
            </h1>

            <p className="text-sm font-mono text-[#636B76] max-w-xl mx-auto">
              {isEn
                ? 'Last updated: March 15, 2025 • PT Respon Pintar Indonesia (Omnichannel Customer Service Platform)'
                : 'Terakhir diperbarui: 15 Maret 2025 • PT Respon Pintar Indonesia (Platform Omnichannel Customer Service)'}
            </p>
          </div>

          {/* Content Sections */}
          <div className="space-y-8 sm:space-y-10">
            {/* Section 1 */}
            <section className="bg-[#111214]/90 border border-[rgba(244,245,247,0.08)] backdrop-blur-md rounded-2xl p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.4)] transition-all hover:border-[rgba(244,245,247,0.16)]">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#16181D] border border-[rgba(244,245,247,0.12)] flex items-center justify-center flex-shrink-0 text-[#8FE3B0]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#E9EBEF] mb-2">
                    {isEn ? '1. General Terms' : '1. Ketentuan Umum'}
                  </h2>
                  <p className="text-[#AEB4BD] text-sm sm:text-base leading-relaxed">
                    {isEn
                      ? 'By registering, accessing, or using the ResponPintar platform ("Service"), you agree to be legally bound by these Terms of Service ("Terms"). These Terms constitute a binding agreement between you or the business entity you represent and PT Respon Pintar Indonesia ("We").'
                      : 'Dengan mendaftar, mengakses, atau menggunakan platform ResponPintar ("Layanan"), Anda menyatakan setuju untuk terikat secara hukum dengan Syarat & Ketentuan ini ("Ketentuan"). Ketentuan ini merupakan perjanjian yang mengikat antara Anda atau entitas bisnis yang Anda wakili dengan PT Respon Pintar Indonesia ("Kami").'}
                  </p>
                </div>
              </div>
            </section>

            {/* Section 2 */}
            <section className="bg-[#111214]/90 border border-[rgba(244,245,247,0.08)] backdrop-blur-md rounded-2xl p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.4)] transition-all hover:border-[rgba(244,245,247,0.16)]">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#16181D] border border-[rgba(244,245,247,0.12)] flex items-center justify-center flex-shrink-0 text-[#8FE3B0]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#E9EBEF] mb-2">
                    {isEn ? '2. Definitions' : '2. Definisi Istilah'}
                  </h2>
                  <p className="text-[#AEB4BD] text-sm sm:text-base leading-relaxed">
                    {isEn
                      ? 'In these Terms of Service, the following terms carry these meanings:'
                      : 'Dalam Syarat dan Ketentuan ini, istilah-istilah berikut memiliki arti:'}
                  </p>
                </div>
              </div>

              <div className="space-y-3 sm:ml-14">
                <div className="bg-[#16181D]/60 border border-[rgba(244,245,247,0.06)] rounded-xl p-4 text-sm text-[#AEB4BD] leading-relaxed">
                  <strong className="text-[#E9EBEF] font-semibold">
                    {isEn ? '"Service"' : '"Layanan"'}
                  </strong>{' '}
                  {isEn
                    ? 'refers to the entire ResponPintar platform ecosystem, including the omnichannel dashboard, unified CS agent workspace, webhooks, and messaging API integrations.'
                    : 'mengacu pada seluruh ekosistem platform ResponPintar, mencakup dashboard omnichannel, antarmuka agen CS terpadu, webhook, dan integrasi API pesan.'}
                </div>
                <div className="bg-[#16181D]/60 border border-[rgba(244,245,247,0.06)] rounded-xl p-4 text-sm text-[#AEB4BD] leading-relaxed">
                  <strong className="text-[#E9EBEF] font-semibold">
                    {isEn ? '"User / Customer"' : '"Pengguna / Pelanggan"'}
                  </strong>{' '}
                  {isEn
                    ? 'refers to any individual, company, or organization that registers an account to manage customer service via ResponPintar.'
                    : 'adalah perorangan, perusahaan, atau instansi yang mendaftarkan akun untuk mengelola customer service via ResponPintar.'}
                </div>
                <div className="bg-[#16181D]/60 border border-[rgba(244,245,247,0.06)] rounded-xl p-4 text-sm text-[#AEB4BD] leading-relaxed">
                  <strong className="text-[#E9EBEF] font-semibold">
                    {isEn ? '"Customer Data"' : '"Data Pelanggan"'}
                  </strong>{' '}
                  {isEn
                    ? 'refers to all message content, contact numbers, chat history, and contact records received through your connected omnichannel channels.'
                    : 'adalah seluruh konten pesan, nomor kontak, histori obrolan, dan informasi kontak yang masuk melalui saluran omnichannel Anda.'}
                </div>
                <div className="bg-[#16181D]/60 border border-[rgba(244,245,247,0.06)] rounded-xl p-4 text-sm text-[#AEB4BD] leading-relaxed">
                  <strong className="text-[#E9EBEF] font-semibold">
                    {isEn ? '"Connected Channels"' : '"Kanal Terhubung"'}
                  </strong>{' '}
                  {isEn
                    ? 'includes the official WhatsApp Business API, Instagram Direct Message, Telegram, and the web Live Chat widget.'
                    : 'meliputi WhatsApp Business API resmi, Instagram Direct Message, Telegram, dan Live Chat web widget.'}
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section className="bg-[#111214]/90 border border-[rgba(244,245,247,0.08)] backdrop-blur-md rounded-2xl p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.4)] transition-all hover:border-[rgba(244,245,247,0.16)]">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#16181D] border border-[rgba(244,245,247,0.12)] flex items-center justify-center flex-shrink-0 text-[#8FE3B0]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#E9EBEF] mb-2">
                    {isEn
                      ? '3. Omnichannel Service Usage Terms'
                      : '3. Ketentuan Penggunaan Layanan Omnichannel'}
                  </h2>
                </div>
              </div>

              <div className="space-y-6 sm:ml-14">
                <div className="bg-[#16181D]/60 border border-[rgba(244,245,247,0.06)] rounded-xl p-5">
                  <h3 className="text-base font-semibold text-[#E9EBEF] mb-3">
                    {isEn ? '3.1. User Obligations:' : '3.1. Kewajiban Pengguna:'}
                  </h3>
                  <ul className="space-y-2.5 text-sm sm:text-base text-[#AEB4BD]">
                    <li className="flex items-start gap-3">
                      <span className="text-[#8FE3B0] mt-1 font-bold">•</span>
                      <span>
                        {isEn
                          ? 'Maintain the confidentiality of supervisor and CS agent login credentials'
                          : 'Menjaga kerahasiaan kredensial login akun supervisor maupun agen CS Anda'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#8FE3B0] mt-1 font-bold">•</span>
                      <span>
                        {isEn
                          ? 'Comply with Meta’s official platform policies (WhatsApp Business Commerce Policy & Terms)'
                          : 'Mematuhi kebijakan penggunaan resmi dari Meta (WhatsApp Business Commerce Policy & Terms)'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#8FE3B0] mt-1 font-bold">•</span>
                      <span>
                        {isEn
                          ? 'Only send broadcast messages (opt-in) to customers who have granted prior consent'
                          : 'Hanya mengirimkan pesan broadcast (opt-in) kepada pelanggan yang telah memberikan izin'}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="bg-[#16181D]/60 border border-[rgba(244,245,247,0.06)] rounded-xl p-5">
                  <h3 className="text-base font-semibold text-[#E9EBEF] mb-3">
                    {isEn ? '3.2. Prohibitions & Restrictions:' : '3.2. Larangan & Pembatasan:'}
                  </h3>
                  <ul className="space-y-2.5 text-sm sm:text-base text-[#AEB4BD]">
                    <li className="flex items-start gap-3">
                      <span className="text-red-400 mt-1 font-bold">•</span>
                      <span>
                        {isEn
                          ? 'Strictly prohibited from sending unsolicited bulk spam, phishing, gambling, or content violating Indonesia’s ITE Law'
                          : 'Dilarang keras menyebarkan pesan spam massal tanpa izin, phishing, perjudian, atau konten melanggar UU ITE'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-red-400 mt-1 font-bold">•</span>
                      <span>
                        {isEn
                          ? 'Prohibited from reverse engineering, decompiling, or disrupting the stability of ResponPintar API servers'
                          : 'Dilarang melakukan reverse engineering, decompile, atau merusak stabilitas server API ResponPintar'}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section className="bg-[#111214]/90 border border-[rgba(244,245,247,0.08)] backdrop-blur-md rounded-2xl p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.4)] transition-all hover:border-[rgba(244,245,247,0.16)]">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#16181D] border border-[rgba(244,245,247,0.12)] flex items-center justify-center flex-shrink-0 text-[#8FE3B0]">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#E9EBEF] mb-2">
                    {isEn ? '4. Subscription Fees & Billing' : '4. Biaya Langganan & Pembayaran'}
                  </h2>
                </div>
              </div>

              <div className="space-y-6 sm:ml-14">
                <div className="bg-[#16181D]/60 border border-[rgba(244,245,247,0.06)] rounded-xl p-5">
                  <h3 className="text-base font-semibold text-[#E9EBEF] mb-3">
                    {isEn ? '4.1. Billing Terms:' : '4.1. Ketentuan Tagihan:'}
                  </h3>
                  <ul className="space-y-2.5 text-sm sm:text-base text-[#AEB4BD]">
                    <li className="flex items-start gap-3">
                      <span className="text-[#8FE3B0] mt-1 font-bold">•</span>
                      <span>
                        {isEn
                          ? 'Omnichannel subscription plans are billed upfront monthly or annually based on the selected tier'
                          : 'Paket langganan omnichannel dibayarkan di muka per bulan atau per tahun sesuai tier yang dipilih'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#8FE3B0] mt-1 font-bold">•</span>
                      <span>
                        {isEn
                          ? 'Official WhatsApp Business API conversation charges (Meta conversation fees) are passed through at Meta’s official rates with no hidden markups'
                          : 'Biaya percakapan WhatsApp Business API resmi (Meta conversation fee) ditagihkan sesuai tarif resmi Meta tanpa markup tersembunyi'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#8FE3B0] mt-1 font-bold">•</span>
                      <span>
                        {isEn
                          ? 'All invoices are issued in Indonesian Rupiah (IDR) and include official tax documentation'
                          : 'Semua tagihan disajikan dalam mata uang Rupiah (IDR) dan mencantumkan faktur pajak resmi'}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="bg-[#16181D]/60 border border-[rgba(244,245,247,0.06)] rounded-xl p-5">
                  <h3 className="text-base font-semibold text-[#E9EBEF] mb-3">
                    {isEn
                      ? '4.2. Cancellation & Refund Policy:'
                      : '4.2. Kebijakan Pembatalan & Pengembalian Dana:'}
                  </h3>
                  <ul className="space-y-2.5 text-sm sm:text-base text-[#AEB4BD]">
                    <li className="flex items-start gap-3">
                      <span className="text-[#8FE3B0] mt-1 font-bold">•</span>
                      <span>
                        {isEn
                          ? 'Users may cancel their subscription at any time before the next billing cycle begins'
                          : 'Pengguna dapat membatalkan langganan kapan saja sebelum siklus tagihan berikutnya dimulai'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#8FE3B0] mt-1 font-bold">•</span>
                      <span>
                        {isEn
                          ? 'Unused quota or remaining active subscription periods are non-refundable in line with standard SaaS practices'
                          : 'Sisa kuota atau sisa periode aktif yang belum terpakai bersifat non-refundable sesuai ketentuan industri SaaS'}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 5 */}
            <section className="bg-[#111214]/90 border border-[rgba(244,245,247,0.08)] backdrop-blur-md rounded-2xl p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.4)] transition-all hover:border-[rgba(244,245,247,0.16)]">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#16181D] border border-[rgba(244,245,247,0.12)] flex items-center justify-center flex-shrink-0 text-[#8FE3B0]">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#E9EBEF] mb-2">
                    {isEn ? '5. Intellectual Property Rights' : '5. Hak Kekayaan Intelektual'}
                  </h2>
                </div>
              </div>

              <div className="space-y-4 sm:ml-14">
                <div className="bg-[#16181D]/60 border border-[rgba(244,245,247,0.06)] rounded-xl p-5">
                  <ul className="space-y-2.5 text-sm sm:text-base text-[#AEB4BD]">
                    <li className="flex items-start gap-3">
                      <span className="text-[#8FE3B0] mt-1 font-bold">•</span>
                      <span>
                        {isEn
                          ? 'All copyrights, omnichannel platform source code, trademarks, and ResponPintar logos are the exclusive property of PT Respon Pintar Indonesia'
                          : 'Hak cipta, source code sistem omnichannel, merek dagang, dan logo ResponPintar adalah milik eksklusif PT Respon Pintar Indonesia'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#8FE3B0] mt-1 font-bold">•</span>
                      <span>
                        {isEn
                          ? 'You retain 100% full ownership of all your Customer Data and business conversation history'
                          : 'Anda tetap memiliki kepemilikan mutlak 100% atas seluruh Data Pelanggan dan histori percakapan bisnis Anda'}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section className="bg-[#111214]/90 border border-[rgba(244,245,247,0.08)] backdrop-blur-md rounded-2xl p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.4)] transition-all hover:border-[rgba(244,245,247,0.16)]">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#16181D] border border-[rgba(244,245,247,0.12)] flex items-center justify-center flex-shrink-0 text-[#8FE3B0]">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#E9EBEF] mb-2">
                    {isEn
                      ? '6. Limitation of Liability & SLA Commitment'
                      : '6. Batasan Tanggung Jawab & Jaminan SLA'}
                  </h2>
                </div>
              </div>

              <div className="space-y-4 sm:ml-14">
                <div className="bg-[#16181D]/60 border border-[rgba(244,245,247,0.06)] rounded-xl p-5">
                  <ul className="space-y-2.5 text-sm sm:text-base text-[#AEB4BD]">
                    <li className="flex items-start gap-3">
                      <span className="text-[#8FE3B0] mt-1 font-bold">•</span>
                      <span>
                        {isEn
                          ? 'We provide a 99.9% backend server uptime commitment'
                          : 'Kami memberikan komitmen uptime server backend sebesar 99.9%'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#8FE3B0] mt-1 font-bold">•</span>
                      <span>
                        {isEn
                          ? 'ResponPintar is not liable for message delivery disruptions caused by third-party downtime (Meta/WhatsApp Cloud API, Telegram) or force majeure events'
                          : 'ResponPintar tidak bertanggung jawab atas gangguan transmisi pesan yang disebabkan oleh downtime server pihak ketiga Meta/WhatsApp Cloud API, Telegram, atau force majeure'}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 7 */}
            <section className="bg-[#111214]/90 border border-[rgba(244,245,247,0.08)] backdrop-blur-md rounded-2xl p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.4)] transition-all hover:border-[rgba(244,245,247,0.16)]">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#16181D] border border-[rgba(244,245,247,0.12)] flex items-center justify-center flex-shrink-0 text-[#8FE3B0]">
                  <XCircle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#E9EBEF] mb-2">
                    {isEn ? '7. Termination & Account Deletion' : '7. Penghentian & Penghapusan Akun'}
                  </h2>
                </div>
              </div>

              <div className="space-y-4 sm:ml-14">
                <div className="bg-[#16181D]/60 border border-[rgba(244,245,247,0.06)] rounded-xl p-5">
                  <p className="text-sm sm:text-base text-[#AEB4BD] leading-relaxed mb-4">
                    {isEn ? (
                      <>
                        Users may request account deletion at any time. Deleting an account permanently erases all WhatsApp integration tokens and conversation history in accordance with the procedure on our{' '}
                        <Link to="/delete-account" className="underline underline-offset-4 text-[#E9EBEF] hover:text-[#8FE3B0] transition">
                          Account Deletion Page
                        </Link>
                        .
                      </>
                    ) : (
                      <>
                        Pengguna berhak mengajukan penghapusan akun kapan saja. Penghapusan akun akan memusnahkan seluruh token integrasi WhatsApp dan histori percakapan permanen sesuai prosedur yang tercantum di{' '}
                        <Link to="/delete-account" className="underline underline-offset-4 text-[#E9EBEF] hover:text-[#8FE3B0] transition">
                          Halaman Penghapusan Akun
                        </Link>
                        .
                      </>
                    )}
                  </p>
                </div>
              </div>
            </section>

            {/* Section 8 */}
            <section className="bg-[#111214]/90 border border-[rgba(244,245,247,0.08)] backdrop-blur-md rounded-2xl p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.4)] transition-all hover:border-[rgba(244,245,247,0.16)]">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#16181D] border border-[rgba(244,245,247,0.12)] flex items-center justify-center flex-shrink-0 text-[#8FE3B0]">
                  <Gavel className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#E9EBEF] mb-2">
                    {isEn ? '8. Governing Law & Jurisdiction' : '8. Hukum yang Berlaku & Yurisdiksi'}
                  </h2>
                  <p className="text-[#AEB4BD] text-sm sm:text-base leading-relaxed">
                    {isEn
                      ? 'These Terms of Service are governed by and construed in accordance with the laws of the Republic of Indonesia. Any dispute arising shall first be resolved amicably through good-faith consultation, or under the jurisdiction of the South Jakarta District Court.'
                      : 'Syarat & Ketentuan ini diatur dan ditafsirkan sesuai dengan hukum Republik Indonesia. Setiap sengketa yang timbul akan diselesaikan terlebih dahulu melalui musyawarah mufakat, atau melalui yurisdiksi Pengadilan Negeri Jakarta Selatan.'}
                  </p>
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section className="bg-[#111214]/90 border border-[rgba(244,245,247,0.12)] backdrop-blur-md rounded-2xl p-8 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
              <h2 className="text-2xl font-bold mb-3 text-center text-[#E9EBEF]">
                {isEn ? 'Official Legal Support Contact' : 'Kontak Resmi Bantuan Legal'}
              </h2>
              <p className="text-sm sm:text-base text-[#AEB4BD] text-center mb-8 max-w-xl mx-auto">
                {isEn
                  ? 'For questions regarding service terms or enterprise Non-Disclosure Agreement (NDA) execution:'
                  : 'Untuk pertanyaan mengenai ketentuan layanan atau penandatanganan Perjanjian Kerahasiaan (NDA) enterprise:'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
                <div className="flex flex-col items-center gap-2 bg-[#16181D]/80 rounded-xl p-5 border border-[rgba(244,245,247,0.08)] text-center">
                  <Mail className="w-5 h-5 text-[#8FE3B0]" />
                  <p className="text-xs font-mono uppercase tracking-wider text-[#636B76]">
                    {isEn ? 'Legal Email' : 'Email Legal'}
                  </p>
                  <a href="mailto:support@responpintar.com" className="text-sm text-[#E9EBEF] hover:underline">
                    support@responpintar.com
                  </a>
                </div>

                <div className="flex flex-col items-center gap-2 bg-[#16181D]/80 rounded-xl p-5 border border-[rgba(244,245,247,0.08)] text-center">
                  <Phone className="w-5 h-5 text-[#8FE3B0]" />
                  <p className="text-xs font-mono uppercase tracking-wider text-[#636B76]">WhatsApp Support</p>
                  <a href="https://wa.me/6282189885080" target="_blank" rel="noopener noreferrer" className="text-sm text-[#E9EBEF] hover:underline">
                    +62 821-8988-5080
                  </a>
                </div>

                <div className="flex flex-col items-center gap-2 bg-[#16181D]/80 rounded-xl p-5 border border-[rgba(244,245,247,0.08)] text-center">
                  <MapPin className="w-5 h-5 text-[#8FE3B0]" />
                  <p className="text-xs font-mono uppercase tracking-wider text-[#636B76]">
                    {isEn ? 'Office' : 'Kantor'}
                  </p>
                  <p className="text-xs sm:text-sm text-[#AEB4BD] text-center">
                    {isEn
                      ? 'Plaza Aminta 5th Fl, Jl. TB Simatupang, South Jakarta'
                      : 'Plaza Aminta Lt. 5, Jl. TB Simatupang, Jakarta Selatan'}
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
