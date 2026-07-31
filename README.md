# S.T.A.R.S.

S.T.A.R.S. is an early-stage legal research interface prototype built with React, TypeScript and Vite.

## Current status

This repository contains a frontend prototype. Authentication, server-side storage, encryption and live AI research are not yet implemented. Do not enter confidential, privileged or sensitive case information.

The generated briefings are demonstrations and are not legal advice. Important legal information must be verified with current primary sources and, where appropriate, a qualified legal professional.

## Local development

```bash
npm ci
npm run dev
```

## Checks

```bash
npm run lint
npm run build
```

## Deployment

Cloudflare Workers Builds watches the `main` branch. Pull-request branches create non-production preview versions so changes can be checked before they are merged and deployed to the public Worker.
