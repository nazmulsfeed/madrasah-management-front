import { useState, useEffect } from 'react';
import { Printer, X, FileText, Copy } from 'lucide-react';

const STORAGE_KEY = 'annur_routine_print_prefs_v1';

function loadPrefs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        orientation: parsed.orientation === 'landscape' ? 'landscape' : 'portrait',
        copies: [1, 2, 3].includes(Number(parsed.copies)) ? Number(parsed.copies) : 1,
        includeHeader: parsed.includeHeader !== false,
      };
    }
  } catch {
    // ignore storage errors
  }
  return { orientation: 'portrait', copies: 1, includeHeader: true };
}

export default function RoutinePrintModal({
  isOpen,
  onClose,
  onConfirmPrint,
  modalTitle = 'রুটিন প্রিন্ট সেটিংস',
}) {
  const [orientation, setOrientation] = useState(() => loadPrefs().orientation);
  const [copies, setCopies] = useState(() => loadPrefs().copies);
  const [includeHeader, setIncludeHeader] = useState(() => loadPrefs().includeHeader);

  useEffect(() => {
    if (isOpen) {
      const prefs = loadPrefs();
      setOrientation(prefs.orientation);
      setCopies(prefs.copies);
      setIncludeHeader(prefs.includeHeader);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePrintClick = () => {
    const prefs = { orientation, copies, includeHeader };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore
    }
    onClose();
    onConfirmPrint(prefs);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.58)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1100,
        padding: '16px',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="card animate-scale-up"
        style={{ width: '100%', maxWidth: '490px', padding: '22px 24px', borderRadius: '14px' }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '18px',
            paddingBottom: '12px',
            borderBottom: '1px solid var(--border-color)',
          }}
        >
          <h3 style={{ margin: 0, fontSize: '1.12rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Printer size={20} style={{ color: 'var(--primary)' }} />
            <span>{modalTitle}</span>
          </h3>
          <button type="button" className="btn-icon" onClick={onClose} title="বন্ধ করুন">
            <X size={18} />
          </button>
        </div>

        {/* ১. পৃষ্ঠা বিন্যাস (Orientation) */}
        <div style={{ marginBottom: '18px' }}>
          <label className="form-label" style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: '8px', display: 'block' }}>
            ১. পৃষ্ঠা বিন্যাস (Page Orientation):
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <button
              type="button"
              onClick={() => setOrientation('portrait')}
              style={{
                padding: '11px 12px',
                borderRadius: '10px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                fontWeight: orientation === 'portrait' ? 700 : 500,
                background: orientation === 'portrait' ? 'rgba(15, 118, 110, 0.1)' : 'var(--bg-secondary, #f8fafc)',
                border: orientation === 'portrait' ? '2px solid #0f766e' : '1px solid var(--border-color)',
                color: orientation === 'portrait' ? '#0f766e' : 'var(--text-primary)',
              }}
            >
              <FileText size={20} />
              <span style={{ fontSize: '0.92rem' }}>পোর্ট্রেট (Portrait)</span>
              <span style={{ fontSize: '0.73rem', opacity: 0.8 }}>খাড়া A4 (সুপারিশকৃত)</span>
            </button>

            <button
              type="button"
              onClick={() => setOrientation('landscape')}
              style={{
                padding: '11px 12px',
                borderRadius: '10px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                fontWeight: orientation === 'landscape' ? 700 : 500,
                background: orientation === 'landscape' ? 'rgba(15, 118, 110, 0.1)' : 'var(--bg-secondary, #f8fafc)',
                border: orientation === 'landscape' ? '2px solid #0f766e' : '1px solid var(--border-color)',
                color: orientation === 'landscape' ? '#0f766e' : 'var(--text-primary)',
              }}
            >
              <FileText size={20} style={{ transform: 'rotate(90deg)' }} />
              <span style={{ fontSize: '0.92rem' }}>ল্যান্ডস্কেপ (Landscape)</span>
              <span style={{ fontSize: '0.73rem', opacity: 0.8 }}>আড়াআড়ি চওড়া পাতা</span>
            </button>
          </div>
        </div>

        {/* ২. প্রতি পাতায় কপি সংখ্যা (1, 2, 3 copies) */}
        <div style={{ marginBottom: '18px' }}>
          <label className="form-label" style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: '8px', display: 'block' }}>
            ২. প্রতি পাতায় কপি সংখ্যা:
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            {[
              { val: 1, title: '১ কপি', desc: 'সম্পূর্ণ ১ পাতা' },
              { val: 2, title: '২ কপি', desc: '১ পাতায় ২টি' },
              { val: 3, title: '৩ কপি', desc: '১ পাতায় ৩টি' },
            ].map((opt) => {
              const active = copies === opt.val;
              return (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setCopies(opt.val)}
                  style={{
                    padding: '10px 8px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                    fontWeight: active ? 700 : 500,
                    background: active ? 'rgba(5, 150, 105, 0.1)' : 'var(--bg-secondary, #f8fafc)',
                    border: active ? '2px solid #059669' : '1px solid var(--border-color)',
                    color: active ? '#047857' : 'var(--text-primary)',
                  }}
                >
                  <Copy size={17} />
                  <span style={{ fontSize: '0.92rem' }}>{opt.title}</span>
                  <span style={{ fontSize: '0.72rem', opacity: 0.8 }}>{opt.desc}</span>
                </button>
              );
            })}
          </div>
          {copies > 1 && (
            <div style={{ marginTop: '7px', fontSize: '0.76rem', color: '#047857', fontWeight: 600 }}>
              * প্রতিটি কপিতে মাদরাসা হেডার ও মাঝে কাটার দাগ (✂) যুক্ত থাকবে এবং পাতায় অটো-ফিট হবে।
            </div>
          )}
        </div>

        {/* ৩. অফিশিয়াল হেডার টগল */}
        <div
          style={{
            marginBottom: '20px',
            padding: '10px 14px',
            borderRadius: '10px',
            background: 'var(--bg-secondary, #f8fafc)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>মাদরাসার অফিশিয়াল হেডার</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              আন্-নূর ইসলামিক একাডেমির লোগো, আরবি নাম ও ঠিকানাসহ
            </div>
          </div>
          <input
            type="checkbox"
            checked={includeHeader}
            onChange={(e) => setIncludeHeader(e.target.checked)}
            style={{ width: '18px', height: '18px', accentColor: '#059669', cursor: 'pointer' }}
          />
        </div>

        {/* অ্যাকশন বাটন */}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose} style={{ flex: 1 }}>
            বাতিল
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handlePrintClick}
            style={{ flex: 2, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
          >
            <Printer size={16} /> প্রিন্ট প্রিভিউ শুরু করুন
          </button>
        </div>
      </div>
    </div>
  );
}
