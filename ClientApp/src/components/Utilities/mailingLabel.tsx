import { useRef, useState } from 'react';
import '../../styles/_media-print.scss';
import { Card, Col, Row } from 'react-bootstrap';
import SecondaryButton from '../Buttons/SecondaryButton';

export interface MailingLabelProps {
  /** Quote identifier printed on the mailing label. */
  quotationIdNum?: string | undefined;
  /** Test officer name shown in the return-address details. */
  nmiTestOfficerName?: string | undefined;
  /** Facility name shown in the return-address details. */
  nmiFacilityName?: string | undefined;
  /** Facility address shown in the return-address details. */
  nmiFacilityAddress?: string | undefined;
  /** Shows the print and copy controls when true. */
  showPrintOrCopy?: boolean | undefined;
}

/**
 * Encapsulates the markup and logic to display, print, and copy the mailing label
 * @param props MailingLabelProps
 * @returns jsx
 */
const MailingLabel = ({
  quotationIdNum,
  nmiTestOfficerName,
  nmiFacilityName,
  nmiFacilityAddress,
  showPrintOrCopy = true,
}: Readonly<MailingLabelProps>) => {
  const printAreaRef = useRef<HTMLDivElement | null>(null);

  const [isCopyClipboard, setIsCopyClipboard] = useState(false);

  /**
   * React-To-Print handle the Print button click
   */
  const handlePrint = () => {
    globalThis.print();
  };

  /**
   * Copies the mailing label text to the clipboard
   */
  const copyToClipboardClick = () => {
    /* v8 ignore next 3 */
    if (!printAreaRef.current) {
      setIsCopyClipboard(false);
      return;
    }

    const textToCopy = printAreaRef.current.innerText;
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        setIsCopyClipboard(true);
      })
      .catch(() => {
        setIsCopyClipboard(false);
      });
  };

  return (
    <Col md={12}>
      <Card className='printable-card mb-4 p-3'>
        <Card.Body>
          <Row>
            <Col
              id='printable-label'
              ref={printAreaRef}
              md={9}
              xl={10}
              className='order-2 order-md-0'
            >
              <p>Deliver to:</p>
              <p>
                {'Quotation ID: '}
                {!!quotationIdNum && quotationIdNum}
              </p>
              <p className='fs-4'>
                <strong>
                  {'ATTN: '}
                  {!!nmiTestOfficerName && nmiTestOfficerName}
                  <br />
                  {!!nmiFacilityName && nmiFacilityName}
                  <br />
                  {!!nmiFacilityAddress && nmiFacilityAddress}
                </strong>
              </p>
            </Col>
            <Col
              md={3}
              xl={2}
              className='d-print-none'
              hidden={!showPrintOrCopy}
            >
              <div className='d-grid gap-2 d-flex flex-md-column justify-content-end text-nowrap -mt-4'>
                <SecondaryButton
                  type='button'
                  className='btn-tertiary'
                  onClick={handlePrint}
                >
                  <i className='icon-printer me-1' aria-hidden='true' />{' '}
                  <span title='Print shipping address label (opens in new window)'>
                    Print
                  </span>{' '}
                  <span className='visually-hidden'>
                    shipping address label
                  </span>
                </SecondaryButton>{' '}
                <SecondaryButton
                  type='button'
                  className='btn-tertiary'
                  onClick={copyToClipboardClick}
                >
                  {isCopyClipboard ? (
                    <>
                      <i className='icon-tick me-1' aria-hidden='true' />
                      <span title='Copied to clipboard!'>Copied!</span>
                    </>
                  ) : (
                    <>
                      <i className='icon-copy me-1' aria-hidden='true' />
                      <span title='Copy to clipboard'>Copy</span>
                    </>
                  )}

                  <span className='visually-hidden'>
                    shipping address label to clipboard
                  </span>
                </SecondaryButton>
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default MailingLabel;
