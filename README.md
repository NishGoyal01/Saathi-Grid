# SAATHI GRID PWA

A functional, mobile-first community safety and disaster preparedness prototype populated for the Rohini, Delhi 110085 region.

## Run locally

Serve the root directory with any static server:

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173`.

## Demo content

Rohini landmarks and coordinates are used as a geographically specific shell. All anchor partners, route audit factors, reports, and people records remain fictional demonstration data; no real institution is represented as a participating partner or as verified live availability.

## Included flows

- Responsive home dashboard
- Interactive demo route map with scoring and filters
- Five SAATHI Anchor profiles and QR posters
- Emergency telephone links
- Disaster Ready cards
- Trusted contact and opt-in check-in UI
- Admin verification dashboard
- PWA manifest and service-worker offline caching

## Why SAATHI GRID is different

- **Community infrastructure, not surveillance:** no continuous tracking or automatic emergency dispatch.
- **Transparent route evidence:** every route exposes the factors behind a score and clearly marks uncertain or flagged paths.
- **Consent-first coordination:** companions and check-ins are opt-in and stored locally.
- **Anchor network:** community partners provide a visible, verifiable help point rather than a private-only alert.
- **Offline preparedness:** disaster guidance and emergency cards remain useful when network access is limited.
- **Demo-safe operations:** partner, route, and anchor data is clearly labelled and cannot be mistaken for live availability.

Emergency calls use `tel:` links and require the device to support calling. Location access is browser- and user-controlled.
