# THE LNN FILES
React + Vite + Tailwind CSS v4 portfolio. No backend.

## Run in VS Code
1. Install Node.js (LTS) from https://nodejs.org, then restart VS Code.
2. Unzip, then in VS Code choose File > Open Folder > `lnn-files` (the folder that holds `package.json`).
3. Open Terminal > New Terminal and run:

       npm install
       npm run dev

4. Ctrl+click the http://localhost:5173 link. Press Ctrl+C in the terminal to stop.

If PowerShell says scripts are disabled, choose "Command Prompt" from the arrow beside the terminal's + button.

## Production build
    npm run build
    npm run preview

## Editing
- Text: `src/data/`
- Images: overwrite the file in `public/images/` with the same name and extension (for example the corrected BINHI screenshots).
- Colours: the `@theme` block in `src/index.css`. Tailwind v4 needs no tailwind.config.js.

## GitHub
Install Git, create an empty repository at https://github.com/new (no README), then:

    git init
    git add .
    git commit -m "Add THE LNN FILES portfolio"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/the-lnn-files.git
    git push -u origin main

If Git asks who you are, run `git config --global user.name "Your Name"` and
`git config --global user.email "you@example.com"`, then commit again.

## Vercel
1. Sign in at https://vercel.com with GitHub.
2. Add New > Project > import `the-lnn-files`.
3. Keep the Vite preset (build `npm run build`, output `dist`) and select Deploy.
4. Open the live URL on a computer and a phone: check images, missions, refresh, reset and contact links.

Keep your old ASP.NET project in its own separate folder as the backup.
Skill logos are from Devicon (MIT licence in `src/assets/icons`).
