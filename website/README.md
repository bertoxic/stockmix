# Stockmix website

The marketing site builds the homepage, pharmacy page, and five static product guides with Node.js and has no package dependencies. The homepage, pharmacy page, guides, navigation, download links, and FAQ work with JavaScript disabled. A small optional script switches the homepage photos.

## Deploy on Vercel

Import the repository as a Vercel project and select **website** as its Root Directory. Use the **Other** framework preset. The included `vercel.json` runs `node build.mjs` and serves **dist**.

For a custom domain, add it in Vercel, set the Production environment variable **SITE_URL** to its HTTPS origin, and redeploy. Without that override the build uses **VERCEL_PROJECT_PRODUCTION_URL**. Keep Vercel’s system environment variables enabled. Preview builds discourage indexing. Production builds include absolute canonical URLs, social previews, and a sitemap at `/sitemap.xml`.

## Local preview

From the website directory, run:

```sh
node build.mjs
python -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open http://localhost:4173. Local builds without a public origin discourage indexing. Edit guide and FAQ copy in `content.mjs`, layout in `build.mjs`, and styling in `assets/site.css`. Rebuild after edits.
