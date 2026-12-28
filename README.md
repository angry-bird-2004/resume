# Resume portfolio

A React and Vite portfolio with an admin panel for editing the resume and portfolio content.

## Run locally

```sh
npm install
npm run dev
```

Open `/admin` to manage the site. The panel edits profile details and roles, section visibility, About highlights, technology badges, services, skill groups and ratings, projects, process steps, and education. Existing entries stay in a compact list; select **Edit** beside an entry to show its fields, then select **Done** to close them. Changes are saved automatically in the current browser. Use **Export JSON** to back up the content or **Import JSON** to restore it in another browser.

The admin editor currently uses browser `localStorage`; changes are not written to the deployed site or shared with other visitors. To publish edits for everyone, update the site's deployment data or connect a server-side CMS.

## Checks

```sh
npm run lint
npm run build
```
