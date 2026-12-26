import DemoNotice from '../common/DemoNotice';
import { sendEnquiry, SEND_ERROR } from '../../utils/sendEnquiry';
import { isValidEmail } from '../../utils/validation';
import { useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';

export default function ContactInquiryForm() {
  const [subject, setSubject] = useState('Private Viewing');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !isValidEmail(email) || message.trim().length < 10) {
      setError('Please complete your name, a valid email address, and a brief message (10+ characters).');
      return;
    }
    setError('');
    try {
      await sendEnquiry({ subject, name, email, phone, message });
      setSubmitted(true);
    } catch {
      setError(SEND_ERROR);
    }
  };

  return (
    <div className="bg-alabaster border border-charcoal/10 p-7 md:p-12">
      {submitted ? (
        <div className="py-6">
<DemoNotice />
          <CheckCircle2 size={42} className="text-olive mb-4" />
          <div className="eyebrow eyebrow-olive mb-2.5">
            Frontend Validation Complete
          </div>
          <h2 className="display-sub mb-3">
            Inquiry Summary Prepared
          </h2>
          <p className="text-sage leading-relaxed mb-6">
            Thank you, <strong>{name}</strong>. Your inquiry regarding{' '}
            <strong>{subject}</strong> has been validated on the client side for{' '}
            <strong>{email}</strong>. Because this is a frontend-only experience, no message
            was transmitted to a backend server.
          </p>
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              setSubmitted(false);
              setMessage('');
            }}
          >
            Prepare Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-4">
          <h2 className="display-sub mb-1">
            Direct Inquiry
          </h2>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-[0.7rem] tracking-[0.15em] uppercase text-sage mb-1.5"
            >
              Subject
            </label>
            <select
              id="contact-subject"
              className="editorial-select"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              <option value="Private Viewing">Private Viewing</option>
              <option value="3D Guided Session">3D Guided Session</option>
              <option value="Property Acquisition">Property Acquisition</option>
              <option value="Investment & Portfolio Advisory">Investment &amp; Portfolio Advisory</option>
              <option value="Press & Architectural Partnerships">Press &amp; Architectural Partnerships</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-[0.7rem] tracking-[0.15em] uppercase text-sage mb-1.5"
              >
                Full Name *
              </label>
              <input
                id="contact-name"
                type="text"
                className="editorial-input"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="block text-[0.7rem] tracking-[0.15em] uppercase text-sage mb-1.5"
              >
                Email Address *
              </label>
              <input
                id="contact-email"
                type="email"
                className="editorial-input"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="block text-[0.7rem] tracking-[0.15em] uppercase text-sage mb-1.5"
            >
              Telephone (Optional)
            </label>
            <input
              id="contact-phone"
              type="tel"
              className="editorial-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="contact-msg"
              className="block text-[0.7rem] tracking-[0.15em] uppercase text-sage mb-1.5"
            >
              Message *
            </label>
            <textarea
              id="contact-msg"
              rows={4}
              className="editorial-textarea"
              required
              placeholder="Share your preferred destination, timeline, or residence of interest..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          {error && <p className="text-[#9e3b33] text-[0.84rem]">{error}</p>}

          <div className="flex flex-wrap gap-3 mt-1.5">
            <button type="submit" className="btn-primary">
              Submit Inquiry
            </button>
            <a
              href="https://wa.me/12125550194"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
