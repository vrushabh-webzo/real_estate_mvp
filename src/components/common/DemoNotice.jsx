import { isDemoMode } from '../../utils/sendEnquiry';

export default function DemoNotice() {
  if (!isDemoMode) return null;
  return <p className="text-sm mb-3">Demo mode: this enquiry was not sent.</p>;
}
