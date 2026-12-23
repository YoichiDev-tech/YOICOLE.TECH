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

- `/` — home, services, work approach, process, about and contact sections
- `/contact` — project enquiries by email
- `/pricing` — how project estimates are scoped
- `/faq` — answers about projects and delivery
- `/developers` — technical collaboration information
- `/terms-of-use` — website terms
- `/privacy` — information about the theme preference and email enquiries
- `/regulation-information` — service and contact information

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

Most page content is kept in its page component. FAQ and pricing content are stored in `src/data/faqData.js` and `src/data/pricingData.js`.

## Theme and contact

The theme control in the header switches between light and dark themes. The selected theme is saved in browser local storage under `yc-theme`.

Contact links open the visitor’s email application and address `hello@yoicole.tech`. The site does not currently use a contact form or backend.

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
