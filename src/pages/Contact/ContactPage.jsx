import Breadcrumbs from '../../components/common/Breadcrumbs';
import PageTransition from '../../components/common/PageTransition';
import ContactInquiryForm from '../../components/pages/Contact/ContactInquiryForm';
import OfficeDirectory from '../../components/pages/Contact/OfficeDirectory';

export default function ContactPage() {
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
            <ContactInquiryForm />
            <OfficeDirectory />
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
