# Dakhina Mohanta Portfolio

A modern React + Three.js portfolio with a dark neon visual style, animated sections, hover interactions, a theme toggle, and a contact form.

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the local URL shown in the terminal.

## Profile image

Place your photo at:

`public/profile.png`

The hero section automatically uses that file and falls back to a generated avatar if it is missing.

## Notes

- The contact form opens a prefilled email draft to `litunk83@gmail.com`.
- You can replace the placeholder project cards in `src/data.js` with your own work.

## Deploy to GitHub Pages

This project now includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Ensure your git remote points to a real GitHub repository:

```bash
git remote set-url origin https://github.com/<your-username>/<your-repo>.git
```

2. Push to `main`:

```bash
git add .
git commit -m "Add GitHub Pages deployment workflow"
git push -u origin main
```

3. In your GitHub repository settings:
- Open **Settings -> Pages**
- Under **Build and deployment**, select **Source: GitHub Actions**

After the workflow finishes, your site will be available at:

`https://<your-username>.github.io/<your-repo>/`
