# Aurelia Estates

A real estate website built with React, Vite, Tailwind CSS and React Three Fiber.

![Home page on mobile](docs/home-mobile.png)

## Features

- Property search, filters and sorting, saved in the URL
- Saved properties (stored in the browser)
- 3D virtual tour
- Projects, services, about and contact pages
- Enquiry forms with validation

## Setup

```bash
npm install
npm run dev
```

To send forms, copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT`. Without it, forms run in demo mode and send nothing.

## Scripts

- `npm run build`: production build
- `npm run lint`: ESLint
- `npm test`: tests

## Folders

- `src/pages`: one file per page
- `src/components`: UI parts grouped by feature
- `src/data`: property and project content
- `src/utils`: filters, validation and form sending
