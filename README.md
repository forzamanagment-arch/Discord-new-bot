# Discord LG Bot

A Discord moderation bot with a React dashboard UI.

## Dashboard

The dashboard is built with Vite and React. GitHub Actions publishes it to GitHub Pages on every push to `main`.

After the first successful workflow, enable GitHub Pages in repository settings if prompted and select **GitHub Actions** as the build source.

Expected dashboard URL:
`https://forzamanagment-arch.github.io/Discord-new-bot/`

## Local development

```sh
npm install
npm run build:dashboard
```

## Bot

Copy `apps/bot/.env.example` to `.env` and provide `DISCORD_TOKEN` and `DISCORD_CLIENT_ID`. Never commit credentials.
