# Premium Personal Website

A cinematic, single-page parallax portfolio built with Vite, React, and Tailwind CSS.
Designed for Bruna Silveira Gonçalves.

## Features
- **Hero Parallax Sequence**: A hardware-accelerated scroll sequence loader.
- **Config-Driven Content**: Everything on the site is editable via a single `src/config.js` file.
- **Dark Mode Aesthetic**: A clean, premium dark theme.
- **Theme Switching**: Fades between different site modes via the left-side navigation.

## Installation & Running

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server (runs on port 8080):
   ```bash
   npm run dev
   ```
3. Open `http://localhost:8080` in your browser.

## Editing Content

All editable text, project lists, certifications, and learning paths are defined in **`src/config.js`**. 
You do not need to edit the UI components directly.

### How to Replace the Hero Background Frames
In `src/config.js`, update the `heroBackground` object:
1. Set `frameUrlPattern` to the Base URL of your sequence images.
   - Example: `https://example.com/frames/img-{n}.webp`
   - The `{n}` tag will automatically be replaced by the padded frame index (e.g. `001`, `002`).
2. Set `frameCount` to match the exact number of frames in your sequence.

### How to Edit Projects or Certifications
Simply locate the `projects: [ ... ]` or `certifications: [ ... ]` arrays in `src/config.js` and add/edit objects in the array. The website layout will automatically adapt.

### How to Change the Accent Color
1. Open `tailwind.config.js`.
2. Locate `colors.accent`.
3. Change the HEX values for `DEFAULT`, `light`, and `dark` to your new brand color.

## Deployment

To deploy the application to Vercel or Netlify:
1. Push this repository to GitHub.
2. Link the repository to your hosting provider.
3. Use the build command: `npm run build`
4. Set the Publish directory to: `dist`
