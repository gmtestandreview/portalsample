import type { ReactNode } from 'react';

export interface PageContentProps {
  /** Page content placed inside the main landmark. */
  children: ReactNode;
}

/** Centers page content and provides the focusable main landmark. */
const PageContent = ({ children }: Readonly<PageContentProps>) => (
  <main id='main' className='page-content-main' tabIndex={-1}>
    <div className='nmi-content-container page-content-container'>
      <div className='page-content-grid'>
        <div className='page-content-column'>{children}</div>
      </div>
    </div>
  </main>
);

export default PageContent;
