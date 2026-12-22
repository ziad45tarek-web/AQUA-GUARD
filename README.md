# AQUA GUARD — Vercel deployment package

This package is built from the AQUA GUARD single-file preview currently available in this conversation. It adds a Vercel serverless endpoint at `/api/weather` that performs Open-Meteo geocoding and forecast requests server-side. No API key is required by Open-Meteo for this use.

## Deploy
1. Upload this folder's contents to a new GitHub repository (or a new branch; do not overwrite an existing project until reviewed).
2. Import that repository in Vercel.
3. Framework Preset: Other. Build Command: leave empty. Output Directory: `.`.
4. Deploy. Open `https://YOUR-DOMAIN/api/weather?city=Cairo` to verify JSON, then open the site and press weather refresh.

The weather UI intentionally shows `--` and an error when the live API fails; it does not present sample values as real weather.

## Important scope note
This is a deployable package based on the single-file preview artifact available here, not a verified recovery of any separate original multi-file source repository. Review the site content and test the deployed endpoint before presenting it as production-ready.
