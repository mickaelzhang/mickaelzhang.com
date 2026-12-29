import type { ComponentPropsWithoutRef } from 'react';

import { css, cx } from '../../styled-system/css';

const imageStyles = css({
  display: 'block',
  userSelect: 'none',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

const containerStyles = css({ display: 'block', position: 'relative' });

const overlayStyles = css({
  position: 'absolute',
  inset: 0,
});

export function PhotographyImage({
  src,
  alt,
  className,
  onContextMenu,
  ...props
}: ComponentPropsWithoutRef<'div'> & { src: string; alt: string }) {
  return (
    <div
      {...props}
      className={cx(containerStyles, className)}
      onContextMenu={(event) => {
        event.preventDefault();
        onContextMenu?.(event);
      }}
    >
      <img src={src} alt={alt} draggable={false} className={imageStyles} />
      <div aria-hidden="true" className={overlayStyles} />
    </div>
  );
}
