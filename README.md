# Friendly Spin — gentle roulette-style PWA

A simple, non-gambling spinning wheel designed to be calm and easy to use.
It runs as a Python Flask web app and can be installed as a Progressive Web App (PWA).

## Features
- Large touch-friendly colour and number choices.
- Six-section wheel drawn with the HTML Canvas API.
- Spin animation and positive feedback after every spin.
- A score made of "happy stars"; every spin earns at least one.
- No money, betting, penalties, losing messages or time pressure.
- Responsive layout, keyboard focus styles and reduced-motion preference support.
- PWA manifest and service worker for installability and offline use after first load.

## Run locally

Python 3.9+ is recommended.

```bash
python -m venv .venv
source .venv/bin/activate       # Windows: .venv\\Scripts\\activate
pip install -r requirements.txt
python app.py
```

Open http://localhost:5000

## Install as a PWA
For local testing, localhost is treated as a secure context by browsers.
For installation on another device, deploy behind HTTPS, then use the browser's
"Install app" or "Add to Home Screen" option.

## Notes for care settings
This is a light entertainment activity, not a clinical or cognitive assessment.
A familiar person or carer may want to sit alongside the player, read the prompts
aloud, and offer help with the controls. Keep sessions short and stop whenever
the player is tired or no longer enjoying it.

## Project structure
- `app.py` — Python Flask server
- `templates/index.html` — app layout
- `static/game.js` — wheel drawing, selection and scoring
- `static/style.css` — accessible visual styling
- `static/manifest.json` and `static/sw.js` — PWA support

## Build a Docker image

```bash
docker build -t friendly-spin:1.0.0 .
docker run --rm -p 8080:8080 friendly-spin:1.0.0
```

Open http://localhost:8080.

The container uses Gunicorn and listens on the `PORT` environment variable
(defaulting to 8080), making it suitable for Google Cloud Run.

## Deploy to Google Cloud Run

Build and push using Cloud Build (replace the project ID and repository if needed):

```bash
gcloud builds submit \\
  --tag europe-west2-docker.pkg.dev/PROJECT_ID/containers/friendly-spin:1.0.0 .
```

Deploy the image:

```bash
gcloud run deploy friendly-spin \\
  --image europe-west2-docker.pkg.dev/PROJECT_ID/containers/friendly-spin:1.0.0 \\
  --region europe-west2 \\
  --port 8080 \\
  --memory 256Mi \\
  --cpu 1 \\
  --min 0 \\
  --max 3 \\
  --no-allow-unauthenticated
```

Use `--allow-unauthenticated` instead if the game should be publicly accessible.
