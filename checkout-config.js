/* AHLGoKits — Central Checkout Config (USD $, en-US)
 * Switch ALL product buttons by editing ONLY this file.
 * mode:
 *   "etsy_fallback"   — current: buttons open the official marketplace listing (fallbackUrl).
 *   "payhip_embedded" — Phase 1: fill payhipProductKey per product; buttons open Payhip embedded checkout on-site.
 *   "stripe_payment_links" — Phase 2: paste each Stripe Payment Link (https://buy.stripe.com/...) into
 *                       stripeLinks below, keyed by product id (or per-product stripeLink). 1-file switch.
 *   ("stripe_direct" is kept as a legacy alias of "stripe_payment_links".)
 * Any product with an empty slot keeps its fallbackUrl automatically.
 */
window.AHL_CHECKOUT_CONFIG = {
  "socialLinks": {
    "pinterest": { "label": "Pinterest", "url": "" },
    "youtube": { "label": "YouTube", "url": "" },
    "instagram": { "label": "Instagram", "url": "" },
    "tiktok": { "label": "TikTok", "url": "" },
    "facebook": { "label": "Facebook", "url": "" },
    "x": { "label": "X", "url": "" }
  },
  "mode": "etsy_fallback",
  "stripeLinks": {},
  "storeUrl": "https://www.etsy.com/shop/AHLGoKits",
  "payhip": {
    "scriptUrl": "https://payhip.com/payhip.js",
    "buttonClass": "payhip-buy-button",
    "theme": "none"
  },
  "products": {
    "listing-4635171122": {
      "fallbackUrl": "https://www.etsy.com/listing/4635171122",
      "payhipProductKey": "",
      "stripeLink": ""
    },
    "listing-4635168986": {
      "fallbackUrl": "https://www.etsy.com/listing/4635168986",
      "payhipProductKey": "",
      "stripeLink": ""
    },
    "listing-4635165808": {
      "fallbackUrl": "https://www.etsy.com/listing/4635165808",
      "payhipProductKey": "",
      "stripeLink": ""
    },
    "listing-4635168595": {
      "fallbackUrl": "https://www.etsy.com/listing/4635168595",
      "payhipProductKey": "",
      "stripeLink": ""
    },
    "listing-4635174228": {
      "fallbackUrl": "https://www.etsy.com/listing/4635174228",
      "payhipProductKey": "",
      "stripeLink": ""
    },
    "listing-4626383414": {
      "fallbackUrl": "https://www.etsy.com/listing/4626383414",
      "payhipProductKey": "",
      "stripeLink": ""
    },
    "listing-4626372973": {
      "fallbackUrl": "https://www.etsy.com/listing/4626372973",
      "payhipProductKey": "",
      "stripeLink": ""
    },
    "listing-4626396902": {
      "fallbackUrl": "https://www.etsy.com/listing/4626396902",
      "payhipProductKey": "",
      "stripeLink": ""
    },
    "listing-4626355182": {
      "fallbackUrl": "https://www.etsy.com/listing/4626355182",
      "payhipProductKey": "",
      "stripeLink": ""
    },
    "listing-4626345845": {
      "fallbackUrl": "https://www.etsy.com/listing/4626345845",
      "payhipProductKey": "",
      "stripeLink": ""
    },
    "listing-4623463471": {
      "fallbackUrl": "https://www.etsy.com/listing/4623463471",
      "payhipProductKey": "",
      "stripeLink": ""
    },
    "listing-4626492962": {
      "fallbackUrl": "https://www.etsy.com/listing/4626492962",
      "payhipProductKey": "",
      "stripeLink": ""
    },
    "listing-4626513406": {
      "fallbackUrl": "https://www.etsy.com/listing/4626513406",
      "payhipProductKey": "",
      "stripeLink": ""
    },
    "listing-4626513836": {
      "fallbackUrl": "https://www.etsy.com/listing/4626513836",
      "payhipProductKey": "",
      "stripeLink": ""
    },
    "listing-4626521434": {
      "fallbackUrl": "https://www.etsy.com/listing/4626521434",
      "payhipProductKey": "",
      "stripeLink": ""
    }
  }
};
