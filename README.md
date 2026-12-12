# Discord V2 Bot

A minimal Discord bot built with discord.js and Discord Components V2.

## Commands

- `/ping` — checks whether the bot is responding.
- `/panel` — posts a Components V2 panel with a working status button.

## Setup

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `apps/bot/.env.example` to `apps/bot/.env`.
4. Set `DISCORD_TOKEN` and `DISCORD_CLIENT_ID` in that file.
5. Run `npm start`.

Keep the bot token private. Never commit `.env` or share the token in chat.

## Runtime

This version uses the Discord Gateway. The bot must stay running on a computer or hosting service to respond to interactions. It does not need a website, Discord Activity, or GitHub Pages.

## Components V2

Messages use Discord's native Components V2 layout with a container, text display, and button. This is Discord's own message UI, not a custom web page.
