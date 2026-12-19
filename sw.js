// Keeps a copy of the site on the phone so it opens without internet.
// Change VERSION whenever the site changes, so phones pick up the new copy.
const VERSION = "thai-2026-12-19-c";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png",
  "./img/seven/air-x.webp",
  "./img/seven/ais-traveller-sim.webp",
  "./img/seven/all-cafe-thai-milk-tea.webp",
  "./img/seven/ammeltz-yoko-yoko-heat-patch.webp",
  "./img/seven/bio-way-coconut-lip-scrub.webp",
  "./img/seven/birdy-espresso.webp",
  "./img/seven/bk-acne-serum-brightening.webp",
  "./img/seven/bruno-chocolate-brownie-crisp.webp",
  "./img/seven/c-vitt-lemon.webp",
  "./img/seven/calbee-bunbun-green-pea.webp",
  "./img/seven/chicken-toastie.webp",
  "./img/seven/clear-nose-uv-sun-serum.webp",
  "./img/seven/cocomax-coconut-water.webp",
  "./img/seven/compact-folding-umbrella.webp",
  "./img/seven/corn-coconut-takoh.webp",
  "./img/seven/counterpain.webp",
  "./img/seven/cp-onsen-egg.webp",
  "./img/seven/dentiste-plus-white-toothpaste.webp",
  "./img/seven/est-cola.webp",
  "./img/seven/esxense-sweety-honey-perfume.webp",
  "./img/seven/ezy-sweet-banoffee-cheese-pie.webp",
  "./img/seven/ezy-sweet-chocolate-lava-cake.webp",
  "./img/seven/ezy-sweet-cream-corn-eclair.webp",
  "./img/seven/ezy-sweet-mochi-choux-cream.webp",
  "./img/seven/ezy-sweet-rainbow-party-cake.webp",
  "./img/seven/ezygo-onigiri.webp",
  "./img/seven/flying-rabbit.webp",
  "./img/seven/gatsby-ice-type-deodorant-body-wipes.webp",
  "./img/seven/gaviscon-double-action.webp",
  "./img/seven/ham-cheese-toastie.webp",
  "./img/seven/ichitan-yen-yen.webp",
  "./img/seven/ka-magic-lip-strawberry.webp",
  "./img/seven/koolfever-extra-cool.webp",
  "./img/seven/lays-nori-seaweed.webp",
  "./img/seven/lays-truffle.webp",
  "./img/seven/m-150-original.webp",
  "./img/seven/mango-sticky-rice.webp",
  "./img/seven/matcha-lava-mochi-pie.webp",
  "./img/seven/meiji-banana-milk.webp",
  "./img/seven/mentholatum-acnes-anti-acne-spot-gel.webp",
  "./img/seven/merrezca-crystal-moist-lip.webp",
  "./img/seven/mille-snail-bright-primer.webp",
  "./img/seven/mistine-aqua-base-sunscreen-spf50.webp",
  "./img/seven/mizumi-uv-water-serum.webp",
  "./img/seven/moccona-cappuccino-3in1.webp",
  "./img/seven/mogu-mogu-mango.webp",
  "./img/seven/my-items-rain-coat.webp",
  "./img/seven/nami-bb-wet-to-powder.webp",
  "./img/seven/nescafe-robusta-stick.webp",
  "./img/seven/nestle-panda-ice-cream.webp",
  "./img/seven/oishi-honey-lemon-green-tea.webp",
  "./img/seven/peppermint-field-inhaler.webp",
  "./img/seven/pocky-milky-matcha.webp",
  "./img/seven/poy-sian-inhaler.webp",
  "./img/seven/purple-sweet-potato-cheese-roti.webp",
  "./img/seven/rizz-charger-set-type-c-33w.webp",
  "./img/seven/rojukiss-hya-poreless-serum.webp",
  "./img/seven/rojukiss-lip-ampoule-mask.webp",
  "./img/seven/royal-beauty-hyaluron-collagen-serum.webp",
  "./img/seven/royal-coffee-arabica-latte-3in1.webp",
  "./img/seven/royal-d-electrolyte-beverage-powder.webp",
  "./img/seven/sasi-jolly-sweet-lip-tint.webp",
  "./img/seven/smooto-aloe-e-snail-bright-gel.webp",
  "./img/seven/smooto-tomato-collagen-white-serum.webp",
  "./img/seven/snake-brand-cooling-body-wipes.webp",
  "./img/seven/snake-brand-cooling-mist.webp",
  "./img/seven/snake-brand-prickly-heat-cooling-powder.webp",
  "./img/seven/soffell-mosquito-repellent.webp",
  "./img/seven/spinach-cheese-toastie.webp",
  "./img/seven/sponsor-original.webp",
  "./img/seven/strepsils-honey-lemon.webp",
  "./img/seven/takabb-anti-cough-pill.webp",
  "./img/seven/taokaenoi-crispy-seaweed-original.webp",
  "./img/seven/therma-plast-heat-pad.webp",
  "./img/seven/tiger-balm-plaster.webp",
  "./img/seven/tiger-balm.webp",
  "./img/seven/tuna-toastie.webp",
  "./img/seven/twelve-plus-babi-mild-sweety-pink.webp",
  "./img/seven/twin-lotus-original-herbal-toothpaste.webp",
  "./img/seven/ustar-dewy-glam-tint.webp",
  "./img/seven/vaseline-gluta-hya-overnight-radiance-repair.webp",
  "./img/seven/wangprom-herb-plai-yellow-balm.webp",
  "./img/seven/yakult.webp"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first (always the newest site when online), saved copy when offline.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("./index.html")))
  );
});
