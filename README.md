# Jalsa Garden – Next.js Frontend

Responsive light-theme wedding venue site inspired by the supplied Jalsa Garden logo and design. It includes Home, About, Venue, Events, Gallery and Contact pages, Framer Motion animations, a mobile navigation drawer, gallery filtering and lightbox, FAQs, enquiry fields, phone and map links.

## Run locally
Requires Node.js 20.9+ (Node.js 22 LTS recommended).
```bash
npm install
npm run dev
```
Open http://localhost:3000.

Build check: `npm run build` and `npm run start` for production. Type check: `npm run typecheck`.

## Content and images
- Update phone, location, indicative price, specifications, event details and source links in `lib/content.ts`.
- The supplied artwork and logo are in `public/images`. Concept images are displayed using CSS background cropping from the reference design, **not verified venue photography**. Replace these with licensed high-resolution original venue images before public launch.
- One venue listing image from Mandap is included with attribution. Source: https://www.mandap.com/ghazipur/jalsa-garden-in-ghazipur. Confirm publication rights before deployment.
- Rates, capacities, room count, parking and booking terms are indicative from user-provided listings. Verify all details directly before publishing.
- The enquiry form prepares a WhatsApp message; it does not save, send automatically or confirm a booking. Verify the number is WhatsApp-enabled.

## Future MongoDB integration
This is frontend only, no database, authentication, admin dashboard or payment processing. Next.js App Router is ready for adding route handlers such as `app/api/enquiries/route.ts`. Add MongoDB connection code in a server-only module, store credentials in `.env.local`, validate submissions on the server, add rate limiting and secure admin authentication. Do not expose MongoDB credentials in public client code.
