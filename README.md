# Zou — Agriculture Company Site

Marketing site for Zou, an agricultural investment company that connects investors with farmers, ranchers and private foresters. Visitors can browse farm shares by category and term, read how the programme works, and reserve a share through the contact form.

## Live demo

**https://react-agrip-page.vercel.app**

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4 and framer-motion. The site is fully static: filters, the testimonial carousel, the FAQ accordion and the contact form (with client-side validation and a success state) all run in the browser. No email is sent.

### Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

`npm run build` produces the production build that Vercel deploys from the repo root.

## Sections

- Sticky navigation with a mobile menu
- Hero with an SVG field illustration (no external images)
- Services: what Zou does for investors and farmers
- Farm shares: nine projects filterable by category (crops, livestock, forestry, horticulture) and term
- Impact stats with count-up numbers
- How it works: the four-step process
- Testimonials carousel
- FAQ accordion
- Contact form with validation and success state
- Footer

## Legacy

The original Create React App implementation (2024) is preserved in [`legacy/`](legacy/) for history. It is not built or deployed.
