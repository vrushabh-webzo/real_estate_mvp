import DemoNotice from '../common/DemoNotice';
import { Box } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PropertyEnquiryPanel({
  property,
  sent,
  error,
  name,
  email,
  message,
  onNameChange,
  onEmailChange,
  onMessageChange,
  onSubmit,
  onOpenInquiry
}) {
  return (
    <aside className="lg:sticky lg:top-24 w-full">
      <div className="bg-alabaster border border-charcoal/10 p-6 md:p-9">
        <div className="eyebrow eyebrow-olive mb-2.5">Interactive Experience</div>
        <h3 className="display-sub mb-2.5">Explore in Real-Time 3D</h3>
        <p className="text-[0.88rem] text-sage mb-4">
          Inspect spatial proportions, room transitions, and daylighting in our WebGL apartment viewer.
        </p>
        <Link to="/virtual-tour" className="btn-champagne w-full mb-6">
          <Box size={16} />
          <span>Launch 3D Virtual Tour</span>
        </Link>

        <div className="border-t border-charcoal/10 pt-5">
          <h4 className="font-serif text-[1.4rem] mb-3">Request Dossier</h4>
          {sent ? (
            <div className="p-4 bg-ivory border border-charcoal/10">
<DemoNotice />
              <strong className="block mb-1.5">Request Prepared</strong>
              <p className="text-[0.85rem] text-sage">
                Thank you, {name}. Your enquiry for {property.title} was validated locally
                (frontend-only demonstration).
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-3">
              <input
                className="editorial-input"
                type="text"
                placeholder="Full Name"
                required
                value={name}
                onChange={(event) => onNameChange(event.target.value)}
              />
              <input
                className="editorial-input"
                type="email"
                placeholder="Email Address"
                required
                value={email}
                onChange={(event) => onEmailChange(event.target.value)}
              />
              <textarea
                className="editorial-textarea"
                rows={3}
                placeholder="Questions or preferred viewing dates..."
                value={message}
                onChange={(event) => onMessageChange(event.target.value)}
              />
              {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
              <button type="submit" className="btn-primary w-full">Prepare Private Enquiry</button>
              <button type="button" className="btn-outline w-full" onClick={() => onOpenInquiry(property)}>
                Open Concierge Modal
              </button>
            </form>
          )}
        </div>
      </div>
    </aside>
  );
}
