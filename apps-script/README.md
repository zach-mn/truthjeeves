# Question logging setup (Google Sheets, free)

This sends every question to a Google Sheet that only you can see. It takes about 5 minutes.

1. Create a new Google Sheet, for example **TruthJeeves Log**.
2. In the sheet, open **Extensions → Apps Script**.
3. Delete the starter code and paste in everything from `Code.gs` (in this folder). Save.
4. Click **Deploy → New deployment**. Click the gear icon and choose **Web app**.
   - Description: `TruthJeeves logger`
   - Execute as: **Me**
   - Who has access: **Anyone** (this lets the website send rows; it does **not** let anyone read the sheet)
5. Click **Deploy**, approve the permissions prompt, and copy the **Web app URL**. It ends in `/exec`.
6. Paste that URL into `js/config.js` as the value of `LOG_ENDPOINT`.

A **Log** tab is created the first time a question arrives.

**If you change `Code.gs` later:** go to Deploy → Manage deployments → edit (pencil) → Version: **New version**. That keeps the URL the same.

## What gets logged

| column  | meaning |
|---------|---------|
| ts      | time (UTC) |
| event   | `pageview` (someone loaded a page), `ask`, `view_link` (someone opened a shared answer), `card`, `card_download`, `card_share`, `copy_link`, `share_x`, `share_fb` |
| q       | the question |
| source  | where the question came from: `home`, `results`, `template`, `example`, `keyhole`, `alsoasked`, `didyoumean` |
| type / topic / keyword | what the engine made of the question |
| match   | id of the hand-written answer used, or `generated` (no match: these are the questions worth writing answers for) |
| vid     | random anonymous visitor id (stored in the visitor's browser) |
| ref     | the site the visitor came from (domain only) |

No names, emails or IP addresses are collected.
