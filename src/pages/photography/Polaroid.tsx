import { Link as RouterLink } from '@tanstack/react-router';

import { css } from '../../../styled-system/css';
import { PhotographyImage } from '../../components/PhotographyImage';

interface PolaroidProps {
  src: string;
}

export function Polaroid({ src }: PolaroidProps) {
  return (
    <RouterLink
      to="/photography"
      aria-label="Explore photography"
      className={css({
        display: 'block',
        minWidth: 0,
        backgroundColor: '#ffffff',
        padding: '8px',
        paddingBottom: '16px',
        boxShadow: '0 2px 5px rgba(45, 35, 25, 0.16)',
        _focusVisible: {
          outline: '2px solid currentColor',
          outlineOffset: '3px',
        },
      })}
    >
      <PhotographyImage
        src={src}
        alt=""
        className={css({
          width: '100%',
          aspectRatio: '3/4',
        })}
      />
    </RouterLink>
  );
}
