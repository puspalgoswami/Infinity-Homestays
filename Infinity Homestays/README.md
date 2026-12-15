# Infinity Homestay website MVP

Static, responsive HTML/CSS with TypeScript for interactions (compiled to `script.js`).

## Run locally
Open `index.html` in a browser, or serve this folder with a static web server.

## Update TypeScript
Install Node.js and run:

```bash
npm install
npm run build
```

This compiles `script.ts` to `script.js` using the included `tsconfig.json`.

## Before publishing
- Verify the existing phone/WhatsApp number, email, address, room pricing and room occupancy.
- Replace the room-photo placeholders with real room images.
- Confirm all listed amenities and experiences are actually available.
- Add a verified guest review only with permission.
- Add an accurate property map pin.

The supplied landscape photos are organized in `assets/images/` and used throughout the gallery and editorial sections.

## Location / Google Maps
The Location section now includes the supplied Google Maps pin and an embedded map centered at the coordinates resolved from the short link (27.0484151, 88.336552). The directions CTA opens the original Google Maps short link.
