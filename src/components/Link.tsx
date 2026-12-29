import { createLink } from '@tanstack/react-router';
import type { ComponentPropsWithRef, Ref } from 'react';
import { useImperativeHandle, useState } from 'react';

import { cva, cx } from '../../styled-system/css';

const linkHoverStyles = {
  backgroundColor: 'rgba(0, 0, 0, 0.05)',
  textDecorationColor: 'currentColor',
};

const linkStyles = cva({
  base: {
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
    _hover: linkHoverStyles,
    _focusVisible: {
      backgroundColor: 'rgba(0, 0, 0, 0.05)',
      textDecorationColor: 'currentColor',
      outline: '2px solid currentColor',
      outlineOffset: '2px',
    },
  },
  variants: {
    hoveredState: {
      true: linkHoverStyles,
    },
  },
});

export interface LinkHoverHandle {
  setHoverState: (hoveredState: boolean) => void;
}

type LinkAnchorProps = ComponentPropsWithRef<'a'> & {
  hoveredState?: boolean;
};

function LinkAnchor({
  className,
  children,
  hoveredState,
  ...props
}: LinkAnchorProps) {
  return (
    <a {...props} className={cx(linkStyles({ hoveredState }), className)}>
      {children}
    </a>
  );
}

const RouterLink = createLink(LinkAnchor);

type LinkHandleProps = { ref?: Ref<LinkHoverHandle> };
type PublicAnchorProps = Omit<LinkAnchorProps, 'ref' | 'hoveredState'> &
  LinkHandleProps;

type ExternalLinkProps = PublicAnchorProps & {
  href: string;
  to?: never;
  email?: never;
};
type EmailLinkProps = Omit<PublicAnchorProps, 'href'> & {
  email: string;
  href?: never;
  to?: never;
};
type InternalLinkProps = Parameters<typeof RouterLink>[0];
type PublicInternalLinkProps = Omit<InternalLinkProps, 'ref' | 'hoveredState'> &
  LinkHandleProps;

function LinkComponent({
  ref,
  ...props
}: ExternalLinkProps | EmailLinkProps | PublicInternalLinkProps) {
  const [hoveredState, setHoveredState] = useState(false);
  useImperativeHandle(ref, () => ({ setHoverState: setHoveredState }), []);

  if ('email' in props && typeof props.email === 'string') {
    const { email, ...anchorProps } = props;
    return (
      <LinkAnchor
        {...anchorProps}
        hoveredState={hoveredState}
        href={`mailto:${email}`}
      />
    );
  }

  if ('href' in props && typeof props.href === 'string') {
    return (
      <LinkAnchor {...(props as LinkAnchorProps)} hoveredState={hoveredState} />
    );
  }

  return (
    <RouterLink {...(props as InternalLinkProps)} hoveredState={hoveredState} />
  );
}

export const Link = LinkComponent as typeof RouterLink &
  ((
    props: ExternalLinkProps | EmailLinkProps | PublicInternalLinkProps,
  ) => React.ReactElement);
