import type { RequestForQuoteDetails } from '../../api/web-api-client';

/**
 * Shows the NMI test officer's contact details beneath a caller-supplied
 * heading. The heading is the only text that differs between the quotation and
 * measurement-report surfaces, so it is a required prop rather than a default.
 */
const NMIContactDetails = (
  props: Readonly<{
    heading: string;
    quotationData: RequestForQuoteDetails | undefined;
  }>,
) => {
  const { heading, quotationData } = props;
  const mailtoSubject = encodeURIComponent(
    `Reviewing Quotation ID: ${quotationData?.quotationIdNum ?? ''}`,
  );

  return (
    <section
      className='mb-3 p-4 bg-light'
      aria-labelledby='nmi-contact-heading'
    >
      <h3 id='nmi-contact-heading' className='h5 mb-0'>
        {heading}
      </h3>
      <dl className='nmi-contact-details'>
        <dt className='-form-label text-nowrap mb-0'>Test officer:</dt>
        <dd className='mb-0 text-break'>{quotationData?.nmiTestOfficerName}</dd>
        <dt className='-form-label mb-0'>Telephone:</dt>
        <dd className='mb-0 text-break'>
          {quotationData?.nmiTestOfficerPhone && (
            <a href={`tel:${quotationData.nmiTestOfficerPhone}`}>
              {quotationData.nmiTestOfficerPhone}
            </a>
          )}
        </dd>
        <dt className='-form-label mb-0'>Email:</dt>
        <dd className='mb-0 text-break'>
          {quotationData?.nmiTestOfficerEmail && (
            <a
              href={`mailto:${quotationData.nmiTestOfficerEmail}?subject=${mailtoSubject}`}
            >
              {quotationData.nmiTestOfficerEmail}
            </a>
          )}
        </dd>
      </dl>
    </section>
  );
};

export default NMIContactDetails;
