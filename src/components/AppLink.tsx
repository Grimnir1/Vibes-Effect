import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type AppLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

function isInternalHref(href: string) {
  return href.startsWith('/') || href.startsWith('#');
}

export default function AppLink({ href, children, ...rest }: AppLinkProps) {
  if (isInternalHref(href) && href !== '#') {
    return (
      <Link to={href} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}