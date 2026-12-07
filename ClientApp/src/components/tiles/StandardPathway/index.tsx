import { Link } from 'react-router';
import BodyText from '../../BodyText';
import type {
  StandardBasePathwayProps,
  StandardExternalPathwayProps,
  StandardInternalPathwayProps,
  StandardPathwayProps,
} from './types';
import StandardFooter from './StandardFooter';
import DigitalIdentityFooter from './DigitalIdentityFooter';

const StandardPathwayBody = (props: Readonly<StandardBasePathwayProps>) => {
  const { title, bodyText, linkDescription, digitalIdentity } = props;
  return (
    <>
      <div className='standard-pathway-body'>
        <h3 className='standard-pathway-title'>{title}</h3>
        {bodyText ? (
          <div className='standard-pathway-description'>
            <BodyText>{bodyText}</BodyText>
          </div>
        ) : null}
      </div>
      {digitalIdentity ? (
        <DigitalIdentityFooter linkDescription={linkDescription} />
      ) : (
        <StandardFooter linkDescription={linkDescription} />
      )}
    </>
  );
};

const ExternalStandardPathway = (
  props: Readonly<StandardExternalPathwayProps>,
) => {
  const { target, linkHref, ...rest } = props;

  const rel = target === '_blank' ? 'noopener noreferrer nofollow' : undefined;

  return (
    <a className='standard-pathway' target={target} href={linkHref} rel={rel}>
      {target === '_blank' && (
        <span className='visually-hidden'> Opens in a new tab</span>
      )}
      <StandardPathwayBody {...rest} />
    </a>
  );
};

const InternalStandardPathway = (
  props: Readonly<StandardInternalPathwayProps>,
) => {
  const { to, ...rest } = props;
  return (
    <Link className='standard-pathway' to={to} data-pii='login'>
      <StandardPathwayBody {...rest} />
    </Link>
  );
};

/** Renders a pathway card with its content and destination link. */
const StandardPathway = (props: Readonly<StandardPathwayProps>) => {
  const { type } = props;

  if (type === 'external') {
    return <ExternalStandardPathway {...props} />;
  }
  return <InternalStandardPathway {...props} />;
};

export default StandardPathway;
