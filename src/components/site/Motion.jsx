'use client';

import { useEffect } from 'react';
import { startMotion } from './motion';

export default function Motion() {
  useEffect(() => startMotion(), []);
  return null;
}
