# Secret Birthday Website ❤️

A mobile-first romantic birthday surprise with an actual server-checked password gate. It is designed for phones and opens in the recipient's browser from a WhatsApp link.

## 1) Personalize it

Open `script.js` and change:
- `HER_NAME`
- `YOUR_NAME`

Open `index.html` and edit the letter, captions, wishes and final message to make them sound like you.

## 2) Add your photos and song

Put up to 30 of your own images in `assets/` with these exact names:
- `photo-01.jpg`
- `photo-02.jpg`
- `photo-03.jpg`
- Continue the same pattern through `photo-30.jpg`

The gallery is already prepared with 30 photo spaces and captions. If you only have fewer than 30 photos, the remaining spaces show a placeholder. You can change the captions in `index.html`.

You can use `.jpg` files. Keep them reasonably compressed (ideally under 500 KB–1 MB each) so the site loads quickly on mobile data.

For music, add a song you have permission to use as `assets/song.mp3`. Mobile browsers require a tap before music can play; the Music button handles that.

## 3) Publish it free with password protection (Cloudflare Pages)

GitHub Pages alone cannot securely protect a static website. This project includes Cloudflare Pages Functions so the password is checked on the server.

1. Create a GitHub repository and upload the contents of this folder (not the ZIP file itself).
2. Create/sign in to a free Cloudflare account.
3. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
4. Choose your GitHub repository.
5. Framework preset: **None**. Build command: leave blank. Build output directory: `/` (or `.` if the dashboard asks for a relative directory).
6. Deploy. Cloudflare will provide a free `*.pages.dev` URL. No paid domain is needed.
7. In your Pages project, open **Settings → Variables and Secrets → Add** and add these two variables:
   - `SITE_PASSWORD` = the password she should enter
   - `ACCESS_TOKEN` = a long random secret string (at least 32 random characters)
   Mark them as secrets if the dashboard offers that option.
8. Redeploy the project after adding the secrets.

The `/login` screen is public; all other website paths are redirected there until the correct password is entered. The access cookie lasts 7 days on that browser.

## 4) Send it on WhatsApp

Send her the Cloudflare `pages.dev` URL with a message like:

"There's a little surprise waiting for you here ❤️ Open it when you have a quiet minute: [YOUR LINK]"

Send the password separately (or as a second WhatsApp message) so the surprise stays a surprise.

## Important privacy note

The password gate protects the website through a server-side check, but anyone who has both the link and password can open it. Use a unique password and don't post the link publicly. The Cloudflare project owner can access the uploaded files. Do not put private information in the page that you would not want shared if the password is forwarded.

## Folder structure

- `index.html` — birthday experience
- `login.html` — password entry screen
- `style.css` — responsive romantic styling and animations
- `script.js` — names, music button and cake interaction
- `functions/_middleware.js` — protects website routes
- `functions/api/unlock.js` — checks the password server-side
- `assets/` — put your photos and music here
