'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';

export default function ConditionalNavbar() {
  const pathname = usePathname();
  const hide = false;
  if (hide) return null;
  return <Navbar />;
}

