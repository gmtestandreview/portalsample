import type { PropsWithChildren, ReactNode } from 'react';
import { omitUndefined } from '../../utils/omitUndefined';

const handleHashLinkClick = (
  e: React.MouseEvent<HTMLAnchorElement>,
  id: string,
  scrollToBlock?: 'center' | 'start',
): void => {
  e.preventDefault();

  const linkedElement = document.querySelector<HTMLElement>(
    `[id="${id.replaceAll('#', '')}"]`,
  );

  // if the linked element is within an accordion, expand it and toggle the button
  const accordionHeader = linkedElement?.closest(
    '[class="accordion-collapse collapse"]',
  ) as HTMLElement | null;

  const accordionButton = linkedElement
    ?.closest('[class*="accordion-item"]')
    ?.querySelector(
      '[class="accordion-button collapsed"]',
    ) as HTMLElement | null;

  let waitForAccordionInMs = 0;
  if (accordionHeader && accordionButton) {
    accordionHeader.setAttribute('class', 'accordion-collapse collapse show');
    accordionButton.click();
    waitForAccordionInMs = 300;
  }

  setTimeout(() => {
    linkedElement?.scrollIntoView({
      behavior: 'smooth',
      ...omitUndefined({ block: scrollToBlock }),
    });
    linkedElement?.focus();
  }, waitForAccordionInMs);
};

interface HashLinkProps {
  /** Link content that names the in-page destination. */
  children?: ReactNode;
  /** Hash or element ID to scroll to when the link is activated. */
  to: string;
  /** Additional CSS classes applied to the anchor. */
  className?: string;
  /** Accessible name override for the anchor. */
  aria?: string;
  /** Vertical alignment used when scrolling to the target. */
  scrollToBlock?: 'center' | 'start';
}

/** Scrolls to and focuses an in-page target when activated. */
const HashLink = (props: Readonly<PropsWithChildren<HashLinkProps>>) => {
  const { to: href, className, aria, children, scrollToBlock } = props;
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        handleHashLinkClick(e, href, scrollToBlock);
      }}
      aria-label={aria}
    >
      {children}
    </a>
  );
};

export default HashLink;
