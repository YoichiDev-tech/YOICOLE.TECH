# YOICOLE.TECH

Independent software development for practical business problems.

This repository contains the YOICOLE.TECH website. It introduces the studio, its services and working approach, and gives visitors a direct way to start a project conversation.

## Run locally

Install the dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Vite prints the local address in the terminal.

## Pages

- `/` — home: services, example problems, process, Founding Partners, about and contact sections
- `/contact` — project enquiries by email
- `/pricing` — how project estimates are scoped
- `/faq` — answers about projects and delivery
- `/developers` — technical collaboration information
- `/terms-of-use` — website terms
- `/privacy` — information about the theme preference and email enquiries
- `/regulation-information` — service and contact information
- any other path — a "page not found" page

The pages are selected by pathname in `src/App.jsx`. `vercel.json` sends page requests to the app so direct visits and refreshes work on Vercel.

## Project structure

```text
src/
  components/
    common/      Shared layout and UI components
    layout/      Site header and footer
    sections/    Home page sections
  data/          Service, process, FAQ and pricing content
  Pages/         Page-level components
  styles/        Global styles and design tokens
```

Most page content is kept in its page component. Services, example problems, process steps, FAQ and pricing content are stored in `src/data/`.

## Contact details and founder info

`src/data/siteConfig.js` holds the contact email, the WhatsApp number and the founder details shown in the About section. Empty values are hidden, so fill in `whatsappNumber` and `founder.name` (plus an optional bio and photo) when you are ready to show them.

The number of Founding Partner spots is set by `SPOTS_REMAINING` in `src/components/sections/FoundingPartnersSection.jsx`.

## Theme and contact

The theme control in the header switches between light and dark themes. The selected theme is saved in browser local storage under `yc-theme`.

Contact links open the visitor’s email application and address `hello@yoicole.tech`, or WhatsApp once a number is configured. The site does not currently use a contact form or backend.

## Useful commands

```bash
npm run dev      # start the local development server
npm run build    # create a production build in dist/
npm run preview  # preview the production build locally
npm run lint     # run ESLint
```

## Deployment

The project is configured for Vercel. Use `npm run build` as the build command and `dist` as the output directory.

Before publishing the legal information pages, add the operator’s legal identity and any applicable business registration details. Those details are not present in this repository and should not be guessed.
