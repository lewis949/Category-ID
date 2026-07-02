# Category ID Finder

A tiny web app for the ILFD team. Type a product type (e.g. **T-Shirt**, **Costume**,
**Wig**) and it shows the **Category ID for each marketplace** with a one-click
**Copy** button, ready to paste into OneSila.

Marketplaces shown: **Amazon UK, eBay UK, Shein, Debenhams, Tesco, The Range, B&Q.**

---

## Editing the data (the only file you touch)

Open **`public/categories.js`**. Each product is a block like this:

```js
{
  type: "T-Shirt",
  aliases: ["tshirt", "tee"],   // optional extra search words
  ids: {
    amazon:     "1730031031",
    ebay:       "15687",
    shein:      "SH-APP-2201",
    debenhams:  "DEB-TSH-04",
    tesco:      "TSC-CLO-118",
    range:      "RNG-TSH-77",
    bandq:      "BQ-000-000",
  },
},
```

- Copy a block, change the `type` and the IDs, and you've added a product.
- Leave an ID as `""` if you don't have it yet — it shows **"Not set"**.
- The IDs currently in the file are **placeholder examples** — replace them with
  your real OneSila Category IDs.

To add or remove a marketplace, edit the `MARKETPLACES` list at the bottom of the
same file (keep the `key` matching the keys used in each product's `ids`).

---

## Run it locally

You need Node 18+.

```bash
npm start
```

Then open http://localhost:3000

(No `npm install` needed — the server uses only built-in Node modules.)

---

## Deploy to Render

### Option A — Blueprint (uses render.yaml, easiest)
1. Push this folder to a GitHub repo.
2. In Render: **New +  →  Blueprint**, and select the repo.
3. Render reads `render.yaml` and creates a free web service. Done.

### Option B — Manual web service
1. Push this folder to GitHub.
2. In Render: **New +  →  Web Service**, select the repo.
3. Settings:
   - **Runtime:** Node
   - **Build Command:** *(leave blank)*
   - **Start Command:** `node server.js`
   - **Instance type:** Free
4. Create the service. Render gives you a public URL.

### Updating IDs after deploy
Edit `public/categories.js`, commit, and push to GitHub. Render auto-deploys the change.

> Tip: this app is pure static files + a tiny Node server, so you can also host it
> on Render as a **Static Site** (publish directory `public`) if you prefer — no
> server process needed.
