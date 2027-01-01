# YOICOLE.TECH

Independent remote software studio focused on practical business problems in Singapore.

YOICOLE.TECH works with Singapore-based SMBs and solo operators to build full-stack tools, improve workflows and connect existing systems. Start with the way the work happens today, then agree a written scope for a maintainable solution.

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local address in the terminal.

## Pages

- `/` — home, services, illustrative examples, process and Founding Partners
- `/contact` — project enquiries and pilot applications
- `/pricing` — project estimates and discovery review
- `/faq` — common project and delivery questions
- `/developers` — technical collaboration information
- `/terms-of-use`, `/privacy`, `/regulation-information` — terms, privacy and cookie information, and business and service information

The pages are selected by pathname in `src/App.jsx`. `vercel.json` sends page requests to the app so direct visits and refreshes work on Vercel.

## Services

Services appear in priority order in `src/data/services.js`:

1. Custom internal tools and web applications.
2. Workflow improvement and lightweight automation.
3. Existing platform and website enhancements.
4. Integrations.
5. Discovery and technical review.

FAQ and pricing content are stored in `src/data/faqData.js` and `src/data/pricingData.js`. Illustrative operational situations and the service request demo are kept separate from client case studies.

## Founding Partners

The programme has three places for Singapore-based SMBs and solo operators. Each accepted participant receives a free pilot for one problem within a written, limited scope and provides short written feedback at agreed checkpoints. Applying does not guarantee acceptance. Any public case study or use of a participant's name, logo or testimonial requires separate permission.

## Contact and theme

Contact actions open email and, once configured, WhatsApp. The site does not use a contact form or backend. Contact details and optional founder information are held in `src/data/siteConfig.js`.

The header theme control saves the selected theme in browser local storage under `yc-theme`.

## Commands

```bash
npm run dev      # start the development server
npm run build    # build the production site in dist/
npm run preview  # preview the production build
npm run lint     # run ESLint
```

## Deployment

The project is configured for Vercel. Use `npm run build` as the build command and `dist` as the output directory.
