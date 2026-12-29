import { useRef } from 'react';

import { css } from '../../../styled-system/css';
import { Link, type LinkHoverHandle } from '../../components/Link';

import { PhotographyPreview } from './PhotographyPreview';

export function PhotographySectionLink() {
  const linkRef = useRef<LinkHoverHandle>(null);

  return (
    <>
      <Link to="/photography" ref={linkRef} className={css({ fontSize: 'sm' })}>
        Explore my photography →
      </Link>
      <PhotographyPreview
        onMouseEnter={() => linkRef.current?.setHoverState(true)}
        onMouseLeave={() => linkRef.current?.setHoverState(false)}
      />
    </>
  );
}
