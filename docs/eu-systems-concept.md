# From evidence pack to the EU customs systems

Concept for the lecturer's feedback of November 2026: plan how the
information gets into the EU systems, so that the customer does not
enter the same data twice. Research as of 26 November 2026. Every code
and date below must be checked again once the CEPA applies.

## What the prototype now does

The importer's evidence pack has a second page, **Data for the import
declaration** (`#/label/customs/SH-2028-031`, also from *Shipments*).

- It lists what WeaveBridge already knows from the checked order:
  importer with EORI, exporter, goods, CN code, quantity, country of
  origin, the preference requested, the statement on origin on the
  commercial invoice, invoice value with terms, the self-check result
  and rule set, and the evidence pack.
- It lists separately what only the customs broker can add: customs
  value (freight and insurance to the EU border on top of the FOB
  price), net mass and packages, the current document code for the
  CEPA proof of origin, the exporter reference number, transport data.
- **Download data file** makes a real JSON file in the browser
  (`SH-2028-031_customs-data.json`). The format is our own draft.
- **Send to customs broker** is simulated, like the share link: it
  writes a history entry, and nothing leaves the browser.
- The page shows the path: WeaveBridge → customs broker → ATLAS
  (German customs) → claim date back into WeaveBridge.

What it deliberately does not do: file anything with customs, decide on
the preference, or connect to a real system. That matches the product
rule "self-check, not a legal decision" and the spec's "no backend, no
interfaces". The page says so.

## Systems involved

| System | Who uses it | What it means for us |
|---|---|---|
| ATLAS (German customs IT) | Customs broker files the import declaration | The preference is claimed with a preference code (3xx; 300 at item level in the guidance found) and a document code for the proof of origin from code list I0200. Entering a code is a legally binding statement by the declarant. |
| EU Customs Data Hub (customs reform) | Planned single EU platform for customs data | E-commerce from July 2028, voluntary for all traders from 2031; the mandatory date differs between sources (2034 or 2038). Long-term target for our data set. |
| EU Customs Single Window (CERTEX) | Exchange of certificates between authorities and customs | Interoperability with the Data Hub is planned. Not relevant for a statement on origin made out by the exporter. |
| REX (registered exporters) | Exporters making statements on origin under some EU arrangements | Whether Indonesian exporters need a REX number under the CEPA is not confirmed. Shown as an open point. |
| Access2Markets, ROSA | Free self-assessment of rules of origin by the European Commission | Comparable to our rule self-check for one product; it does not replace the proof of origin. Good answer in the Q&A: "we use the same logic, but for one order with its documents and both companies". |

## Roadmap for the pitch

1. **Pilot (prototype now):** data file and secure link to the broker.
   No double typing of what the app already checked.
2. **With brokers:** a direct interface to the broker's customs
   software (the broker stays the declarant in ATLAS).
3. **EU Customs Data Hub:** deliver the same data set once voluntary
   use opens (planned 2031).

Business argument: time saved and no double entry are a reason for the
importer to pay the fee per shipment; the broker gets checked data.

## CEPA status (for the slide, check on 28 November)

News reports state that the EU and Indonesia signed the CEPA on
21 November 2026 in Brussels. It is not yet in force: Parliament and
Indonesian ratification follow; reports name 1 January 2027 or Q1 2027
as the start. Exporters are expected to self-certify origin on the
invoice or a separate statement. Confirm in the Official Journal before
the presentation.

Note: news reports name the Indonesian trade minister Budi Santoso. Our
fictional owner has the same name. Consider renaming the demo person
before the pitch to avoid confusion.

## Sources

- Revenue (Ireland), EU-UK preferential origin, import declaration
  codes (D.E. 4/17 code 300):
  https://revenue.ie/en/customs/businesses/origin/eu-uk-trade-agreement/import-declaration-codes.aspx
- IHK pages on ATLAS document codes (code lists I0136 and I0200):
  https://www.ihk.de/stuttgart/fuer-unternehmen/international/aktuelles/unterlagencodierung-5288460
- AEB, ATLAS information on free trade agreements (preference code 3xx,
  example Vietnam):
  https://www.aeb.com/media/docs/de/support/customs-info/Zusatzinfo-Atlas-Info-Freihandelsabkommen.pdf
- European Commission, EU customs reform:
  https://taxation-customs.ec.europa.eu/customs/eu-customs-reform_en
- Finnish Customs, customs reform timeline:
  https://tulli.fi/en/customs-reform
- Reed Smith, the EU Customs Data Hub explained:
  https://www.reedsmith.com/our-insights/blogs/trade-compliance-resource-hub/5201/one-platform-27-countries-the-eu-customs-data-hub-explained/
- Access2Markets, ROSA:
  https://trade.ec.europa.eu/access-to-markets/en/content/how-use-rules-origin-self-assessment-tool-rosa
- European Commission, key elements of the EU-Indonesia agreement:
  https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/indonesia/eu-indonesia-agreements/key-elements-eu-indonesia-trade-agreement-and-investment-protection-agreement_en
- ANTARA News, signature of the IEU-CEPA:
  https://en.antaranews.com/news/444523/indonesia-eu-sign-ieu-cepa-to-boost-exports-attract-investment
- SGI Europe, EU-Indonesia CEPA explained:
  https://www.sgieurope.com/sourcing/eu-indonesia-cepa-what-it-means-for-sporting-goods/124364.article

Skill used for the customs logic (EU customs value includes freight and
insurance to the EU border; broker instructions name classification,
value with Incoterms and the FTA claim with its documents):
`customs-trade-compliance` (affaan-m/ecc, installed with `find-skills`).
