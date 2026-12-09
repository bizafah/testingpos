/* ═══════════════════════════════════════════════════════════════
   VELIRRA POS — config.js
   ───────────────────────────────────────────────────────────────
   NEW SHOP SETUP CHECKLIST
   Every time you deploy for a new shop, do ONLY these steps:

   1. SHOP INFO  → fill in SHOP_NAME, CURRENCY, RECEIPT_NOTE
   2. GOOGLE SHEET → paste SHEET_ID and API_KEY
   3. APPS SCRIPT  → paste SCRIPT_URL  (deploy code.js as Web App
                      in the new sheet → Extensions → Apps Script
                      → Deploy → New Deployment → Web App
                      Execute as: Me | Access: Anyone)
   4. LICENSE      → keep SECRET_KEY private, set DURATION_MS
                      (change SECRET_KEY per shop if you want
                       each shop's codes to be independent)

   That's it. Save the file and deploy/reload. Nothing else
   needs to change across files.
════════════════════════════════════════════════════════════════ */


/* ── 1. SHOP INFO ───────────────────────────────────────────── */
var SHOP_NAME     = 'xyz';          // ← shown in the app header & receipts
var SHOP_CURRENCY = 'Rs.';             // ← currency symbol on all prices
var RECEIPT_NOTE  = 'Thank you for shopping at xyz'; // ← receipt footer line


/* ── 2. GOOGLE SHEET ────────────────────────────────────────── */
var SHEET_ID  = '';    // ← Sheet ID from the URL:
                       //   docs.google.com/spreadsheets/d/ >>>THIS_PART<<< /edit
var API_KEY   = '';    // ← Google Cloud API key (read-only, for fetching products)
                       //   console.cloud.google.com → APIs → Credentials → API Key
                       //   Restrict it to "Google Sheets API" for safety


/* ── 3. APPS SCRIPT ─────────────────────────────────────────── */
var SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyem5KbCqIUCEH4Eoiv4M-DKDQAJ9FuAp21abYRJxJC856jD8htiqJFznMr1Bf7D6ocZA/exec';   // ← Web App URL after deploying code.js
                       //   Looks like: https://script.google.com/macros/s/ABC.../exec


/* ── 4. ACCESS CONTROL ──────────────────────────────────────── */
/*
   This is the only switch you need to lock or unlock the app.

   ACCESS_GRANTED = true   → app works normally  ✅
   ACCESS_GRANTED = false  → app is locked        🔒

   To lock a customer who hasn't paid:
     1. Set ACCESS_GRANTED = false
     2. Save this file
     3. Push / redeploy to Vercel
      → their app shows the locked screen immediately

   To unlock after payment:
     1. Set ACCESS_GRANTED = true
     2. Save → redeploy → they're back in
*/
var ACCESS_GRANTED = true;   // ← change this to false to lock the app


/* ════════════════════════════════════════════════════════════════
   INTERNALS — do not edit below this line unless you know what
   you are doing. The section below wires the simple fields above
   into the format the app expects internally.
════════════════════════════════════════════════════════════════ */

var BRANDS = [
  {
    id:          'shop',
    name:        SHOP_NAME,
    currency:    SHOP_CURRENCY,
    receiptNote: RECEIPT_NOTE,
    sheetId:     SHEET_ID,
    apiKey:      API_KEY,
    scriptUrl:   SCRIPT_URL,
  }
];

var DEFAULT_BRAND_ID = 'shop';
