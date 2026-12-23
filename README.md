# PDF Toolkit

A browser-based, installable (PWA) toolkit for PDFs, scanning, OCR and basic video editing. It is plain HTML, CSS and JavaScript, with no build step and no backend. The code processes your files on your device and does not upload them.


## Features

| Tool | What it does |
|---|---|
| **Scan to PDF** | Camera or photo upload, automatic edge detection and perspective correction, manual corner adjustment, filters, brightness/contrast/sharpen, reordering, heading, title and page numbers |
| **Create PDF** | Builds a PDF from images, `.docx`, `.txt` or typed text (including Bengali) |
| **Merge PDFs** | Combines two or more PDFs in the order you choose |
| **Split / pages** | Keeps or deletes pages (e.g. `1-3, 5, 8-`), or splits every page into a ZIP |
| **Lens** | Upload images and select English or Bengali text on them; watermark and live previews are available |
| **Compress PDF** | Three levels, an optional target size in MB, and grayscale |
| **Make ZIP** | Packs any files into a ZIP, with optional compression |
| **Multicam video** | Up to 8 cameras, separate audio, auto-sync by sound, live cutting, export at 480p, 720p or 1080p |
| **Color grade** (incomplete) | Basic correction, color wheels, curves, HSL secondary, presets, scopes, photo/video export |
| **Image to text** | OCR from the camera or an image, with copyable and editable text |

## Getting started

Serve the folder over HTTP. The camera, service worker and install option need `localhost` or HTTPS.

```bash
cd Pdf-maker-main
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Any static host, such as GitHub Pages or Netlify, also works.

To install it, use the **Install on this device** button when it appears, or your browser’s “Add to Home Screen” option.

## Project structure

```
Pdf-maker-main/
├── index.html      # The whole app: UI, styles and logic
├── sw.js           # Service worker (offline cache)
├── manifest.json   # PWA manifest
├── icon-192.png
└── icon-512.png
```

## Dependencies

Loaded from CDNs only when a feature needs them, with a backup URL:

| Library | Version | Used for |
|---|---|---|
| pdf-lib | 1.17.1 | Creating and editing PDFs |
| PDF.js | 3.11.174 | Rendering PDF pages |
| Tesseract.js | 5.1.1 | OCR |
| Mammoth | 1.6.0 | Reading `.docx` text |
| JSZip | 3.10.1 | ZIP files |
| @pdf-lib/fontkit | 1.1.1 | Embedding the Bengali font |

Fonts: Noto Sans Bengali (searchable PDF) and Hind Siliguri.

An internet connection is needed the first time a library, font or OCR language is used. The service worker caches files for later use.

## Keyboard shortcuts (Multicam)

- `Space`: play or pause
- `1`–`8`: cut to that camera

## Limitations

- **Create PDF** draws text as images, so it cannot be selected. From `.docx` files only the plain text is kept.
- **Compress PDF** turns pages into images, so keep your original.
- **Searchable PDF** leaves rotated pages unchanged. Bengali OCR may be less accurate than English.
- Password-protected PDFs may not open.
- **Multicam** auto-sync compares about the first 3 minutes of sound and handles offsets up to 45 seconds. Export runs in real time, producing MP4 or WebM depending on the browser.
- **Color grade** requires WebGL.

## Releasing an update

Change the cache name in `sw.js` (`pdf-toolkit-v15`) and the version shown in `index.html` (`v15`) together.
