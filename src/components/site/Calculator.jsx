'use client';

import { useState } from 'react';

const verdict = (rate) => rate >= 3 ? 'Sehr gut. Ihre Conversion Rate liegt über dem üblichen Bereich von 2 bis 3 %.'
  : rate >= 2 ? 'Solide. Ihre Conversion Rate liegt im üblichen Bereich, und es gibt noch Spielraum.'
  : rate >= 1 ? 'Ausbaufähig. Ihre Conversion Rate liegt unter dem üblichen Bereich von 2 bis 3 %.'
  : 'Niedrig. Hier lohnt sich ein genauer Blick auf Shop und Besucherquellen.';

export default function Calculator() {
  const [sessions, setSessions] = useState(''), [sales, setSales] = useState('');
  const [rate, setRate] = useState(null), [error, setError] = useState('');

  const calculate = (e) => {
    e.preventDefault();
    const visits = parseFloat(sessions), orders = parseFloat(sales);
    if (!(visits > 0) || !(orders >= 0)) { setRate(null); setError('Bitte geben Sie mindestens eine Sitzung und die Zahl der Verkäufe ein.'); return; }
    setError(''); setRate(orders / visits * 100);
  };

  return (
    <div className="calc">
      <form onSubmit={calculate} noValidate>
        <h2>Ihre Zahlen</h2>
        <label className="field">Sitzungen<small>Besuche Ihrer Website in einem Zeitraum</small><input type="number" min="0" inputMode="numeric" placeholder="95000" value={sessions} onChange={(e) => setSessions(e.target.value)} /></label>
        <label className="field">Verkäufe<small>Bestellungen im selben Zeitraum</small><input type="number" min="0" inputMode="numeric" placeholder="1500" value={sales} onChange={(e) => setSales(e.target.value)} /></label>
        <button className="btn dark" type="submit">Conversion Rate berechnen</button>
      </form>
      <output aria-live="polite">
        {rate === null ? <p>{error || 'Geben Sie Sitzungen und Verkäufe ein. Hier erscheint Ihre Conversion Rate.'}</p>
          : <><b>{rate.toLocaleString('de-DE', { maximumFractionDigits: 2 })} %</b><p>{verdict(rate)}</p></>}
      </output>
    </div>
  );
}
