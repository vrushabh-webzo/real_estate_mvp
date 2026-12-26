import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import PageTransition from '../../components/common/PageTransition';

const OFFICES = [
  {
    city: 'New York · Tribeca',
    address: '418 Greenwich Street, Penthouse Atelier, NY 10013',
    phone: '+1 (212) 555-0194',
    email: 'tribeca@aurelia-estates.example'
  },
  {
    city: 'Milan · Brera',
    address: 'Via Solferino 18, 20121 Milano MI, Italy',
    phone: '+39 02 5550 1842',
    email: 'milano@aurelia-estates.example'
  },
  {
    city: 'Big Sur · Coastline',
    address: 'Highway 1, Milepost 44 Private Pavilion, CA 93920',
    phone: '+1 (831) 555-0148',
    email: 'bigsur@aurelia-estates.example'
  }
];

export default function ContactPage() {
  const [subject, setSubject] = useState('Private Viewing');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 10) {
      setError('Please complete your name, a valid email address, and a brief message (10+ characters).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <PageTransition>
      <div className="pt-28 md:pt-32 pb-[clamp(4rem,8vw,7rem)]">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'Contact' }]} />

          <div className="max-w-[720px] mb-12">
            <div className="eyebrow eyebrow-olive mb-3.5">
              Private Advisory Desk
            </div>
            <h1 className="display-section mb-4">
              Connect With Our Senior Partners.
            </h1>
            <p className="text-sage text-[1.02rem] leading-[1.8]">
              Whether arranging a private residence viewing, requesting architectural dossiers, or
              discussing bespoke commissioning, our offices operate by appointment worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-16 items-start mb-16">
            {/* Enquiry Form */}
            <div className="bg-alabaster border border-charcoal/10 p-7 md:p-12">
              {submitted ? (
                <div className="py-6">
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

            {/* Office Locations & Architectural Map Presentation */}
            <div className="grid gap-5">
              {OFFICES.map((o) => (
                <div
                  key={o.city}
                  className="p-6 bg-stone border border-charcoal/10"
                >
                  <h3 className="font-serif text-2xl mb-2">
                    {o.city}
                  </h3>
                  <div className="grid gap-2 text-[0.88rem] text-sage">
                    <span className="flex items-center gap-2">
                      <MapPin size={15} className="text-olive shrink-0" /> {o.address}
                    </span>
                    <span className="flex items-center gap-2">
                      <Phone size={15} className="text-olive shrink-0" /> {o.phone}
                    </span>
                    <span className="flex items-center gap-2">
                      <Mail size={15} className="text-olive shrink-0" /> {o.email}
                    </span>
                  </div>
                </div>
              ))}

              <div className="p-6 bg-obsidian text-ivory">
                <div className="eyebrow mb-2">
                  Global Coordinates
                </div>
                <div className="font-serif text-[1.35rem] mb-1.5">
                  New York · Milan · Big Sur · Lake Como · Mallorca · Kyoto
                </div>
                <p className="text-[0.84rem] text-ivory/70">
                  Private aviation &amp; helicopter transfers coordinated upon confirmed dossier
                  appointment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
