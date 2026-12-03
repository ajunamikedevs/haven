'use client';

import { useState, type CSSProperties } from 'react';
import { Icon } from '@/components/icon';

type Item = { id: string; label: string; aisle: 'Produce' | 'Dairy' | 'Pantry'; added?: boolean };

const BASE: Item[] = [
  { id: 'avo', label: '2 avocados', aisle: 'Produce' },
  { id: 'beans', label: '1 lb green beans', aisle: 'Produce' },
  { id: 'mozz', label: '1½ lb mozzarella', aisle: 'Dairy' },
  { id: 'bb', label: '2 cans black beans', aisle: 'Pantry' },
];
const FROM_GNOCCHI: Item[] = [
  { id: 'tom', label: '1 pint cherry tomatoes', aisle: 'Produce', added: true },
  { id: 'basil', label: '1 bunch basil', aisle: 'Produce', added: true },
  { id: 'gn', label: '1 lb gnocchi', aisle: 'Pantry', added: true },
];
const AISLES = ['Produce', 'Dairy', 'Pantry'] as const;

const who = (c: string) => ({ '--c': c }) as CSSProperties;

/** A working miniature of Haven's week on the landing page: fill the open night, tick the list. */
export function WeekDemo() {
  const [filled, setFilled] = useState(false);
  const [bought, setBought] = useState<Set<string>>(() => new Set(['avo', 'beans']));
  const items = filled ? [...BASE, ...FROM_GNOCCHI] : BASE;
  const toggle = (id: string) => setBought((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  return (
    <div className="mk-demo" aria-label="Try it: a sample week in Haven" role="region">
      <div className="mk-demo-bar">
        <strong>This week</strong>
        <span>{filled ? '7 of 7 dinners planned' : '6 of 7 dinners planned'}</span>
      </div>

      <div className="mk-demo-grid">
        <section className="mk-demo-col mk-heads" aria-label="Heads up">
          <h3><Icon name="bell" size="sm" />Heads up</h3>
          <ul>
            {filled
              ? <li className="done"><Icon name="check" size="sm" />Thursday is sorted: sheet-pan gnocchi, 25 min.</li>
              : <li><span className="dot" aria-hidden />Thursday has no dinner and a 6 pm meeting.</li>}
            <li><span className="dot" aria-hidden />Wednesday is a busy evening: swim at 4.</li>
            <li><span className="dot" aria-hidden />{`Saturday's shop: ${items.length - bought.size} things still to buy.`}</li>
          </ul>
        </section>

        <section className="mk-demo-col mk-days" aria-label="Dinners and plans">
          <div className="mk-day mk-day-tue">
            <h3>Tuesday</h3>
            <p className="mk-ev"><time>9:00 am</time><span>Dentist</span><span className="who" style={who('#A65D40')}>S</span></p>
            <p className="mk-ev"><time>5:00 pm</time><span>Working late</span><span className="who" style={who('#4F6A85')}>D</span></p>
            <p className="mk-meal"><Icon name="pot" size="sm" />Black bean tacos, 20 min</p>
          </div>
          <div className="mk-day">
            <h3>Wednesday</h3>
            <p className="mk-ev"><time>4:00 pm</time><span>Swim class</span><span className="who" style={who('#5C7356')}>L</span></p>
            <p className="mk-meal"><Icon name="pot" size="sm" />Slow-cooker beef ragu</p>
          </div>
          <div className="mk-day">
            <h3>Thursday</h3>
            <p className="mk-ev"><time>6:00 pm</time><span>Team meeting</span><span className="who" style={who('#A65D40')}>S</span></p>
            {filled
              ? <p className="mk-meal mk-new"><Icon name="pot" size="sm" />Sheet-pan gnocchi, 25 min</p>
              : <button type="button" className="mk-fill" onClick={() => setFilled(true)}><Icon name="shuffle" size="sm" />Fill open nights</button>}
          </div>
        </section>

        <section className="mk-demo-col mk-list" aria-label="Grocery list">
          <h3><Icon name="bag" size="sm" />Grocery list<span className="mk-count">{bought.size} of {items.length}</span></h3>
          {AISLES.map((aisle) => (
            <div key={aisle} className="mk-aisle">
              <p className="mk-aisle-name">{aisle}</p>
              {items.filter((i) => i.aisle === aisle).map((i) => (
                <label key={i.id} className={i.added ? 'mk-item mk-new' : 'mk-item'}>
                  <input type="checkbox" checked={bought.has(i.id)} onChange={() => toggle(i.id)} />
                  <span>{i.label}</span>
                </label>
              ))}
            </div>
          ))}
          <p className="mk-shared"><Icon name="link" size="sm" />Shared with Dan. Opens in any browser.</p>
        </section>
      </div>
      {filled && (
        <p className="mk-demo-reset">
          <button type="button" onClick={() => { setFilled(false); setBought(new Set(['avo', 'beans'])); }}>Reset the demo</button>
        </p>
      )}
    </div>
  );
}
