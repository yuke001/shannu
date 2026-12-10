# A Little Surprise

A two-page, pastel-themed surprise website built with plain HTML, CSS, and JavaScript.

## Pages

- `index.html` — landing page with a QR-code display area.
- `surprise.html` — interactive envelope reveal with a customizable message.

## Run locally

Open `index.html` in a browser. No build tools or dependencies are required.

## Add your QR code

1. Create a QR code that points to the published website page or song destination.
2. Save the image as `my-qr.png`.
3. Place it in `assets/qr-code/my-qr.png`.

The landing page automatically displays the image when it is present. Until then, it shows a decorative placeholder. The placeholder is not a working QR code.

## Customize the surprise message

Edit the `PERSONAL_MESSAGE` constant near the top of `js/surprise.js`. Keep the backticks around the message so you can include multiple lines.

## Publish with GitHub Pages

1. Push the project to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/(root)`, then save.
5. Wait for GitHub Pages to publish the site. Your landing page will be available at the Pages URL shown in Settings.

For a QR code that opens the site, use the published landing-page URL as the QR destination. If the QR should open a song instead, encode the song URL instead.

## Project structure

```
a_little_surprise/
├── index.html
├── surprise.html
├── README.md
├── css/
│   ├── style.css
│   └── surprise.css
├── js/
│   ├── main.js
│   └── surprise.js
└── assets/
    ├── fonts/
    ├── images/
    └── qr-code/
```

Fonts are loaded from Google Fonts. A system-font fallback is included in the CSS.