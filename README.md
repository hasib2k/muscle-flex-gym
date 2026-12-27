# Muscle Flex Gym: demo website

A one-page site for Muscle Flex Gym (Dag-1074, Shahajadpur Eidgah Mosque Road, Khilbarirtak, Dhaka 1212), built with Next.js 15, Tailwind CSS 4, Motion and Lenis. Frontend only: contact actions open WhatsApp, the phone dialer, email or Google Maps.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploy (Vercel)

Import this repository on vercel.com and press Deploy. No settings or environment variables to change.

## Edit content

- Business details, membership plans, services and gallery: `src/content/gym.ts`
- Photos and logo: `public/gym/` (from the gym's Google Maps listing and Facebook page)

## Sections

Preloader → pinned hero (headline, a stack of real gym photo cards, giant chapter word, chapter pill bar) → highlight cards → marquee → about → programs accordion → membership plans → marquee → the floor → orange call-to-action band → join form (WhatsApp) → sideways-sliding columns (programs, numbers, visit, map) → champions → FAQ → footer.
