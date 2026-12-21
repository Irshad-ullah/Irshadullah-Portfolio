# Irshad Ullah: portfolio

My portfolio site: four projects, each with a case study showing how it is built, from the screen down to the database. It is a static site with no backend or database of its own.

## Projects on the site

| Project | What it is |
|---|---|
| [Muqayyim](https://github.com/Irshad-ullah/Muqayyim) | An AI career platform that turns a CV into a skills profile, matches it to IT roles, verifies skills with quizzes, and runs adaptive mock interviews. Final year project, team of three. |
| [MovieApp](https://github.com/Irshad-ullah/MovieApp) | A Flutter movie app that recommends what to watch from the ratings you give. |
| [RealChat](https://github.com/Irshad-ullah/Realtime-chat) | A real-time chat system where people in the same business can message each other instantly. |
| [MealCatalogue](https://github.com/Irshad-ullah/MealCatalogue) | A React Native app for browsing meals by category, with ingredients, steps and favourites. |

## Built with

- Next.js 16 (App Router) and React 19
- TypeScript in strict mode
- Tailwind CSS 4
- Lucide icons

The site has light and dark themes, works on phones and desktops, and generates its own share images.

## Run the site

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/Irshad-ullah/Irshadullah-Portfolio.git
cd Irshadullah-Portfolio
npm install
npm run dev        # development, http://localhost:3000
```

Other commands:

```bash
npm run build      # production build
npm start          # serve the production build
npm run lint       # lint
npm run typecheck  # type check
```

## Project structure

```
src/app/         pages, share images, sitemap and global styles
src/components/  page sections and interface parts
src/content/     all the text: profile, projects and skills
src/hooks/       scroll reveal and active menu section
src/lib/         theme script and share image drawing
public/          CV, certificate and screenshots
assets/          fonts for the share images
```

## Edit the content

All text lives in `src/content/`. You don't need to touch the components.

| File | What it holds |
|---|---|
| `site.ts` | Name, intro, links, email, navigation, CV setting, About and Contact text |
| `projects.ts` | Every project: summary, layers, how it works, highlights, screenshots |
| `skills.ts` | Skill groups and the "Also learned" list |

The home page has one card layout for each of the four projects, in the order they appear in `projects.ts`. A fifth project gets a case study page automatically, but you need to add its card in `src/components/project-cards.tsx`.

Colours are CSS variables at the top of `src/app/globals.css`. The dark values appear twice there, so change both.

## Replace the CV

Save the new PDF over `public/Irshad-Ullah-CV.pdf`, keeping the same file name.

To hide every CV button, set `cv.enabled` to `false` in `src/content/site.ts`. Delete the PDF from `public/` as well, or it will still open from its direct address.

## Replace screenshots

Save the new image over the old one in `public/images/`, keeping the same file name. Sizes are read from the file. Update its `alt` text in `projects.ts` if the content changed.

To add a screenshot, put the file in `public/images/`, import it at the top of `projects.ts` and add it to the project's `screenshots` list.

Phone screenshots are 1080×2400. Desktop screenshots are about 1920×1080.

## Deploy to Vercel

1. In Vercel, choose **Add New > Project** and import this repository. The default settings work.
2. Add an environment variable: `NEXT_PUBLIC_SITE_URL` with your full address, for example `https://your-domain.com`.
3. Deploy.

`NEXT_PUBLIC_SITE_URL` sets the canonical links, sitemap and share images. Without it they point to `http://localhost:3000`. It is read at build time, so redeploy after changing it.

## Share images and icons

Share images are drawn at build time by `src/lib/og-image.tsx`, using the fonts in `assets/`. Brand icon paths in `src/components/brand-paths.ts` come from Simple Icons (CC0).

## Contact

[LinkedIn](https://www.linkedin.com/in/irshad-ullah-a405452a1/) · [GitHub](https://github.com/Irshad-ullah)
