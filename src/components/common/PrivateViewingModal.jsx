import DemoNotice from './DemoNotice';
import { sendEnquiry, SEND_ERROR } from '../../utils/sendEnquiry';
import { isValidEmail } from '../../utils/validation';
import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { PROPERTIES } from '../../data/properties';

export default function PrivateViewingModal({ property, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [selectedTitle, setSelectedTitle] = useState(property?.title || PROPERTIES[0].title);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !isValidEmail(email)) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    try {
      await sendEnquiry({ property: selectedTitle, name, email, notes });
      setSubmitted(true);
    } catch {
      setError(SEND_ERROR);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Private Viewing Request"
      onClick={onClose}
      className="fixed inset-0 z-[140] bg-obsidian/70 backdrop-blur-sm flex items-center justify-center p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-[min(560px,100%)] relative bg-alabaster text-charcoal border border-charcoal/10 p-6 md:p-10 shadow-[0_30px_70px_rgba(24,33,29,0.25)]"
      >
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 border border-charcoal/15 inline-flex items-center justify-center hover:border-olive transition-colors"
        >
          <X size={17} />
        </button>

        {submitted ? (
          <div className="text-center py-4 px-2">
<DemoNotice />
            <CheckCircle2 size={42} className="text-olive mx-auto mb-4" />
            <div className="eyebrow justify-center mb-2.5">
              Preview Confirmed (Frontend Demo)
            </div>
            <h3 className="display-sub mb-2.5">
              Dossier Summary Prepared
            </h3>
            <p className="text-sage text-[0.92rem] mb-6">
              Thank you, {name}. Your private viewing request for <strong>{selectedTitle}</strong>{' '}
              has been validated locally for <strong>{email}</strong>. No server transmission was
              made in this frontend-only preview.
            </p>
            <button type="button" className="btn-primary" onClick={onClose}>
              Return to Portfolio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-3.5">
            <div className="eyebrow">Concierge Desk</div>
            <h3 className="display-sub mb-0.5">
              Request a Private Viewing
            </h3>
            <p className="text-sage text-[0.88rem] mb-1.5">
              Arrange a discreet on-site architectural walkthrough or live guided 3D session.
            </p>

            <select
              className="editorial-select"
              value={selectedTitle}
              onChange={(e) => setSelectedTitle(e.target.value)}
            >
              {PROPERTIES.map((p) => (
                <option key={p.id} value={p.title}>
                  {p.title} — {p.location}
                </option>
              ))}
            </select>

            <input
              className="editorial-input"
              type="text"
              placeholder="Full Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="editorial-input"
              type="email"
              placeholder="Private Email Address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <textarea
              className="editorial-textarea"
              rows={3}
              placeholder="Preferred dates, transfer requirements, or architectural questions..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            {error && (
              <p className="text-[#9e3b33] text-[0.82rem]">{error}</p>
            )}

            <button type="submit" className="btn-primary mt-1">
              Prepare Viewing Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
