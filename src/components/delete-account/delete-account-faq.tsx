import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../../context/language-context';

const faqs = [
  {
    qId: 'Apakah akun yang sudah dihapus dapat dipulihkan kembali?',
    qEn: 'Can a deleted account be recovered?',
    aId: 'Akun yang diajukan untuk dihapus memiliki masa tenggang (grace period) selama 14 hari. Dalam kurun waktu tersebut, Anda dapat membatalkan proses penghapusan dengan cara login kembali ke dashboard Respon Pintar atau menghubungi tim support. Setelah 14 hari, seluruh data akun akan dihapus permanen dan tidak dapat dipulihkan kembali.',
    aEn: 'Accounts scheduled for deletion enter a 14-day grace period. During that window, you can cancel the request by signing back into the Respon Pintar dashboard or contacting support. After 14 days, all account data is permanently deleted and cannot be recovered.',
  },
  {
    qId: 'Berapa lama proses penghapusan data secara menyeluruh?',
    qEn: 'How long does complete data erasure take?',
    aId: 'Penghapusan data dari sistem produksi aktif dilakukan tepat setelah masa tenggang 14 hari berakhir. Untuk salinan cadangan (encrypted backup archives), data akan terhapus dan ditimpa secara otomatis dalam kurun waktu 30 hingga 90 hari sesuai siklus retensi backup.',
    aEn: 'Active production data is deleted immediately after the 14-day grace period ends. Encrypted backup archives are automatically overwritten and purged within 30 to 90 days according to our backup retention cycle.',
  },
  {
    qId: 'Apakah data kontak dan pelanggan saya juga ikut terhapus?',
    qEn: 'Will my customer contacts and chat logs also be deleted?',
    aId: 'Ya. Seluruh data kontak pelanggan, riwayat percakapan (chat logs), tag kontak, dan variabel kustom saluran WhatsApp, Instagram, dan Telegram yang Anda simpan di Respon Pintar akan ikut terhapus secara permanen dari server kami.',
    aEn: 'Yes. All customer contact data, conversation logs, tags, and custom channel variables across WhatsApp, Instagram, and Telegram stored in Respon Pintar will be permanently erased from our servers.',
  },
  {
    qId: 'Bagaimana dengan sisa masa aktif langganan atau kuota pesan saya?',
    qEn: 'What happens to my remaining subscription period or message quota?',
    aId: 'Sesuai Ketentuan Layanan (Terms of Service), sisa masa aktif paket berlangganan atau kuota pesan yang belum terpakai akan otomatis hangus saat akun dihapus dan tidak dapat dikembalikan atau diuangkan (non-refundable).',
    aEn: 'Per our Terms of Service, any unused subscription period or remaining message quota is automatically forfeited upon account deletion and is non-refundable.',
  },
  {
    qId: 'Apakah koneksi WhatsApp Business saya akan langsung terputus?',
    qEn: 'Will my WhatsApp Business connection be disconnected immediately?',
    aId: 'Ya. Sesi integrasi WhatsApp Cloud API / QR session akan langsung dinonaktifkan seketika proses penghapusan akun dimulai, sehingga sistem omnichannel tidak lagi menerima atau merespons pesan masuk dari pelanggan Anda.',
    aEn: 'Yes. WhatsApp Cloud API / QR integration sessions are disabled the moment deletion begins, so the omnichannel workspace stops receiving or replying to incoming customer messages immediately.',
  },
];

export function DeleteAccountFaq() {
  const { locale } = useLanguage();
  const isEn = locale === 'en';
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section className="bg-[#111214]/90 border border-[rgba(244,245,247,0.08)] backdrop-blur-md rounded-2xl p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.4)] space-y-8">
      <div className="flex items-start gap-4 sm:gap-5">
        <div className="w-12 h-12 rounded-xl bg-[#16181D] border border-[rgba(244,245,247,0.12)] flex items-center justify-center flex-shrink-0 text-[#8FE3B0]">
          <HelpCircle className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-[#E9EBEF]">
            {isEn ? 'Frequently Asked Questions (FAQ)' : 'Pertanyaan yang Sering Diajukan (FAQ)'}
          </h2>
          <p className="text-[#AEB4BD] text-sm sm:text-base leading-relaxed">
            {isEn
              ? 'Answers about account deletion policy, data recovery, and system retention at Respon Pintar.'
              : 'Jawaban seputar kebijakan penghapusan akun, pemulihan data, dan retensi sistem di Respon Pintar.'}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3.5 pt-1">
        {faqs.map((faq, index) => {
          const isOpen = openFaqIndex === index;
          return (
            <div
              key={index}
              className="rounded-xl border border-[rgba(244,245,247,0.08)] bg-[#16181D]/60 hover:border-[rgba(244,245,247,0.16)] transition-all overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between p-5 text-left font-semibold text-sm sm:text-base text-[#E9EBEF] cursor-pointer gap-4"
              >
                <span>{isEn ? faq.qEn : faq.qId}</span>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-[#8FE3B0] flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[#636B76] flex-shrink-0" />
                )}
              </button>
              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-sm text-[#AEB4BD] leading-relaxed border-t border-[rgba(244,245,247,0.06)]">
                  {isEn ? faq.aEn : faq.aId}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
