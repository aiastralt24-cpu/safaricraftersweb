import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {installQueue, trackLead, trackContactClick, googleAnalyticsId} from '../lib/google-analytics.ts';
import {consentStorageKey} from '../lib/cookie-consent.ts';

test('GA4 commands use arguments objects and send only consented, deduplicated lead and contact events', t => {
  const {window} = new JSDOM('', {url:'https://www.safaricrafters.com/contact?name=secret#secret'});
  for (const key of ['window','sessionStorage','Element','HTMLAnchorElement','navigator']) {
    const original = Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{configurable:true,value:window[key]});
    t.after(()=>original ? Object.defineProperty(globalThis,key,original) : delete globalThis[key]);
  }
  installQueue(window);
  const consent = analytics => window.localStorage.setItem(consentStorageKey,JSON.stringify({version:1,analytics,decidedAt:Date.now()}));
  const saved = {ok:true,enquiryId:'SC-secret'};
  trackLead(saved,'contact');
  consent(true);
  trackLead({ok:false,enquiryId:'SC-secret'},'contact');
  trackLead({ok:true},'planner');
  assert.equal(window.dataLayer.length,0);
  trackLead(saved,'contact');
  trackLead(saved,'contact');
  const [command] = window.dataLayer;
  assert.equal(window.dataLayer.length,1);
  assert.equal(Object.prototype.toString.call(command),'[object Arguments]');
  assert.deepEqual([...command],['event','generate_lead',{form_type:'contact',send_to:googleAnalyticsId,page_location:'https://www.safaricrafters.com/contact'}]);
  const link = window.document.createElement('a');
  link.innerHTML = '<span>Tap</span>';
  for (const href of ['tel:123','mailto:secret@example.com','https://wa.me/123?text=secret','/journal']) {
    link.href=href;
    trackContactClick({target:link.firstChild});
  }
  assert.deepEqual(window.dataLayer.map(c=>c[1]),['generate_lead','phone_click','email_click','whatsapp_click']);
  assert.ok(!JSON.stringify(window.dataLayer).includes('secret'));
  window.history.pushState({},'', '/admin/enquiries');
  trackLead({ok:true,enquiryId:'SC-2'},'planner');
  window.history.pushState({},'', '/plan');
  consent(false);
  trackLead({ok:true,enquiryId:'SC-2'},'planner');
  assert.equal(window.dataLayer.length,4);
  window.close();
});
