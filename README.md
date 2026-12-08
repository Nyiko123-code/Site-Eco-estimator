# SiteEco Suite ZA

A browser-based estimating tool for South African construction teams: eco-estimator with rebar, mesh and formwork, concrete mix carbon tweaking, supplier comparison, editable quotations (Excel/PDF) and construction weather.

**Live demo:** https://nyiko123-code.github.io/Site-Eco-estimator/app/
**Case study page:** https://nyiko123-code.github.io/Site-Eco-estimator/

(The links work once GitHub Pages is switched on: Settings > Pages > Source: GitHub Actions.)

## Features
- On-site Eco-Estimator: slab, beam, column, footing, wall; bar bending schedule, SANS 1024 mesh, formwork area, embodied carbon
- EcoMix Tweak: fly ash and GGBS replacement, strength, cost and CO2e per m3 against a CEM I baseline
- Supply Marketplace: filters, retailer compare links, live-price API adapter, RFQ draft
- Quotation: editable lines, markup, contingency, VAT, Excel and print-to-PDF
- Weather: live 7-day Open-Meteo forecast with pour-day suitability
- Nationwide location selector (9 provinces, cities, suburbs)

## Run locally
Open `app/index.html` in a browser. No build step.

## Repository layout
```
index.html            portfolio case-study page
app/                  index.html, styles.css, app.js (the tool)
.github/workflows/    GitHub Pages deployment
```

## Limitations
Sample marketplace data; simplified bar hooks and bends; indicative strength model. Verify against drawings, SANS standards and supplier quotes.

## Author
Nyiko Mkhari - [LinkedIn](https://www.linkedin.com/in/nyiko-mkhari-b30926265) - [GitHub](https://github.com/Nyiko123-code)

## Licence
MIT
