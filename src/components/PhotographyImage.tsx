import type { ComponentPropsWithoutRef } from 'react';

import { css, cx } from '../../styled-system/css';

const PHOTO_WIDTHS = [320, 800, 1200, 2400] as const;

function photoUrl(fileName: string, width: (typeof PHOTO_WIDTHS)[number]) {
  return `/photography/${fileName}-${width}px.avif`;
}

const DISPLAY_SIZES = {
  preview: '130px',
  detailed:
    '(min-width: 1196px) 530px, (min-width: 768px) calc(50vw - 68px), calc(100vw - 48px)',
} as const;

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
  fileName,
  displayMode,
  alt,
  className,
  onContextMenu,
  ...props
}: ComponentPropsWithoutRef<'div'> & {
  fileName: string;
  alt: string;
  displayMode: keyof typeof DISPLAY_SIZES;
}) {
  return (
    <div
      {...props}
      className={cx(containerStyles, className)}
      onContextMenu={(event) => {
        event.preventDefault();
        onContextMenu?.(event);
      }}
    >
      <img
        src={photoUrl(fileName, 800)}
        srcSet={PHOTO_WIDTHS.map(
          (width) => `${photoUrl(fileName, width)} ${width}w`,
        ).join(', ')}
        sizes={DISPLAY_SIZES[displayMode]}
        alt={alt}
        loading={displayMode === 'detailed' ? 'lazy' : 'eager'}
        draggable={false}
        className={imageStyles}
      />
      <div aria-hidden="true" className={overlayStyles} />
    </div>
  );
}
