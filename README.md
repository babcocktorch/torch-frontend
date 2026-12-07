# Torch Frontend

This is the frontend application for **The Torch**, built with [Next.js](https://nextjs.org), [Tailwind CSS](https://tailwindcss.com/), and [Sanity](https://www.sanity.io/).

## Tech Stack

- **Framework:** Next.js 15
- **Styling:** Tailwind CSS v4, Radix UI primitives
- **CMS:** Sanity
- **Database / Auth:** Supabase (community image storage)
- **State Management:** Jotai
- **Email:** Resend
- **Messaging/Queues:** Upstash QStash

## Getting Started

Requires [Bun](https://bun.sh) 1.2+. Install the dependencies:

```bash
bun install
```

Then, run the development server:

```bash
bun dev
```

Type-check and lint with `bun run ts-lint` and `bun run lint`.

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment Variables

Make sure to set up your `.env.local` file. You can use `.env.example` as a reference for required variables.

## Content model

Every post has a **section** (News, Opinions, Arts, Communities, Blogs, Multimedia, Sponsored), which alone decides where it appears. Only News reaches the homepage. **Tags** group coverage across sections (Theatre, Music, Culture, BIMUN26) and print at the foot of the article as "See more on".

Opinion pieces also carry a type (Editorial, Op-Ed, Letter); Multimedia posts carry a type (photo essay, video, image). Sponsored posts are served from `/sponsored/<slug>`, videos from `/video/<slug>`, single images from `/image/<slug>`, everything else from `/p/<slug>`.

The Studio has two singletons: **Editors' Choice** (the ranked Opinions rail) and **Policy page**.

### One-off migration

`scripts/migrate-sections.ts` moves existing posts onto sections, collapses the BIMUN tags and creates the new tags and singletons. It needs a Sanity token with Editor rights:

```bash
SANITY_WRITE_TOKEN=... bun --env-file=.env.local scripts/migrate-sections.ts          # dry run
SANITY_WRITE_TOKEN=... bun --env-file=.env.local scripts/migrate-sections.ts --apply  # write
```
