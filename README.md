# Mohan Babu Portfolio

A responsive, statically deployable portfolio for Mohan Babu, Full-Stack Software Developer. It presents professional experience, engineering projects, technical skills, education, research, and contact information.

## Technology Stack

- React 19 and TypeScript
- Vite 6
- Tailwind CSS 4 through its Vite plugin, with a custom CSS design system
- Lucide React and react-icons
- Vitest 5, jsdom, and React Testing Library

## Portfolio Sections

- Hero with profile photo, availability, resume download, and technology signature
- AdeptView internship experience
- RouteLens and recruitment project showcases with illustrative interface previews
- Interactive technology icon gallery
- Education and research publication
- Contact actions and footer

## Project Structure

```text
public/
	favicon.png
	images/mohanbabu.jpeg
	resume.pdf
src/
	components/       Shared navigation, cards, icons, mockups, modal, and footer
	data/             Editable profile, experience, project, skill, and education data
	hooks/            Active-section navigation
	sections/         Hero, experience, projects, skills, background, and contact
	utils/            Browser utilities
	App.tsx           Page composition and optional canonical URL
	index.css         Theme tokens, responsive layout, and component styles
	types.ts          Shared TypeScript data types
	App.test.tsx      Component and interaction tests
```

## Run Locally

Requires Node.js 20.19+ or 22.12+ and npm.

```sh
npm install
npm run dev
```

## Test and Build

```sh
npm test
npm run build
```

## Portfolio Content and Assets

- Update name, contact details, social links, and asset paths in `src/data/profile.ts`.
- LinkedIn is intentionally unset. Set `linkedinUrl` to the verified profile URL before displaying that link.
- Edit internship information in `src/data/experience.ts`.
- Update project descriptions, highlights, technology stacks, repository links, and preview assets in `src/data/projects.ts`. Project layouts alternate automatically. Add a new preview kind in `src/components/ProjectVisual.tsx` and implement its mockup component.
- Update education and publication details in `src/data/education.ts`.
- Update the icon gallery in `src/data/skills.ts` and technology icon metadata in `src/data/technologies.ts`.
- The RouteLens and recruitment interfaces are illustrative React/CSS mockups, not screenshots of deployed products.
- `public/images/mohanbabu.jpeg`, `public/resume.pdf`, and `public/favicon.png` are included public portfolio assets. Replace each asset at the same path to update it. The resume is intentionally included as the downloadable portfolio resume.
- Add project screenshots under `public/projects/`, then add their root-relative paths to a project's `screenshots` array. The preview dialog supports future screenshots and local demo video URLs.
- Set `VITE_SITE_URL` at build time to configure a canonical URL once a deployment domain is available. No domain is assumed.

## Deployment

Run `npm run build` and publish the generated `dist/` directory to a static host. Configure Vite's base path if the site will be served from a subdirectory. Provide `VITE_SITE_URL` at build time when a canonical domain is known.