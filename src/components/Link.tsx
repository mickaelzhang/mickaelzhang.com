import { createLink } from '@tanstack/react-router';
import type { ComponentPropsWithRef } from 'react';

import { css, cx } from '../../styled-system/css';

const linkStyles = css({
  color: 'inherit',
  borderRadius: 'sm',
  px: '0.35em',
  py: '0.15em',
  mx: '-0.35em',
  textDecoration: 'underline',
  textDecorationColor: 'transparent',
  textUnderlineOffset: '0.2em',
  backgroundColor: 'transparent',
  transition:
    'background-color 160ms ease-out, text-decoration-color 160ms ease-out',
  _hover: {
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    textDecorationColor: 'currentColor',
  },
  _focusVisible: {
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    textDecorationColor: 'currentColor',
    outline: '2px solid currentColor',
    outlineOffset: '2px',
  },
});

function LinkAnchor({
  className,
  children,
  ...props
}: ComponentPropsWithRef<'a'>) {
  return (
    <a {...props} className={cx(linkStyles, className)}>
      {children}
    </a>
  );
}

const RouterLink = createLink(LinkAnchor);

type ExternalLinkProps = ComponentPropsWithRef<'a'> & {
  href: string;
  to?: never;
  email?: never;
};
type EmailLinkProps = Omit<ComponentPropsWithRef<'a'>, 'href'> & {
  email: string;
  href?: never;
  to?: never;
};
type InternalLinkProps = Parameters<typeof RouterLink>[0];

function LinkComponent(
  props: ExternalLinkProps | EmailLinkProps | InternalLinkProps,
) {
  if ('email' in props && typeof props.email === 'string') {
    const { email, ...anchorProps } = props;
    return <LinkAnchor {...anchorProps} href={`mailto:${email}`} />;
  }

  if ('href' in props && typeof props.href === 'string') {
    return <LinkAnchor {...(props as ExternalLinkProps)} />;
  }

  return <RouterLink {...(props as InternalLinkProps)} />;
}

export const Link = LinkComponent as typeof RouterLink &
  ((props: ExternalLinkProps | EmailLinkProps) => React.ReactElement);
