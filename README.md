# Mindling link page

The website at <https://mindlingstudio.github.io>. It has three designs, an admin page for editing, and no running costs, ads or third-party code.

## Change the page

### On any device: the admin page

Open <https://mindlingstudio.github.io/admin/>, sign in with your key, make changes and press **Publish**. The site updates in about a minute.

You can switch designs and change links, order, text, colors, backgrounds, logos, fonts, button styles and movement. **Past versions** shows every earlier change on GitHub.

**Create your key once:**

1. Open the admin page and expand **How to get a key**. Its link fills in most of the form on GitHub.
2. Set **Resource owner** to **mindlingstudio**.
3. Under **Repository access**, choose **Only select repositories** and pick **mindlingstudio.github.io**.
4. The only permission needed is **Contents: Read and write**.
5. Generate the key and paste it into the admin page.

Anyone can open the admin page, but nobody can change anything without a key. Treat the key like a password. Only choose **Stay signed in** on your own device. The key expires after a year, and you can delete it earlier in GitHub under **Settings → Developer settings → Personal access tokens**.

### On your computer

You need [Node.js](https://nodejs.org) 20 or newer. There is nothing to install.

```bash
npm start
```

Open <http://localhost:4321/admin/>. **Save** changes the files on your computer. To publish them:

```bash
git add -A && git commit -m "Update the page" && git push
```

If you also edit online, run `git pull` first.

### By hand

Every setting is in `site.config.json`.

| Setting | What it does |
|---|---|
| `design` | `face`, `house` or `feelings` |
| `site` | Name, handle, tagline, description and address |
| `images` | Logos, profile picture, tab icon and share picture. Empty means the Mindling default, or not shown for `profile`. |
| `fonts` | `Instrument Sans`, `DM Mono`, `System`, or a `.woff2` file in `assets/uploads` |
| `motion` | Turn all movement, the opening, reactions or idle movement on and off |
| `links` | In page order. `show` is `button`, `icon`, `both` or `hidden`. `featured` highlights a link. `color` and `pose` are used by The feelings. |
| `designs` | Background, logo version, colors, `buttonStyle` (`filled`, `outline`, `soft`) and `radius` for each design |

Background `type` is `design` (the original), `color`, `gradient` or `image`. The build stops with a clear message if a setting is wrong, and the live site stays as it was.

**Link icons:** `youtube`, `tiktok`, `instagram`, `facebook`, `x`, `linkedin`, `spotify`, `discord`, `email`, `website`, `play`, `star`, `link`.

**Share pictures:** each design has its own. They contain the logo and tagline, so if you change those, upload a new 1200 × 630 picture in the admin page.

## First setup on GitHub

1. Create a free organization named `mindlingstudio` at <https://github.com/account/organizations/new?plan=free>.
2. In it, create an empty **public** repository named exactly `mindlingstudio.github.io`. Do not add a README, license or .gitignore.
3. Open the repository's **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Push this folder:

```bash
git remote add origin git@github.com:mindlingstudio/mindlingstudio.github.io.git
git push -u origin main
```

Every push to `main` runs the tests, builds the site and publishes it. Progress is in the repository's **Actions** tab.

## Files

| Path | What |
|---|---|
| `site.config.json` | All your settings |
| `assets` | Logos, Mino, fonts, icons, share pictures and your uploads |
| `src/core.mjs` | Checks the settings and makes the HTML |
| `src/designs` | The CSS for each design |
| `src/site.js` | Mino's eyes. Links work without it. |
| `src/admin` | The admin page |
| `build.mjs` | Builds `dist` and runs the local editor |
| `tests` | Run with `npm test` |

## Privacy and rules

- The website never shows a GitHub username. The repository is public, though, and GitHub may show the account that pushes or publishes in its history.
- To keep your membership private, open the organization's **People** page and set yourself to **Private**.
- GitHub Pages does not allow sites that are mainly online shops. Linking to a shop is fine.

## Credits

Instrument Sans and DM Mono are used under the SIL Open Font License, included in `assets/fonts`. Platform icons belong to their owners. Mindling and Mino are the property of Mindling.
