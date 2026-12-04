# Personal Website

## Description

Dev J. Shah's personal website, laid out like a GitHub profile. A sidebar with bio, booking links and socials sits beside six tabs:

- **Overview**: the GitHub profile README, a slot machine that wins a random blog or video, "Toronto right now" (live conditions, the CN Tower cam, planes overhead and sports scores) and "Off the keyboard" (gym stats, runs and places visited this year).
- **Speaking**, **Blogs**, **Videos**, **Projects** and **Certificates**.

Nearly everything updates on its own, refreshed every hour:

| Content | Source |
|---|---|
| Name art, tagline, bio and certificates | [GitHub profile README](https://github.com/busycaesar/busycaesar) |
| Talks | `engagements.json` in [Public_Speaking_Portfolio](https://github.com/busycaesar/Public_Speaking_Portfolio) |
| Blogs | dev.to and freeCodeCamp |
| Videos and the CN Tower cam | YouTube |
| Projects | GitHub |
| Gym stats | Lyfta |
| Runs | Strava widget |
| Toronto right now | Open-Meteo, NOAA, TTC, OpenSky, NHL, ESPN, MLB and others |

The only content kept in code is the list of places visited this year (`VISITED_PLACES` and `VISITED_PLACES_YEAR` in `src/siteConfig.js`). Links, hidden videos and hidden repos live in the same file.

Check it out here: [shahtech.info](https://shahtech.info)

## Running locally

Create a `.env` file with these keys (add the same ones in the Vercel project settings):

```
YOUTUBE_API_KEY=
DEV_TO_API_KEY=
LYFTA_API_KEY=
```

Then:

```bash
npm install && npm run dev
```

## Tech Stack

![Image Alt](https://skillicons.dev/icons?i=nextjs,react,tailwind,bootstrap,vercel)

## Author

[Dev J. Shah](https://github.com/busycaesar)
