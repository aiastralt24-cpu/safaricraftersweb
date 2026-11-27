# Journey, Pantanal and Kamchatka update — 12 November 2026

## Completed locally

### Journey audit

- Preserved the corrected names and itineraries: Royal Rajasthan Safari, 15 days; Palaces and Tigers, 8 days.
- All generic journey layouts now begin with their arrival chapter, followed by the original itinerary sequence. Big Cats’ arrival appears before its wildlife chapters. Departure entries remain at the end and are linked from the generic route strip.
- Physical difficulty now appears independently of pace, including Ladakh’s altitude/cold demands and Uttarakhand’s trekking demands.
- Added useful, qualified seasonal planning windows; Southern Arc explicitly explains the Eravikulam calving closure and the need for an alternative during February–March.
- Corrected India’s Big Five to three reserves and stated the five intended mammals. Corrected Big Cats’ source highlight from four weeks to 21 days and Central India’s claim that no internal flights are needed.
- Removed unsupported company-aircraft ownership phrasing and blanket “all-inclusive” claims from journey highlights. Preserved explicit commercial inclusions/exclusions.
- Replaced firm or compressed transfer promises with date-dependent arrangements: Delhi–Ranthambhore, Jodhpur–Diu, Jaipur–Jaisalmer, Guwahati–Jaipur, Ranthambhore–Gir, Panna–Satpura and remote Ladakh departure connections.
- Both Ladakh itineraries explicitly require at least 48 elapsed hours in Leh before higher-altitude travel.
- Himalayan Firefox clearly identifies the Nepal stay, passport-specific border arrangements and the need to confirm any separate gibbon excursion.
- Terrific Terai no longer identifies swamp deer as an expected Rajaji herbivore; the revised text uses sambar and chital. Its final stage explains the departure/safari tradeoff within the agreed duration.
- The two older routes remain accessible as explicit flexible route stages, with corrected route order, no fabricated day count, quotation-based inclusion/exclusion information, FAQs and SEO. They remain outside the featured 12-journey collection.
- Added guest-facing planning and price notes, synchronized regional metadata and exposed introduction/highlights/photography information in planning accordions. Full stored destination-chapter prose is not duplicated over the chapter presentation.
- Refreshed stale photo-coverage documentation. No unrelated or unverified species photos were added.
- Updated the collection description to match its India itineraries and Nepal extension.
- Added reviewed editorial corrections to both Word-import workflows. These overrides intentionally supersede the old source copy and must be reviewed when new source documents arrive.

### Pantanal

Updated from `/Users/bunny/Downloads/Pantanal Photo Expedition.docx`:

- 11 days / 10 nights; $6,950 per person, double sharing. The document uses a dollar symbol; no currency code was invented.
- Full eight itinerary blocks covering all 11 days, with planned hotels and daily meal inclusions.
- Three nights in Bonito, one in Cuiabá, one at South Wild Pantanal Lodge and five at Santa Rosa, Porto Jofre.
- Day 6 is a transfer to Porto Jofre, not a promised additional jaguar safari. Four full safari days and the final morning outing remain.
- Campo Grande–Cuiabá and all other flights are excluded. Santa Teresa boat outing is subject to water levels.
- Final-day onward flights from Cuiabá should depart after 6 pm, with the connection confirmed before booking.
- 30% non-refundable advance; remaining 70% due at least 75 days before arrival.
- Cancellation tiers preserved from the supplied document: more than 75 days, 61–75 days, and 60 days or less.
- Existing dates (28 August–7 September 2027), six-guest maximum and Gaurav Ramnarayanan remain; the new source does not replace those details.
- Corrected the source’s “Ohlo d’Agua” spelling using the hotel’s own website: [Pousada Olho d’Água](https://www.pousadaolhodagua.com.br/).

### Kamchatka

- Removed the destination-only sticky card treatment and compact photo-journal variant.
- Restored the shared destination field-note tabs, landscape/wildlife content, gallery presentation and standard Scoop accordions.
- Removed a duplicated “Continue reading” label from the shared accordion markup.
- Kept the photo tour on the common photography-tour template and aligned its short Kamchatka heading/breadcrumb label.
- Tour itinerary, dates and pricing were not changed by the layout correction.

## Verification

- TypeScript check passed.
- Four content regression checks passed: continuous days, ordered/complete chapter coverage and image existence, editorial/import agreement, and Pantanal commercial terms/meals.
- Ten existing reliability tests passed.
- 34 browser page/viewport checks passed at 1440px and 390px: 14 journeys plus Pantanal and both Kamchatka routes, each at both widths.
- Journey daily plans and physical-demand accordions opened correctly. All journey inclusion sections contain content.
- Pantanal’s price, meals, final-day flight guidance and cancellation/payment content render correctly.
- Kamchatka standard accordions and restored field-note tabs work on desktop and mobile; Ranthambhore was also checked as the shared-template comparison.
- No browser errors or horizontal overflow in the automated page checks. Final screenshots were visually inspected.
- Python importer syntax and Git whitespace checks passed.

Browser environment: `http://127.0.0.1:3000`, Chromium through Playwright. The Browser plugin was not available. This was not a deployment or a remote-CMS update.

## Remaining confirmation at quotation time

The website now distinguishes itinerary frameworks from confirmed bookings. Actual flights, nightly allocations within grouped stages, permit availability, border crossings, seasonal road access and safari times require date-specific confirmation. Journey prices still require confirmation of currency, occupancy, validity and applicable taxes. The published Pantanal commercial terms come from the supplied document; tax/legal advice was not inferred.

Specific missing editorial assets remain: location-confirmed small-cat portraits, Chopta imagery and a Hanle Pallas’ cat photograph. Existing habitat imagery remains accurately captioned.

## Sources for factual corrections and planning guidance

These inform qualified planning windows; they are not proof of a bookable departure on a particular date.

- [Eravikulam official visitor information](https://eravikulamnationalpark.in/landing/index.php): February–March calving closure.
- [District Leh acclimatisation advisory](https://leh.nic.in/48-hours-acclimatization-for-tourists-arriving-in-leh/): at least 48 hours before higher-altitude travel.
- [Ladakh Gazette](https://egazette.ladakh.gov.in/WriteReadData/2024/1414.pdf): winter snow-leopard operations, November–April. Pangong/Hanle availability is explicitly conditional.
- [Rajasthan Tourism — Ranthambore](https://www.tourism.rajasthan.gov.in/content/rajasthan-tourism/en/tourist-destinations/ranthambore.html): seasonal park access.
- [Incredible India — Rann](https://www.incredibleindia.gov.in/en/gujarat/kutch/rann-utsav-guide): winter wild-ass sanctuary planning.
- [Incredible India — Rajaji](https://www.incredibleindia.gov.in/en/uttarakhand/dehradun/rajaji-national-park): seasonal access.
- [Uttarakhand Tourism — Chopta](https://uttarakhandtourism.gov.in/public/destination/chopta): seasonal mountain planning. March–May is used as a suggested combined-route window, not a guaranteed opening period.
- [Wildlife Institute of India technical report](https://wii.gov.in/images/images/documents/publications/rr_2019_human_wildlife_conflict.pdf): Rajaji fauna.

No deployment performed. Existing unrelated workspace changes were preserved.
