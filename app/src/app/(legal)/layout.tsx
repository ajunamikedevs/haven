import { LegalFooter } from '@/components/legal-footer';
import { MarketingHeader } from '@/components/marketing-header';
import '../marketing.css';

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mk legal-page">
      <MarketingHeader />
      <main className="mk-legal-main">
        <article className="mk-wrap legal mk-legal">
          {children}
        </article>
      </main>
      <LegalFooter />
    </div>
  );
}
