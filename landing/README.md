# Babblet landing page

Open [index.html](index.html) directly in a browser. The page is static and self-contained. It does not need the Babblet launcher, a microphone, a model download, or a build step.

To preview over HTTP from the repository root:

```powershell
python -m http.server 8000 --bind 127.0.0.1 --directory landing
```

Then open [http://127.0.0.1:8000](http://127.0.0.1:8000).

The browser image was captured from Babblet's web interface with hand-written English and French text served by a synthetic fixture. The facing-reader image was rendered offscreen from the native QML app and an unpaired build, with hand-written English and Hebrew text. Neither image came from a live session.

From the repository root, run `node --test tests/landing.test.mjs` to check the links and local assets.
