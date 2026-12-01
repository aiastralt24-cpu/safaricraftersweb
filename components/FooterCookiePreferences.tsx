'use client';

import {openCookiePreferencesEvent} from '@/lib/cookie-consent';

export function FooterCookiePreferences(){
  return <button className="footer-cookie-preferences" type="button" onClick={() => window.dispatchEvent(new Event(openCookiePreferencesEvent))}>Cookie preferences</button>;
}
