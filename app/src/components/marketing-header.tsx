import Link from 'next/link';
import { Icon } from '@/components/icon';

/** Top bar for the public pages: the landing page and the legal pages. */
export function MarketingHeader({ home = false }: { home?: boolean }) {
  return (
    <header className="mk-nav">
      <div className="mk-wrap mk-nav-row">
        <Link className="mk-brand" href="/" aria-label="Haven home"><span className="mk-brand-mark"><Icon name="home" /></span>Haven</Link>
        <nav aria-label="Site">
          {home && <a className="mk-nav-link mk-hide-sm" href="#how">How it works</a>}
          {home && <a className="mk-nav-link mk-hide-sm" href="#pricing">Pricing</a>}
          <Link className="mk-nav-link" href="/signin">Sign in</Link>
          <Link className="mk-btn mk-btn-sm" href="/signin">Start your week</Link>
        </nav>
      </div>
    </header>
  );
}
