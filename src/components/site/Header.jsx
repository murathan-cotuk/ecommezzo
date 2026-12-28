'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [['/webdesign', 'Webdesign'], ['/marketing', 'Marketing'], ['/marktplatz', 'Marktplätze'], ['/#projekte', 'Projekte'], ['/softwares', 'Software']];

export default function Header() {
  const pathname = usePathname(), bar = useRef(null);
  const [open, setOpen] = useState(false), [away, setAway] = useState(false), [solid, setSolid] = useState(false);
  // Pages without a dark hero need a filled bar from the start
  const plain = pathname.startsWith('/admin') || pathname.startsWith('/softwares/');

  useEffect(() => { setOpen(false); setAway(false); setSolid(false); }, [pathname]);
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY, film = document.querySelector('.film'), clear = film ? film.offsetHeight - innerHeight : innerHeight * 0.4;
      setAway(y > last && y > 200 && !bar.current?.contains(document.activeElement)); setSolid(y > clear); last = y;
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.documentElement.classList.add('menu-open'); addEventListener('keydown', onKey);
    return () => { document.documentElement.classList.remove('menu-open'); removeEventListener('keydown', onKey); };
  }, [open]);

  const links = LINKS.map(([href, label]) => <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>);
  return (
    <header ref={bar} className={`site-head${away && !open ? ' away' : ''}${solid || plain || open ? ' solid' : ''}${plain ? ' plain' : ''}`}>
      <Link href="/" aria-label="Ecommezzo, zur Startseite" onClick={() => setOpen(false)}><img src="/site/logo.png" alt="Ecommezzo Consulting &amp; Agency" width="206" height="413" /></Link>
      <nav className="wide" aria-label="Hauptnavigation">{links}</nav>
      <Link className="btn" href="/kontakt" onClick={() => setOpen(false)}>Gespräch vereinbaren</Link>
      <button type="button" className="menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Schließen' : 'Menü'}</button>
      {open && <nav id="menu" className="sheet" aria-label="Menü">{links}<Link href="/conversion" onClick={() => setOpen(false)}>Conversion-Rechner</Link><Link href="/kontakt" onClick={() => setOpen(false)}>Kontakt</Link></nav>}
    </header>
  );
}
