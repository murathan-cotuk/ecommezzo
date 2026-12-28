'use client';

import { useState } from 'react';

// Parts of the example shop: x, y, width and height in the page image (1600 px wide)
const PARTS = { logo: [40, 20, 110, 50], cart: [1390, 20, 170, 50], title: [40, 120, 770, 290], copy: [40, 512, 440, 170], photo: [830, 104, 714, 608], badge: [640, 512, 250, 200], a: [56, 736, 356, 240], b: [433, 736, 356, 240], c: [810, 736, 356, 240], d: [1187, 736, 356, 240] };

// Every device places the same parts differently: x, y and scale
const DEVICES = [
  { name: 'Smartphone', text: 'Große Tippflächen, kurze Wege und ein Checkout, der mit einem Daumen gelingt.', w: 236, h: 480, round: 36, tilt: [-26, 3], shade: 26,
    at: { logo: [14, 14, 0.5], cart: [134, 15, 0.5], title: [13, 54, 0.262], photo: [13, 142, 0.27], badge: [128, 256, 0.36], copy: [14, 322, 0.44], a: [13, 408, 0.27], b: [116, 408, 0.27], c: [219, 408, 0.27], d: [322, 408, 0.27] } },
  { name: 'Tablet', text: 'Layouts, die den Platz nutzen, statt nur größer zu werden.', w: 440, h: 336, round: 26, tilt: [22, -2], shade: -26,
    at: { logo: [16, 12, 0.45], cart: [344, 12, 0.45], title: [15, 48, 0.28], copy: [16, 140, 0.44], photo: [246, 46, 0.237], badge: [196, 142, 0.3], a: [15, 224, 0.27], b: [119, 224, 0.27], c: [223, 224, 0.27], d: [327, 224, 0.27] } },
  { name: 'Desktop', text: 'Viel Raum für Produkte, Vergleiche und Geschichten.', w: 660, h: 412, round: 16, tilt: [-16, 1], shade: 26,
    at: Object.fromEntries(Object.entries(PARTS).map(([key, [x, y]]) => [key, [x * 0.399, y * 0.399, 0.399]])) },
];

export default function Devices() {
  const [active, setActive] = useState(0);
  const device = DEVICES[active];
  return (
    <section id="responsive" className="plain-sec device">
      <div>
        <h2 className="big">Ein Shop, jedes Gerät</h2>
        <div className="tabs">{DEVICES.map(({ name, text }, i) => <button key={name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{name}{i === active && <span>{text}</span>}</button>)}</div>
      </div>
      <div className="room" role="img" aria-label={`Beispielshop auf dem Gerät ${device.name}`}>
        <div className="body" style={{ width: device.w, height: device.h, borderRadius: device.round, '--ry': `${device.tilt[0]}deg`, '--rz': `${device.tilt[1]}deg`, '--d': `${device.shade}px` }}>
          {Object.entries(PARTS).map(([key, [x, y, w, h]]) => {
            const [left, top, scale] = device.at[key];
            return <i key={key} style={{ width: w / 2, height: h / 2, backgroundPosition: `${-x / 2}px ${-y / 2}px`, transform: `translate(${left}px, ${top}px) scale(${scale * 2})` }} />;
          })}
        </div>
      </div>
    </section>
  );
}
