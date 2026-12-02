import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import {
  OPERATIONAL_SCOPE_OPTIONS,
  OperationalScope,
  REGIONAL_OFFICES,
} from '../data/energyData';

interface InquiryModalProps {
  isOpen: boolean;
  initialScope?: OperationalScope;
  initialOffice?: string;
  onClose: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function InquiryModal({
  isOpen,
  initialScope = 'Upstream Drilling & Subsea',
  initialOffice = 'Houston',
  onClose,
}: InquiryModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState<OperationalScope>(initialScope);
  const [office, setOffice] = useState<string>(initialOffice);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setScope(initialScope);
  }, [initialScope]);

  useEffect(() => {
    setOffice(initialOffice);
  }, [initialOffice]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name and title.');
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid corporate email address.');
      return;
    }

    setErrorMsg(null);
    const refCode = `AEP-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setNotes('');
    setErrorMsg(null);
    setSubmittedRef(null);
  };

  const handleClose = () => {
    setErrorMsg(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={handleClose}
      className="fixed inset-0 z-50 bg-navy-950/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-stone rounded-xl max-w-md w-full p-7 sm:p-8 shadow-2xl relative"
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close inquiry dialog"
          className="absolute top-4 right-4 w-11 h-11 rounded-lg flex items-center justify-center text-slate-500 hover:text-navy-900 hover:bg-alabaster transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="text-[10px] uppercase tracking-[0.22em] text-gold-600 font-semibold block mb-1">
          Commercial Desk
        </span>
        <h3
          id="inquiry-modal-title"
          className="font-serif text-2xl font-semibold text-navy-900 mb-2 pr-8"
        >
          Request Project Briefing
        </h3>

        {submittedRef ? (
          <div className="py-4">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-alabaster border border-stone mb-6">
              <CheckCircle2 className="w-5 h-5 text-navy-900 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm text-navy-900">
                <p className="font-semibold mb-1">
                  Briefing request logged ({submittedRef})
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Our {office} regional director will contact {email} within 24 hours regarding{' '}
                  <span className="font-medium text-navy-900">{scope}</span>.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2.5 min-h-[44px] rounded border border-stone hover:bg-alabaster text-navy-900 text-xs uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
              >
                New Request
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-2.5 min-h-[44px] rounded bg-navy-900 hover:bg-navy-800 text-gold-400 text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="text-xs text-slate-600 mb-5 leading-relaxed">
              Connect directly with our senior engineering leadership regarding upcoming EPCM tenders, inspections, or field turnarounds.
            </p>

            {errorMsg && (
              <div
                role="alert"
                className="mb-4 flex items-center gap-2.5 px-3.5 py-2.5 rounded border border-red-300 bg-red-50 text-red-900 text-xs font-medium"
              >
                <AlertCircle className="w-4 h-4 shrink-0 text-red-700" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-[11px] uppercase tracking-wider font-semibold text-navy-800 mb-1"
                >
                  Full Name &amp; Title
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Dr. Marcus Vance, VP Operations"
                  className="w-full px-3.5 py-2.5 text-sm border border-stone rounded focus:outline-none focus:border-gold-500 text-navy-900"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-email"
                  className="block text-[11px] uppercase tracking-wider font-semibold text-navy-800 mb-1"
                >
                  Corporate Email
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@energycorp.com"
                  className="w-full px-3.5 py-2.5 text-sm border border-stone rounded focus:outline-none focus:border-gold-500 text-navy-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inquiry-office"
                    className="block text-[11px] uppercase tracking-wider font-semibold text-navy-800 mb-1"
                  >
                    Regional Desk
                  </label>
                  <select
                    id="inquiry-office"
                    value={office}
                    onChange={(e) => setOffice(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-stone rounded focus:outline-none focus:border-gold-500 bg-white text-navy-900"
                  >
                    {REGIONAL_OFFICES.map((item) => (
                      <option key={item.city} value={item.city}>
                        {item.city}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-scope"
                    className="block text-[11px] uppercase tracking-wider font-semibold text-navy-800 mb-1"
                  >
                    Operational Scope
                  </label>
                  <select
                    id="inquiry-scope"
                    value={scope}
                    onChange={(e) => setScope(e.target.value as OperationalScope)}
                    className="w-full px-3 py-2.5 text-sm border border-stone rounded focus:outline-none focus:border-gold-500 bg-white text-navy-900"
                  >
                    {OPERATIONAL_SCOPE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-notes"
                  className="block text-[11px] uppercase tracking-wider font-semibold text-navy-800 mb-1"
                >
                  Asset Basin or Tender Notes (Optional)
                </label>
                <textarea
                  id="inquiry-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Asset location, target turnaround window, or tender reference"
                  className="w-full px-3.5 py-2 text-sm border border-stone rounded focus:outline-none focus:border-gold-500 text-navy-900 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 min-h-[44px] rounded bg-navy-900 hover:bg-navy-800 text-gold-400 text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
              >
                Submit Executive Inquiry
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
