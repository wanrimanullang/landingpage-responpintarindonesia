// Konfigurasi webhook n8n -> Google Sheets (bisa dioverride via env VITE_N8N_DEMO_LEAD_WEBHOOK)
export const N8N_WEBHOOK_URL: string =
  import.meta.env.VITE_N8N_DEMO_LEAD_WEBHOOK ||
  'https://workflow.responpintar.com/webhook/respin-demo-lead';

// Webhook chat AI n8n (bisa dioverride via env VITE_N8N_DEMO_CHAT_WEBHOOK)
// Catatan: ganti /webhook-test/ menjadi /webhook/ saat workflow n8n sudah Active (Production)
export const N8N_CHAT_WEBHOOK_URL: string =
  import.meta.env.VITE_N8N_DEMO_CHAT_WEBHOOK ||
  'https://workflow.responpintar.com/webhook-test/respin-demo-chat';

export interface DemoIndustryItem {
  id: string;
  label: string;
  labelEn: string;
  samples: Array<[question: string, answer: string]>;
  samplesEn: Array<[question: string, answer: string]>;
}

export const DEMO_INDUSTRIES: DemoIndustryItem[] = [
  {
    id: 'property',
    label: 'Properti / Real Estate',
    labelEn: 'Property / Real Estate',
    samples: [
      [
        'Masih ada unit tipe 36?',
        'Masih tersedia 4 unit tipe 36 di cluster A, mulai Rp 680 jt. Mau saya jadwalkan survei lokasi akhir pekan ini?',
      ],
      [
        'Bisa KPR?',
        'Bisa, kami bekerja sama dengan 5 bank. Simulasi cicilan mulai Rp 4,2 jt/bulan untuk tenor 20 tahun.',
      ],
    ],
    samplesEn: [
      [
        'Are Type 36 units still available?',
        'Yes, 4 Type 36 units are still available in Cluster A, starting from IDR 680M. Would you like me to book a site visit this weekend?',
      ],
      [
        'Do you offer mortgage options?',
        'Yes, we partner with 5 major banks. Estimated installments start from IDR 4.2M/month on a 20-year tenor.',
      ],
    ],
  },
  {
    id: 'hospital',
    label: 'Rumah Sakit',
    labelEn: 'Hospital',
    samples: [
      [
        'Jadwal dokter anak hari ini?',
        'dr. Sari, Sp.A praktik pukul 16.00–19.00 hari ini. Mau saya bantu ambilkan nomor antrean?',
      ],
      [
        'Terima BPJS?',
        'Ya, kami melayani pasien BPJS untuk rawat jalan dan rawat inap dengan rujukan faskes 1.',
      ],
    ],
    samplesEn: [
      [
        'Pediatrician schedule today?',
        'Dr. Sari, Sp.A is available today from 4:00 PM to 7:00 PM. Would you like me to reserve a queue number?',
      ],
      [
        'Do you accept insurance?',
        'Yes, we accept national health coverage (BPJS) and major private insurance plans for outpatient and inpatient care.',
      ],
    ],
  },
  {
    id: 'clinic',
    label: 'Klinik',
    labelEn: 'Clinic',
    samples: [
      [
        'Bisa booking besok pagi?',
        'Slot tersedia besok pukul 09.00 dan 10.30. Pilih yang mana? Pengingat akan dikirim H-1.',
      ],
      [
        'Berapa biaya konsultasi?',
        'Konsultasi dokter umum Rp 150 rb, sudah termasuk pemeriksaan dasar.',
      ],
    ],
    samplesEn: [
      [
        'Can I book tomorrow morning?',
        'Slots are open tomorrow at 9:00 AM and 10:30 AM. Which one works best? We will send an automated D-1 reminder.',
      ],
      [
        'How much is a consultation?',
        'General practitioner consultation is IDR 150K, including a basic checkup.',
      ],
    ],
  },
  {
    id: 'retail',
    label: 'Retail',
    labelEn: 'Retail',
    samples: [
      [
        'Ukuran M masih ada?',
        'Ukuran M tersedia warna hitam dan krem. Mau langsung saya buatkan link checkout?',
      ],
      [
        'Cek resi pesanan saya',
        'Pesanan Anda sudah dikirim via J&T, resi JT881928301 — estimasi tiba besok siang.',
      ],
    ],
    samplesEn: [
      [
        'Is size M still in stock?',
        'Size M is available in Black and Cream. Would you like me to generate a checkout link right away?',
      ],
      [
        'Track my order',
        'Your order has shipped via J&T, tracking JT881928301 — estimated delivery tomorrow afternoon.',
      ],
    ],
  },
  {
    id: 'banking',
    label: 'Perbankan',
    labelEn: 'Banking',
    samples: [
      [
        'Cara blokir kartu ATM?',
        'Untuk keamanan, saya hubungkan Anda ke petugas kami sekarang. Mohon siapkan nama sesuai KTP.',
      ],
      [
        'Jam operasional cabang?',
        'Cabang buka Senin–Jumat 08.00–15.00, Sabtu 08.00–12.00 di cabang tertentu.',
      ],
    ],
    samplesEn: [
      [
        'How do I block my ATM card?',
        'For your security, I am connecting you to a specialist right now. Please have your full ID name ready.',
      ],
      [
        'Branch opening hours?',
        'Branches are open Monday–Friday 8:00 AM–3:00 PM, and Saturday 8:00 AM–12:00 PM at selected locations.',
      ],
    ],
  },
  {
    id: 'fintech',
    label: 'Finance / Fintech',
    labelEn: 'Finance / Fintech',
    samples: [
      [
        'Kenapa pengajuan saya pending?',
        'Pengajuan sedang diverifikasi, biasanya selesai maks. 1×24 jam. Saya kabari otomatis bila ada update.',
      ],
      [
        'Berapa bunga per bulan?',
        'Mulai 1,5% per bulan, tergantung tenor dan hasil penilaian kredit.',
      ],
    ],
    samplesEn: [
      [
        'Why is my application pending?',
        'Your application is under verification, usually completed within 24 hours. I will notify you automatically once updated.',
      ],
      [
        'What is the monthly interest rate?',
        'Starting from 1.5% per month, depending on your tenor and credit assessment.',
      ],
    ],
  },
  {
    id: 'education',
    label: 'Pendidikan',
    labelEn: 'Education',
    samples: [
      [
        'Kapan pendaftaran dibuka?',
        'Gelombang 2 dibuka 1–30 Juni. Mau saya kirimkan brosur dan rincian biaya?',
      ],
      [
        'Ada beasiswa?',
        'Ada beasiswa prestasi hingga 50% biaya kuliah semester pertama.',
      ],
    ],
    samplesEn: [
      [
        'When do admissions open?',
        'Batch 2 registration is open June 1–30. Would you like me to send the brochure and tuition details?',
      ],
      [
        'Are scholarships available?',
        'Yes, merit scholarships cover up to 50% of first-semester tuition fees.',
      ],
    ],
  },
  {
    id: 'fnb',
    label: 'F&B / Restoran',
    labelEn: 'F&B / Restaurant',
    samples: [
      [
        'Bisa reservasi 10 orang?',
        'Bisa, malam ini tersedia meja untuk 10 orang pukul 19.00. Atas nama siapa?',
      ],
      [
        'Menu best seller?',
        'Favorit pelanggan: Nasi Bakar Cakalang dan Es Kopi Gula Aren 🍃',
      ],
    ],
    samplesEn: [
      [
        'Can I reserve a table for 10?',
        'Certainly! We have a table for 10 available tonight at 7:00 PM. Under what name should I book it?',
      ],
      [
        'What are your best sellers?',
        'Guest favorites: Grilled Cakalang Rice and Palm Sugar Iced Latte 🍃',
      ],
    ],
  },
  {
    id: 'logistics',
    label: 'Logistik',
    labelEn: 'Logistics',
    samples: [
      [
        'Lacak paket saya',
        'Paket Anda sedang di hub Jakarta Timur, estimasi diantar hari ini sebelum 17.00.',
      ],
      [
        'Tarif ke Surabaya?',
        'Reguler Rp 12 rb/kg (2–3 hari), kilat Rp 21 rb/kg (1 hari).',
      ],
    ],
    samplesEn: [
      [
        'Track my parcel',
        'Your parcel is currently at the East Jakarta hub, estimated for delivery today before 5:00 PM.',
      ],
      [
        'Shipping rate to Surabaya?',
        'Regular IDR 12K/kg (2–3 days), Express IDR 21K/kg (next-day delivery).',
      ],
    ],
  },
  {
    id: 'corporate',
    label: 'Korporat / Enterprise',
    labelEn: 'Corporate / Enterprise',
    samples: [
      [
        'Minta penawaran B2B',
        'Baik, tim account manager kami akan menghubungi dalam 1 jam kerja. Berapa estimasi jumlah agen CS Anda?',
      ],
      [
        'Bisa integrasi ke CRM kami?',
        'Bisa — via API & webhook, termasuk Salesforce, HubSpot, dan sistem internal.',
      ],
    ],
    samplesEn: [
      [
        'Request a B2B quote',
        'Our account management team will reach out within 1 business hour. Roughly how many CS agents do you have?',
      ],
      [
        'Can it integrate with our CRM?',
        'Yes — via API & webhooks, including Salesforce, HubSpot, and custom internal systems.',
      ],
    ],
  },
];

/** Normalisasi input nomor Indonesia (08..., 62..., 8...) ke format 62xxxxxxxxxx (9-13 digit diawali 8) */
export function normalizeIndonesianPhone(raw: string): string | null {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('62')) digits = digits.slice(2);
  if (digits.startsWith('0')) digits = digits.slice(1);
  return /^8\d{8,12}$/.test(digits) ? `62${digits}` : null;
}
