import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useChatbotDemoModal } from '../context/chatbot-demo-context';
import { useLanguage } from '../context/language-context';
import {
  DEMO_INDUSTRIES,
  N8N_WEBHOOK_URL,
  N8N_CHAT_WEBHOOK_URL,
  normalizeIndonesianPhone,
  type DemoIndustryItem,
} from './demo/demo-industries';
import './chatbot-demo-modal.css';

export { DEMO_INDUSTRIES };

interface LeadInfo {
  nama: string;
  telepon: string;
  bisnis: string;
  industri: string;
  industri_id: string;
}

interface ChatBubble {
  id: string;
  who: 'user' | 'bot';
  text: string;
}

export function ChatbotDemoModal() {
  const { isOpen, closeModal } = useChatbotDemoModal();
  const { locale } = useLanguage();
  const isEn = locale === 'en';
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const typingTimerRef = useRef<number | null>(null);

  // Step state
  const [step, setStep] = useState<1 | 2>(1);

  // Step 1 form state
  const [nama, setNama] = useState('');
  const [telepon, setTelepon] = useState('');
  const [bisnis, setBisnis] = useState('');
  const [selectedIndustryId, setSelectedIndustryId] = useState<string>('');
  const [setuju, setSetuju] = useState(false);
  const [website, setWebsite] = useState(''); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{
    nama?: boolean;
    telepon?: boolean;
    bisnis?: boolean;
    industri?: boolean;
    setuju?: boolean;
  }>({});

  // Step 2 chat state
  const [lead, setLead] = useState<LeadInfo | null>(null);
  const [activeIndustry, setActiveIndustry] = useState<DemoIndustryItem | null>(null);
  const [messages, setMessages] = useState<ChatBubble[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const sessionIdRef = useRef<string>('');

  // Escape handler
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeModal]);

  // Lock body scroll & focus management
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => closeBtnRef.current?.focus());
    } else {
      document.body.style.overflow = '';
      if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current);
      setStep(1);
      setSubmitting(false);
      setErrors({});
      setMessages([]);
      setIsTyping(false);
      setChatInput('');
    }
    return () => {
      document.body.style.overflow = '';
      if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current);
    };
  }, [isOpen]);

  // Auto-scroll chat thread to bottom
  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const queueBotReply = (text: string, delayMs = 600) => {
    if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current);
    setIsTyping(true);
    typingTimerRef.current = window.setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}-${Math.random()}`, who: 'bot', text },
      ]);
    }, delayMs);
  };

  const openIndustryChat = (industryId: string, leadData: LeadInfo) => {
    const ind = DEMO_INDUSTRIES.find((item) => item.id === industryId) || DEMO_INDUSTRIES[0];
    sessionIdRef.current = `demo-${ind.id}-${Date.now()}`;
    setActiveIndustry(ind);
    setMessages([]);
    const firstName = leadData.nama.trim().split(/\s+/)[0] || leadData.nama;
    queueBotReply(
      isEn
        ? `Hi ${firstName}! 👋 I’m the AI CS assistant for ${leadData.bisnis}. Try asking a question like your customers usually do — or pick an example below.`
        : `Halo ${firstName}! 👋 Saya AI CS untuk ${leadData.bisnis}. Coba bertanya seperti pelanggan Anda biasanya — atau pilih contoh di bawah.`,
      450
    );
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanNama = nama.trim();
    const cleanBisnis = bisnis.trim();
    const normalizedPhone = normalizeIndonesianPhone(telepon);
    const chosenInd = DEMO_INDUSTRIES.find((i) => i.id === selectedIndustryId);

    const nextErr = {
      nama: !cleanNama,
      telepon: !normalizedPhone,
      bisnis: !cleanBisnis,
      industri: !chosenInd,
      setuju: !setuju,
    };
    setErrors(nextErr);
    if (Object.values(nextErr).some(Boolean) || !chosenInd || !normalizedPhone) return;

    const payload = {
      nama: cleanNama,
      telepon: normalizedPhone,
      bisnis: cleanBisnis,
      industri: chosenInd.label,
      industri_id: chosenInd.id,
      persetujuan: true,
      sumber: 'website-demo',
      halaman: window.location.href,
      website,
    };

    const leadInfo: LeadInfo = {
      nama: cleanNama,
      telepon: normalizedPhone,
      bisnis: cleanBisnis,
      industri: chosenInd.label,
      industri_id: chosenInd.id,
    };

    setSubmitting(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (!res.ok) {
        const errText = await res.text().catch(() => '');
        console.warn(`Webhook n8n merespons HTTP ${res.status}:`, errText);
      }
    } catch (err) {
      console.warn('Lead gagal terkirim ke n8n:', err);
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
    }

    setLead(leadInfo);
    setStep(2);
    openIndustryChat(chosenInd.id, leadInfo);
  };

  const extractWebhookReply = (rawText: string): string | null => {
    const trimmed = rawText.trim();
    if (!trimmed) return null;
    try {
      const parsed = JSON.parse(trimmed);
      const item = Array.isArray(parsed) ? parsed[0] : parsed;
      if (typeof item === 'string' && item.trim()) return item.trim();
      const candidate =
        item?.reply ??
        item?.output ??
        item?.response ??
        item?.text ??
        item?.message ??
        item?.answer;
      if (typeof candidate === 'string' && candidate.trim()) return candidate.trim();
      return null;
    } catch {
      return trimmed.startsWith('<') ? null : trimmed;
    }
  };

  const dispatchChatMessage = async (text: string, fallbackReply: string) => {
    if (!text || isTyping || !activeIndustry || !lead) return;

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, who: 'user', text }]);

    if (N8N_CHAT_WEBHOOK_URL) {
      setIsTyping(true);
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 25000);
      try {
        const res = await fetch(N8N_CHAT_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: text,
            industri_id: activeIndustry.id,
            industri: activeIndustry.label,
            bisnis: lead.bisnis,
            nama: lead.nama,
            telepon: lead.telepon,
            locale,
            session_id: sessionIdRef.current || `demo-${activeIndustry.id}`,
          }),
          signal: controller.signal,
        });
        const rawBody = await res.text().catch(() => '');
        if (!res.ok) {
          console.warn(`Webhook chat n8n merespons HTTP ${res.status}:`, rawBody);
        } else {
          const replyText = extractWebhookReply(rawBody);
          if (replyText) {
            setIsTyping(false);
            setMessages((prev) => [
              ...prev,
              { id: `b-${Date.now()}-${Math.random()}`, who: 'bot', text: replyText },
            ]);
            return;
          }
          console.warn('Webhook chat n8n merespons 200 tanpa field balasan:', rawBody);
        }
      } catch (err) {
        console.warn('Chat AI fallback digunakan:', err);
      } finally {
        window.clearTimeout(timeoutId);
      }
    }

    queueBotReply(fallbackReply, 850);
  };

  const handleQuickAsk = (question: string, answer: string) => {
    void dispatchChatMessage(question, answer);
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text || isTyping || !activeIndustry || !lead) return;

    setChatInput('');
    await dispatchChatMessage(
      text,
      isEn
        ? `Thank you! In the full version, AI will answer "${text}" using ${lead.bisnis}’s live knowledge base. Our team will reach out via WhatsApp for a full walkthrough.`
        : `Terima kasih! Di versi penuh, AI akan menjawab "${text}" berdasarkan data ${lead.bisnis}. Tim kami akan menghubungi Anda via WhatsApp untuk demo lengkap.`
    );
  };

  if (!isOpen) return null;

  return (
    <div
      className="rp-demo-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-title"
    >
      <div className="rp-demo-overlay" onClick={closeModal} />

      <div className="rp-demo-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="rp-demo-ticks" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="rp-demo-glow" aria-hidden="true" />

        {/* Header Modal */}
        <header className="rp-demo-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span id="demo-title" style={{ fontSize: '15px', color: 'var(--rp-heading)' }}>
              AI CS{' '}
              <span style={{ fontWeight: 300, fontStyle: 'italic', color: 'var(--rp-mist)' }}>
                Demo
              </span>
            </span>
            <span className="rp-demo-live-pill">
              <span className="rp-demo-ping-wrap" aria-hidden="true">
                <span className="rp-demo-ping-ring" />
                <span className="rp-demo-ping-dot" />
              </span>
              Live
            </span>
          </div>

          {/* Penanda Langkah */}
          <ol className="rp-demo-steps" aria-label={isEn ? 'Demo steps' : 'Langkah demo'}>
            <li style={{ color: step === 1 ? 'var(--rp-jade)' : 'var(--rp-muted)' }}>
              {isEn ? '01 About you' : '01 Kenalan'}
            </li>
            <li
              aria-hidden="true"
              style={{ width: '2rem', height: '1px', backgroundColor: 'var(--rp-border-strong)' }}
            />
            <li style={{ color: step === 2 ? 'var(--rp-jade)' : 'var(--rp-muted)' }}>
              {isEn ? '02 Try chat' : '02 Coba chat'}
            </li>
          </ol>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeModal}
            aria-label={isEn ? 'Close demo' : 'Tutup demo'}
            className="rp-demo-close"
          >
            &#10005;
          </button>
        </header>

        <div className="rp-demo-body">
          {step === 1 ? (
            /* ===== LANGKAH 1: KENALAN ===== */
            <section className="rp-demo-step1">
              {/* Kiri (desktop) */}
              <div className="rp-demo-intro-col">
                <div>
                  <div className="rp-demo-eyebrow">
                    <span className="rp-demo-eyebrow-line" aria-hidden="true" />
                    <span>{isEn ? 'Before we start' : 'Sebelum mulai'}</span>
                  </div>
                  <h2 className="rp-demo-h2">
                    {isEn ? 'Experience AI CS' : 'Rasakan AI CS'}
                    <br />
                    <span className="rp-demo-jade-italic">
                      {isEn ? 'for your business.' : 'untuk bisnis Anda.'}
                    </span>
                  </h2>
                  <p
                    style={{
                      marginTop: '1.5rem',
                      maxWidth: '22rem',
                      fontSize: '15px',
                      lineHeight: 1.65,
                      color: 'var(--rp-mist)',
                    }}
                  >
                    {isEn
                      ? 'Tell us a little about your business — the demo conversation will adapt to the industry you choose.'
                      : 'Ceritakan sedikit tentang bisnis Anda — percakapan demo akan menyesuaikan dengan industri yang Anda pilih.'}
                  </p>
                </div>

                <ul className="rp-demo-perks">
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ color: 'var(--rp-jade)' }} aria-hidden="true">&#8627;</span>
                    <span>{isEn ? 'Free, no credit card required' : 'Gratis, tanpa kartu kredit'}</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ color: 'var(--rp-jade)' }} aria-hidden="true">&#8627;</span>
                    <span>{isEn ? 'Tailored to your industry' : 'Simulasi sesuai industri Anda'}</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ color: 'var(--rp-jade)' }} aria-hidden="true">&#8627;</span>
                    <span>{isEn ? 'Secure data, PDP Law compliant' : 'Data aman, sesuai UU PDP'}</span>
                  </li>
                </ul>
              </div>

              {/* Kanan: Form */}
              <form onSubmit={handleLeadSubmit} noValidate className="rp-demo-form-col">
                <h2 className="rp-demo-h2-mobile">
                  {isEn ? 'Experience AI CS ' : 'Rasakan AI CS '}
                  <span className="rp-demo-jade-italic">
                    {isEn ? 'for your business.' : 'untuk bisnis Anda.'}
                  </span>
                </h2>

                <div className="rp-demo-fields-grid">
                  <label>
                    <span className="rp-demo-label">{isEn ? 'Full name' : 'Nama lengkap'}</span>
                    <input
                      name="nama"
                      autoComplete="name"
                      placeholder="Budi Santoso"
                      value={nama}
                      onChange={(e) => {
                        setNama(e.target.value);
                        if (errors.nama) setErrors((p) => ({ ...p, nama: false }));
                      }}
                      className={`rp-demo-input ${errors.nama ? 'is-invalid' : ''}`}
                      required
                    />
                    {errors.nama && (
                      <span className="rp-demo-err">
                        {isEn ? 'Full name is required.' : 'Nama wajib diisi.'}
                      </span>
                    )}
                  </label>

                  <label>
                    <span className="rp-demo-label">{isEn ? 'WhatsApp number' : 'Nomor WhatsApp'}</span>
                    <div className="rp-demo-phone-wrap">
                      <span className="rp-demo-phone-prefix">+62</span>
                      <input
                        name="telepon"
                        type="tel"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={15}
                        autoComplete="tel-national"
                        placeholder="81234567890"
                        value={telepon}
                        onKeyDown={(e) => {
                          if (
                            e.key.length === 1 &&
                            !/^\d$/.test(e.key) &&
                            !e.ctrlKey &&
                            !e.metaKey &&
                            !e.altKey
                          ) {
                            e.preventDefault();
                          }
                        }}
                        onChange={(e) => {
                          const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 15);
                          setTelepon(digitsOnly);
                          if (errors.telepon) setErrors((p) => ({ ...p, telepon: false }));
                        }}
                        className={`rp-demo-input ${errors.telepon ? 'is-invalid' : ''}`}
                        required
                      />
                    </div>
                    {errors.telepon && (
                      <span className="rp-demo-err">
                        {isEn
                          ? 'Enter a valid number (9–13 digits).'
                          : 'Masukkan nomor yang valid (9–13 digit).'}
                      </span>
                    )}
                  </label>

                  <label className="rp-demo-field-full">
                    <span className="rp-demo-label">{isEn ? 'Business name' : 'Nama bisnis'}</span>
                    <input
                      name="bisnis"
                      autoComplete="organization"
                      placeholder={isEn ? 'Acme Retail Group' : 'Toko Sinar Jaya'}
                      value={bisnis}
                      onChange={(e) => {
                        setBisnis(e.target.value);
                        if (errors.bisnis) setErrors((p) => ({ ...p, bisnis: false }));
                      }}
                      className={`rp-demo-input ${errors.bisnis ? 'is-invalid' : ''}`}
                      required
                    />
                    {errors.bisnis && (
                      <span className="rp-demo-err">
                        {isEn ? 'Business name is required.' : 'Nama bisnis wajib diisi.'}
                      </span>
                    )}
                  </label>
                </div>

                {/* Industri Chips */}
                <fieldset style={{ marginTop: '2rem', border: 0, padding: 0 }}>
                  <legend className="rp-demo-label">{isEn ? 'Industry' : 'Industri'}</legend>
                  <div className="rp-demo-chips">
                    {DEMO_INDUSTRIES.map((ind) => {
                      const active = selectedIndustryId === ind.id;
                      return (
                        <button
                          key={ind.id}
                          type="button"
                          onClick={() => {
                            setSelectedIndustryId(ind.id);
                            if (errors.industri) setErrors((p) => ({ ...p, industri: false }));
                          }}
                          className={`rp-demo-chip ${active ? 'is-on' : ''}`}
                          aria-pressed={active}
                        >
                          {isEn ? ind.labelEn : ind.label}
                        </button>
                      );
                    })}
                  </div>
                  {errors.industri && (
                    <span className="rp-demo-err">
                      {isEn ? 'Please select an industry.' : 'Pilih salah satu industri.'}
                    </span>
                  )}
                </fieldset>

                {/* Honeypot anti-spam */}
                <input
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  style={{ position: 'absolute', left: '-9999px' }}
                />

                {/* Persetujuan */}
                <label
                  style={{
                    marginTop: '2rem',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                    fontSize: '13px',
                    lineHeight: 1.6,
                    color: 'var(--rp-mist)',
                    cursor: 'pointer',
                  }}
                >
                  <input
                    name="setuju"
                    type="checkbox"
                    checked={setuju}
                    onChange={(e) => {
                      setSetuju(e.target.checked);
                      if (errors.setuju) setErrors((p) => ({ ...p, setuju: false }));
                    }}
                    style={{ marginTop: '3px', width: '16px', height: '16px', accentColor: 'var(--rp-jade)' }}
                  />
                  <span>
                    {isEn ? (
                      <>
                        I agree that Respon Pintar may use this information to contact me regarding
                        the demo, in accordance with the{' '}
                        <Link
                          to="/privacy"
                          onClick={closeModal}
                          style={{
                            color: 'var(--rp-heading)',
                            textDecoration: 'underline',
                            textUnderlineOffset: '4px',
                            textDecorationColor: 'var(--rp-jade-border)',
                          }}
                        >
                          Privacy Policy
                        </Link>
                        .
                      </>
                    ) : (
                      <>
                        Saya setuju data ini digunakan Respon Pintar untuk menghubungi saya terkait
                        demo, sesuai{' '}
                        <Link
                          to="/privacy"
                          onClick={closeModal}
                          style={{
                            color: 'var(--rp-heading)',
                            textDecoration: 'underline',
                            textUnderlineOffset: '4px',
                            textDecorationColor: 'var(--rp-jade-border)',
                          }}
                        >
                          Kebijakan Privasi
                        </Link>
                        .
                      </>
                    )}
                  </span>
                </label>
                {errors.setuju && (
                  <span className="rp-demo-err">
                    {isEn
                      ? 'Please check the consent box to continue.'
                      : 'Centang persetujuan untuk melanjutkan.'}
                  </span>
                )}

                {/* Submit Row */}
                <div className="rp-demo-submit-row">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="rp-demo-submit-btn"
                  >
                    <span>
                      {submitting
                        ? isEn
                          ? 'Preparing demo…'
                          : 'Menyiapkan demo…'
                        : isEn
                          ? 'Start demo'
                          : 'Mulai demo'}
                    </span>
                    <span className="rp-demo-submit-circle" aria-hidden="true">&rarr;</span>
                  </button>
                  <span
                    style={{
                      fontFamily: 'var(--rp-font-mono)',
                      fontSize: '10px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.2em',
                      color: 'var(--rp-muted)',
                    }}
                  >
                    &plusmn; {isEn ? '30 seconds' : '30 detik'}
                  </span>
                </div>
              </form>
            </section>
          ) : (
            /* ===== LANGKAH 2: COBA CHAT ===== */
            <section className="rp-demo-step2">
              {/* Sidebar Industri (desktop) */}
              <aside className="rp-demo-sidebar">
                <div
                  style={{
                    fontFamily: 'var(--rp-font-mono)',
                    fontSize: '10px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.25em',
                    color: 'var(--rp-muted)',
                    marginBottom: '1.25rem',
                  }}
                >
                  {isEn ? 'Industries' : 'Industri'}
                </div>
                <nav aria-label={isEn ? 'Choose simulation industry' : 'Pilih industri simulasi'}>
                  {DEMO_INDUSTRIES.map((ind, idx) => {
                    const isCurrent = activeIndustry?.id === ind.id;
                    return (
                      <button
                        key={ind.id}
                        type="button"
                        onClick={() => lead && openIndustryChat(ind.id, lead)}
                        className={`rp-demo-ind-btn ${isCurrent ? 'is-on' : ''}`}
                        aria-pressed={isCurrent}
                      >
                        <span className="rp-demo-ind-num">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{isEn ? ind.labelEn : ind.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </aside>

              {/* Area Chat */}
              <div className="rp-demo-chat-col">
                <div className="rp-demo-chat-head">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span className="rp-demo-ai-avatar" aria-hidden="true">AI</span>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--rp-heading)' }}>
                        ResPin AI ·{' '}
                        <span style={{ fontWeight: 400, color: 'var(--rp-mist)' }}>{lead?.bisnis}</span>
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--rp-font-mono)',
                          fontSize: '9px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.2em',
                          color: 'var(--rp-jade)',
                          marginTop: '2px',
                        }}
                      >
                        {(isEn ? activeIndustry?.labelEn : activeIndustry?.label)} · online
                      </div>
                    </div>
                  </div>
                  <span
                    className="hidden sm:block"
                    style={{
                      fontFamily: 'var(--rp-font-mono)',
                      fontSize: '9px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.2em',
                      color: 'var(--rp-muted)',
                    }}
                  >
                    {N8N_CHAT_WEBHOOK_URL ? 'AI Live' : isEn ? 'Simulation' : 'Simulasi'}
                  </span>
                </div>

                {/* Thread Pesan */}
                <div ref={threadRef} className="rp-demo-thread" aria-live="polite">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`rp-demo-msg ${
                        m.who === 'user' ? 'rp-demo-msg-user' : 'rp-demo-msg-bot'
                      }`}
                    >
                      {m.text}
                    </div>
                  ))}

                  {isTyping && (
                    <div
                      className="rp-demo-typing"
                      role="status"
                      aria-label={isEn ? 'AI is typing' : 'AI sedang mengetik'}
                    >
                      <span className="rp-demo-dot" />
                      <span className="rp-demo-dot" />
                      <span className="rp-demo-dot" />
                    </div>
                  )}
                </div>

                {/* Chip Contoh Pertanyaan */}
                {activeIndustry && (
                  <div className="rp-demo-quick">
                    {(isEn ? activeIndustry.samplesEn : activeIndustry.samples).map(([ask, ans]) => (
                      <button
                        key={ask}
                        type="button"
                        onClick={() => handleQuickAsk(ask, ans)}
                        className="rp-demo-chip"
                      >
                        {ask}
                      </button>
                    ))}
                  </div>
                )}

                {/* Input Composer */}
                <form onSubmit={handleSendChat} className="rp-demo-composer">
                  <input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={
                      isEn
                        ? 'Type a question like your customer…'
                        : 'Tulis pertanyaan seperti pelanggan Anda…'
                    }
                    autoComplete="off"
                    aria-label={isEn ? 'Write a message for the AI demo' : 'Tulis pesan untuk AI demo'}
                    className="rp-demo-composer-input"
                  />
                  <button
                    type="submit"
                    disabled={!chatInput.trim() || isTyping}
                    aria-label={isEn ? 'Send' : 'Kirim'}
                    className="rp-demo-send-btn"
                  >
                    &rarr;
                  </button>
                </form>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
