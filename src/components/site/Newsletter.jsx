'use client';

import { useState } from 'react';
import { subscribeToNewsletter } from '../../services/emailService';

export default function Newsletter() {
  const [email, setEmail] = useState(''), [name, setName] = useState('');
  const [loading, setLoading] = useState(false), [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setStatus(null);
    try {
      const result = await subscribeToNewsletter(email, name);
      if (result.success) { setStatus({ ok: true, text: 'Danke, Sie sind für den Newsletter angemeldet.' }); setEmail(''); setName(''); }
      else setStatus({ ok: false, text: result.message || 'Die Anmeldung hat nicht geklappt. Bitte versuchen Sie es erneut.' });
    } catch {
      setStatus({ ok: false, text: 'Keine Verbindung. Bitte versuchen Sie es erneut.' });
    } finally { setLoading(false); }
  };

  return (
    <form className="news" onSubmit={handleSubmit}>
      <h2>Newsletter</h2>
      <p>Tipps und Neuigkeiten rund um E-Commerce. Jederzeit abmeldbar.</p>
      <div>
        <label>Name (optional)<input type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>E-Mail-Adresse<input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <button className="btn" type="submit" disabled={loading}>{loading ? 'Wird angemeldet' : 'Anmelden'}</button>
      </div>
      <p role="status" className={status && !status.ok ? 'bad' : undefined}>{status?.text}</p>
    </form>
  );
}
