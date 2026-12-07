import type { ReactNode } from 'react';
import HashLink from '../../components/Utilities/hashLink';

type HelpGuideTableOfContentsItem = Readonly<{
  to: string;
  label: ReactNode;
}>;

type HelpGuideTableOfContentsProps = Readonly<{
  items: readonly HelpGuideTableOfContentsItem[];
}>;

const HelpGuideTableOfContents = ({ items }: HelpGuideTableOfContentsProps) => (
  <nav
    id='navigate-page'
    className='mb-4 sticky-top'
    style={{ top: '90px', zIndex: 2 }}
    aria-label='On this page'
  >
    <h2 className='h4'>On this page</h2>
    <div className='menu-wrapper'>
      <ol>
        {items.map(({ to, label }) => (
          <li key={to}>
            <HashLink to={to}>{label}</HashLink>
          </li>
        ))}
      </ol>
    </div>
  </nav>
);

export default HelpGuideTableOfContents;
