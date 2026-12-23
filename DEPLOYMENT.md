# Deployment

## Initial provider

Use Vercel for the first YOICOLE.TECH React/Vite deployment unless a concrete technical or commercial reason supports Cloudflare instead.

## Vercel checklist

- Confirm the Git repository and production branch.
- Build command: `npm run build`.
- Output directory: `dist`.
- Configure environment variables only when required.
- Confirm SPA route fallback behaviour if client-side routing is used.
- Configure the custom domain and verify DNS.
- Check HTTPS and canonical URL.
- Test the production build, not only the local development server.
- Review deployment logs and resolve build warnings that affect delivery.

## Cloudflare evaluation

Cloudflare may be a good fit for static hosting, DNS and edge/server functionality. Before selecting it, verify current framework support, build settings, runtime compatibility, functions model, environment variable handling and deployment workflow.

Do not assume a Node.js Express server can be deployed unchanged to Workers. Workers use a different runtime model and may require adaptation. If a conventional Node runtime is required, compare the available hosting options before choosing.

## Provider decision

Keep one primary deployment path for the first release. Reconsider Cloudflare when there is a defined requirement such as existing Cloudflare infrastructure, edge execution, a specific storage service, cost, performance or operational preference.
