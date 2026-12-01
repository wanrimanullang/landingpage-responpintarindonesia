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
  samples: Array<[question: string, answer: string]>;
}

export const DEMO_INDUSTRIES: DemoIndustryItem[] = [
  {
    id: 'property',
    label: 'Properti / Real Estate',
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
  },
  {
    id: 'hospital',
    label: 'Rumah Sakit',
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
  },
  {
    id: 'clinic',
    label: 'Klinik',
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
  },
  {
    id: 'retail',
    label: 'Retail',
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
  },
  {
    id: 'banking',
    label: 'Perbankan',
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
  },
  {
    id: 'fintech',
    label: 'Finance / Fintech',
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
  },
  {
    id: 'education',
    label: 'Pendidikan',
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
  },
  {
    id: 'fnb',
    label: 'F&B / Restoran',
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
  },
  {
    id: 'logistics',
    label: 'Logistik',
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
  },
  {
    id: 'corporate',
    label: 'Korporat / Enterprise',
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
  },
];

/** Normalisasi input nomor Indonesia (08..., 62..., 8...) ke format 62xxxxxxxxxx (9-13 digit diawali 8) */
export function normalizeIndonesianPhone(raw: string): string | null {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('62')) digits = digits.slice(2);
  if (digits.startsWith('0')) digits = digits.slice(1);
  return /^8\d{8,12}$/.test(digits) ? `62${digits}` : null;
}
