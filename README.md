# A New Year Surprise for Mahi ✨

A small three-page Electron app with a photo gallery and animations.

## Run it
1. Install Node.js (LTS) if it is not installed.
2. Open this folder in VS Code or a terminal.
3. Run:
   ```bash
   npm install
   npm start
   ```

## Pages
1. **The Wish** — animated greeting and cover photo.
2. **Little Moments** — four-photo gallery with a full-screen viewer for all five photos.
3. **A Note for You** — New Year message and replay button.

## Replace or add photos
The five current pictures are in the main folder:
- `mahi-1.webp` through `mahi-5.webp`

To replace one, keep the same filename and overwrite the image. The gallery currently uses photos 1–4, and the cover uses photo 4. Photo 5 is available in the full-screen viewer. To add more, update the gallery in `index.html` and the photo viewer logic in `renderer.js`.

## Customize the message
Edit the text in `index.html`. The year is currently set to 2027.
