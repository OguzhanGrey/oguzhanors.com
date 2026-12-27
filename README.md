# Oğuzhan Örs

Personal site: https://oguzhanors-com.vercel.app

Built with Next.js 14, TypeScript and Tailwind CSS. Projects and articles are MDX files. Pages are generated at build time.

## Run locally

```bash
git clone https://github.com/OguzhanGrey/oguzhanors.com.git
cd oguzhanors.com
npm install
npm run dev
```

The contact form needs the SMTP values listed in `.env.example`.

## Where things are

- `lib/profile.ts`: title, contact details, experience, education and skills
- `content/projects`: one MDX file per project (`category` is `Embedded`, `AI / ML` or `Web`)
- `content/writing`: one MDX file per article

A file with `published: false` is not shown on the site.
