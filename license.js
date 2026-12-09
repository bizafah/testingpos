/* ═══════════════════════════════════════════════
   VELIRRA POS — license.js  v3  (Access Gate)

   Simple on/off access control.
   No codes. No timers. No activation.

   You control access from ONE line in config.js:

     ACCESS_GRANTED = true   → app opens normally
     ACCESS_GRANTED = false  → app is locked

   When locked, the customer sees a wall with your
   WhatsApp number and cannot use the app at all.

   To lock:   set ACCESS_GRANTED = false → save → redeploy
   To unlock: set ACCESS_GRANTED = true  → save → redeploy
═══════════════════════════════════════════════ */

// ─────────────────────────────────────────────
// Gate check — called on every page load
// ─────────────────────────────────────────────

/**
 * checkLicenseGate()
 * Returns true  → access granted, app boots.
 * Returns false → wall is shown, app is locked.
 */
function checkLicenseGate() {
  var granted = (typeof ACCESS_GRANTED !== 'undefined') ? ACCESS_GRANTED : true;

  if (granted) {
    _hideAccessWall();
    return true;
  }

  _showAccessWall();
  return false;
}

// ─────────────────────────────────────────────
// Wall DOM helpers
// ─────────────────────────────────────────────

function _showAccessWall() {
  var wall = document.getElementById('licenseWall');
  if (wall) wall.classList.add('active');

  var app = document.getElementById('app');
  if (app) app.classList.add('lic-locked');
}

function _hideAccessWall() {
  var wall = document.getElementById('licenseWall');
  if (wall) wall.classList.remove('active');

  var app = document.getElementById('app');
  if (app) app.classList.remove('lic-locked');

  // Boot the app if this is a first load
  if (typeof _bootApp === 'function' && !window._appBooted) {
    window._appBooted = true;
    _bootApp();
  }
}

// ─────────────────────────────────────────────
// Stub — keeps script.js DOMContentLoaded happy
// (it calls _bindLicenseUI on startup)
// ─────────────────────────────────────────────
function _bindLicenseUI() {
  // Nothing to bind — no form on this wall version
}
