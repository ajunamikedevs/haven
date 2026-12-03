import Link from 'next/link';

/** Footer links to the legal pages, used on the landing page and the legal pages themselves. */
export function LegalFooter() {
  return (
    <footer className="mk-foot">
      <div className="mk-wrap mk-foot-row">
        <p><strong>Haven</strong> Household scheduling and meal planning for the one who keeps it all in their head.</p>
        <nav aria-label="Legal" className="mk-foot-links">
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/refunds">Refunds</Link>
        </nav>
      </div>
    </footer>
  );
}
