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
    "pinterest": {
      "label": "Pinterest",
      "url": "https://www.pinterest.com/ahlgokits/"
    },
    "youtube": {
      "label": "YouTube",
      "url": "https://www.youtube.com/@AHLGoKits"
    },
    "instagram": {
      "label": "Instagram",
      "url": "https://www.instagram.com/ahlgo_kits/"
    },
    "tiktok": {
      "label": "TikTok",
      "url": ""
    },
    "facebook": {
      "label": "Facebook",
      "url": ""
    },
    "x": {
      "label": "X",
      "url": ""
    }
  },
  "mode": "stripe_payment_links",
  "stripeLinks": {
    "listing-4635171122": "https://buy.stripe.com/dRm7sK83FeeH8Cr91QeQM00",
    "listing-4635168986": "https://buy.stripe.com/aFa5kC5Vx0nRaKzdi6eQM01",
    "listing-4635165808": "https://buy.stripe.com/8x25kC2Jlc6z6uj3HweQM03",
    "listing-4635168595": "https://buy.stripe.com/aFa8wO6ZB1rV5qf1zoeQM02",
    "listing-4635174228": "https://buy.stripe.com/7sY7sKgAb6Mff0PemaeQM04",
    "listing-4626383414": "https://buy.stripe.com/aFa14mbfRdaDf0PfqeeQM05",
    "listing-4626372973": "https://buy.stripe.com/eVq6oG83F9Yrg4Tb9YeQM06",
    "listing-4626396902": "https://buy.stripe.com/7sYeVcfw73A34mba5UeQM07",
    "listing-4626355182": "https://buy.stripe.com/4gM3cues3c6z05V6TIeQM08",
    "listing-4626345845": "https://buy.stripe.com/eVq14mgAb1rV3i7a5UeQM09",
    "listing-4623463471": "https://buy.stripe.com/bJe4gyfw76Mf3i75PEeQM0a",
    "listing-4626492962": "https://buy.stripe.com/eVq8wO2Jl1rVg4T4LAeQM0b",
    "listing-4626513406": "https://buy.stripe.com/bJe5kC1FhgmP2e32DseQM0c",
    "listing-4626513836": "https://buy.stripe.com/dRm4gy6ZBgmPcSH5PEeQM0d",
    "listing-4626521434": "https://buy.stripe.com/bJe4gybfR4E76ujdi6eQM0e",
    "salon-welcome-service-guide-deck": "https://buy.stripe.com/6oU14m97JgmPbODa5UeQM0i",
    "salon-onboarding-policies-deck": "https://buy.stripe.com/5kQ3cubfR2vZcSH2DseQM0j"
  },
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
      "stripeLink": "https://buy.stripe.com/dRm7sK83FeeH8Cr91QeQM00"
    },
    "listing-4635168986": {
      "fallbackUrl": "https://www.etsy.com/listing/4635168986",
      "payhipProductKey": "",
      "stripeLink": "https://buy.stripe.com/aFa5kC5Vx0nRaKzdi6eQM01"
    },
    "listing-4635165808": {
      "fallbackUrl": "https://www.etsy.com/listing/4635165808",
      "payhipProductKey": "",
      "stripeLink": "https://buy.stripe.com/8x25kC2Jlc6z6uj3HweQM03"
    },
    "listing-4635168595": {
      "fallbackUrl": "https://www.etsy.com/listing/4635168595",
      "payhipProductKey": "",
      "stripeLink": "https://buy.stripe.com/aFa8wO6ZB1rV5qf1zoeQM02"
    },
    "listing-4635174228": {
      "fallbackUrl": "https://www.etsy.com/listing/4635174228",
      "payhipProductKey": "",
      "stripeLink": "https://buy.stripe.com/7sY7sKgAb6Mff0PemaeQM04"
    },
    "listing-4626383414": {
      "fallbackUrl": "https://www.etsy.com/listing/4626383414",
      "payhipProductKey": "",
      "stripeLink": "https://buy.stripe.com/aFa14mbfRdaDf0PfqeeQM05"
    },
    "listing-4626372973": {
      "fallbackUrl": "https://www.etsy.com/listing/4626372973",
      "payhipProductKey": "",
      "stripeLink": "https://buy.stripe.com/eVq6oG83F9Yrg4Tb9YeQM06"
    },
    "listing-4626396902": {
      "fallbackUrl": "https://www.etsy.com/listing/4626396902",
      "payhipProductKey": "",
      "stripeLink": "https://buy.stripe.com/7sYeVcfw73A34mba5UeQM07"
    },
    "listing-4626355182": {
      "fallbackUrl": "https://www.etsy.com/listing/4626355182",
      "payhipProductKey": "",
      "stripeLink": "https://buy.stripe.com/4gM3cues3c6z05V6TIeQM08"
    },
    "listing-4626345845": {
      "fallbackUrl": "https://www.etsy.com/listing/4626345845",
      "payhipProductKey": "",
      "stripeLink": "https://buy.stripe.com/eVq14mgAb1rV3i7a5UeQM09"
    },
    "listing-4623463471": {
      "fallbackUrl": "https://www.etsy.com/listing/4623463471",
      "payhipProductKey": "",
      "stripeLink": "https://buy.stripe.com/bJe4gyfw76Mf3i75PEeQM0a"
    },
    "listing-4626492962": {
      "fallbackUrl": "https://www.etsy.com/listing/4626492962",
      "payhipProductKey": "",
      "stripeLink": "https://buy.stripe.com/eVq8wO2Jl1rVg4T4LAeQM0b"
    },
    "listing-4626513406": {
      "fallbackUrl": "https://www.etsy.com/listing/4626513406",
      "payhipProductKey": "",
      "stripeLink": "https://buy.stripe.com/bJe5kC1FhgmP2e32DseQM0c"
    },
    "listing-4626513836": {
      "fallbackUrl": "https://www.etsy.com/listing/4626513836",
      "payhipProductKey": "",
      "stripeLink": "https://buy.stripe.com/dRm4gy6ZBgmPcSH5PEeQM0d"
    },
    "listing-4626521434": {
      "fallbackUrl": "https://www.etsy.com/listing/4626521434",
      "payhipProductKey": "",
      "stripeLink": "https://buy.stripe.com/bJe4gybfR4E76ujdi6eQM0e"
    }
  }
};
