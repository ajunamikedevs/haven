import Link from 'next/link';
import { LegalFooter } from '@/components/legal-footer';
import { MarketingHeader } from '@/components/marketing-header';
import { Icon } from '@/components/icon';
import { DeletedNotice } from './deleted-notice';
import { LegacyLinks } from './legacy-links';
import { WeekDemo } from './week-demo';
import './marketing.css';

const STAGES = [
  { stage: 'Anticipate', title: 'Haven notices first', body: 'Open nights, busy evenings and a shop day with half the list unbought show up as a short Heads up, three things at most.' },
  { stage: 'Find options', title: 'Ideas, not a blank page', body: 'Quick meals come first on busy nights. One tap fills every open night, and you can swap any of them.' },
  { stage: 'Decide', title: 'One tap, list included', body: 'Pick a dinner and its ingredients land on the grocery list, added up and sorted by aisle.' },
  { stage: 'Check it got done', title: 'Nobody checks up', body: 'Ticks close things quietly. A one-minute Sunday wrap-up resets the week and carries repeating plans forward.' },
];

const FAQ = [
  { q: 'Does everyone in the house need an account?', a: 'No. One person sets Haven up. Everyone else opens a link you send them, in any browser, with nothing to install and no password to remember.' },
  { q: 'What happens when the free trial ends?', a: 'The trial lasts 14 days and needs no card. If you don’t subscribe, your household becomes read-only, so what you planned stays readable.' },
  { q: 'Can I cancel?', a: 'Any time, from Plan and billing. You keep full access until the end of the period you paid for.' },
  { q: 'Is our week private?', a: 'Yes. We don’t sell your data, show ads or use advertising cookies. You can export or delete everything at any time from Settings.' },
];

// The public landing page.
export default function LandingPage() {
  return (
    <div className="mk" id="landing">
      <LegacyLinks />
      <MarketingHeader home />
      <DeletedNotice />

      <main>
        <section className="mk-hero" aria-labelledby="heroTitle">
          <div className="mk-wrap mk-hero-copy">
            <h1 id="heroTitle">Stop being the one who has to <span className="mk-mark">remember</span>.</h1>
            <p>Haven notices the open nights, the late shifts and the missing groceries before you do, so the week runs without anyone keeping score.</p>
            <Link className="mk-btn mk-btn-lg" href="/signin">Start your week <Icon name="arrow" /></Link>
            <p className="mk-fine">Free for 14 days. No card needed.</p>
          </div>
          <div className="mk-wrap mk-stage">
            <WeekDemo />
          </div>
        </section>

        <section className="mk-band" aria-labelledby="problemTitle">
          <div className="mk-wrap mk-split">
            <div className="mk-stack">
              <h2 id="problemTitle">Doing the chores is the easy part. Remembering them is the job.</h2>
              <p>In most homes one person notices the empty fridge, knows who has practice, and reminds everyone else. A shared to-do list doesn’t fix that. It just gives the reminding a new place to happen.</p>
            </div>
            <div className="mk-thread" aria-label="Example messages">
              <p className="mk-bubble"><small>Dan, 4:12 pm</small>Do we need anything from the store?</p>
              <p className="mk-bubble"><small>Maya, 5:31 pm</small>is there practice tomorrow</p>
              <p className="mk-bubble mk-me"><small>You, 5:46 pm</small>Let me check. Again.</p>
            </div>
          </div>
        </section>

        <section className="mk-band mk-band-white" aria-labelledby="featTitle">
          <div className="mk-wrap">
            <div className="mk-head">
              <h2 id="featTitle">Haven takes on the parts nobody sees.</h2>
              <p>Sociologist Allison Daminger describes the mental side of housework in four stages: anticipating what’s needed, finding options, deciding, and checking it got done. Most apps only help with the doing.</p>
            </div>
            <ul className="mk-stages">
              {STAGES.map((s) => (
                <li key={s.stage}>
                  <span className="mk-stage-name">{s.stage}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mk-band" id="how" aria-labelledby="howTitle">
          <div className="mk-wrap mk-split mk-split-how">
            <div className="mk-stack">
              <h2 id="howTitle">Built for the one who plans. Easy for everyone else.</h2>
              <p>Only you need Haven. Your household just opens a link.</p>
              <ol className="mk-steps">
                <li><h3>Start with dinners</h3><p>Plan this week’s dinners first. The calendar and the household can wait.</p></li>
                <li><h3>Let Haven notice</h3><p>Heads up flags what needs you, never more than three things at once.</p></li>
                <li><h3>Send a link, not an app</h3><p>Share the grocery list or the week. It opens in any browser, with nothing to install.</p></li>
              </ol>
            </div>
            <div className="mk-phone" role="img" aria-label="A shared grocery list open in a phone browser, with two items ticked off by Dan">
              <div className="mk-phone-url"><Icon name="lock" size="sm" />havenweek.app/s/grocery</div>
              <div className="mk-phone-body">
                <p className="mk-phone-title">Grocery list for Saturday</p>
                <p className="mk-aisle-name">Produce</p>
                <p className="mk-pi on"><i />2 avocados</p>
                <p className="mk-pi on"><i />1 lb green beans</p>
                <p className="mk-aisle-name">Dairy</p>
                <p className="mk-pi"><i />1½ lb mozzarella</p>
                <p className="mk-aisle-name">Pantry</p>
                <p className="mk-pi"><i />2 cans black beans</p>
                <p className="mk-phone-note">Dan ticked 2 items at 5:02 pm</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mk-band mk-band-white" aria-labelledby="faqTitle">
          <div className="mk-wrap mk-split mk-split-faq">
            <h2 id="faqTitle">Questions people ask first.</h2>
            <div className="mk-faq">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}<Icon name="down" size="sm" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="mk-cta" id="pricing" aria-labelledby="ctaTitle">
          <div className="mk-wrap mk-cta-inner">
            <h2 id="ctaTitle">Hand off the remembering.</h2>
            <fieldset className="mk-plan">
              <legend className="mk-sr">Billing period</legend>
              <input type="radio" name="plan" id="plan-month" defaultChecked />
              <label htmlFor="plan-month">Monthly</label>
              <input type="radio" name="plan" id="plan-year" />
              <label htmlFor="plan-year">Yearly</label>
              <p className="mk-price mk-price-month"><strong>$5</strong> a month for the whole household</p>
              <p className="mk-price mk-price-year"><strong>$48</strong> a year, which works out to $4 a month</p>
            </fieldset>
            <Link className="mk-btn mk-btn-lg" href="/signin">Try Haven free for 14 days <Icon name="arrow" /></Link>
            <p className="mk-fine">No card needed. Cancel any time.</p>
          </div>
        </section>
      </main>

      <LegalFooter />
    </div>
  );
}
