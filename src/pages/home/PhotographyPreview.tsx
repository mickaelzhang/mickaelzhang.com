import type { ComponentPropsWithoutRef } from 'react';

import { css } from '../../../styled-system/css';
import { FEATURED_PHOTOS } from '../photography/photos';
import { Polaroid } from '../photography/Polaroid';

type PhotographyPreviewProps = Pick<
  ComponentPropsWithoutRef<'div'>,
  'onMouseEnter' | 'onMouseLeave'
>;

export function PhotographyPreview(props: PhotographyPreviewProps) {
  return (
    <div
      {...props}
      className={css({
        display: 'flex',
        alignItems: 'center',
        width: 'min(340px, 100%)',
        mt: 4,
        '& > a': {
          flex: '0 0 38%',
          position: 'relative',
          transition: 'transform 220ms ease, box-shadow 220ms ease',
        },
        '& > a + a': { marginLeft: '-7%' },
        '& > a:first-child': { transform: 'rotate(-8deg)', zIndex: 1 },
        '& > a:nth-child(2)': {
          transform: 'translateY(-4px) rotate(3deg)',
          zIndex: 2,
        },
        '& > a:last-child': { transform: 'rotate(8deg)', zIndex: 0 },
        '&:hover > a:first-child, &:focus-within > a:first-child': {
          transform: 'translateX(-10px) rotate(-6deg)',
        },
        '&:hover > a:last-child, &:focus-within > a:last-child': {
          transform: 'translateX(14px) rotate(6deg)',
        },
        '&:hover > a:nth-child(2), &:focus-within > a:nth-child(2)': {
          transform: 'translateY(-6px) rotate(-2deg)',
        },
        '& > a:focus-visible': { zIndex: 3 },
      })}
    >
      {FEATURED_PHOTOS.map((photo) => (
        <Polaroid key={photo.fileName} fileName={photo.fileName} />
      ))}
    </div>
  );
}
