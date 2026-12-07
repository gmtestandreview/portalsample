import type { StandardPathwayFooterProps } from './types';

const StandardPathwayFooter = (props: Readonly<StandardPathwayFooterProps>) => {
  const { linkDescription } = props;
  return (
    <span className='standard-pathway-footer'>
      <i className='icon standard-pathway-icon-spacer' aria-hidden='true' />
      {/* <img src={IconExternalLink} alt={linkDescription} className='me-3 link' /> */}
      <span>{linkDescription}</span>
    </span>
  );
};

export default StandardPathwayFooter;
