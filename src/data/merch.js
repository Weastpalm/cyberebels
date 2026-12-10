// ============================================================
//  MERCH — items shown on /merch, in this order.
//
//  Fields:
//    name    product name
//    url     link to the item (paste the clean URL: drop anything
//            after "?" so no tracking parameters ride along)
//    price   optional, shown as written, e.g. "$24"
//    type    optional label, e.g. "T-shirt", "Sticker", "Mug"
//    image   optional, a file in /public (e.g. "/merch/hoodie.jpg")
//            or a full https URL
//    blurb   optional one-liner
// ============================================================
// The full store, linked from the top of /merch.
export const SHOP_URL = "https://cyberebels-shop.fourthwall.com/";

export const MERCH = [
  {
    name: "CybeRebels Tee",
    url: "https://cyberebels-shop.fourthwall.com/products/cyberebels-tee-2",
    type: "T-shirt",
    image: "/merch/cyberebels-tee.jpg",
    blurb: "The official CybeRebels tee.",
  },
  {
    name: "CybeRebels Hoodie",
    url: "https://cyberebels-shop.fourthwall.com/products/cyberebels-hoodie",
    type: "Hoodie",
    image: "/merch/cyberebels-hoodie.jpg",
    blurb: "Black pullover hoodie with the CybeRebels hex icon on the chest.",
  },
  {
    name: "CybeRebels Beanie",
    url: "https://cyberebels-shop.fourthwall.com/products/cyberebels-beanie",
    type: "Beanie",
    image: "/merch/cyberebels-beanie.jpg",
    blurb: "Black cuffed beanie with the embroidered CybeRebels logo.",
  },
  {
    name: "CybeRebels Bucket Hat",
    url: "https://cyberebels-shop.fourthwall.com/products/cyberebels-bucket-hat",
    type: "Hat",
    image: "/merch/cyberebels-bucket-hat.jpg",
    blurb: "Black bucket hat with the embroidered CybeRebels logo.",
  },
  {
    name: "CybeRebels Dad Hat",
    url: "https://cyberebels-shop.fourthwall.com/products/cyberebels-hat",
    type: "Hat",
    image: "/merch/cyberebels-hat.jpg",
    blurb: "Black dad hat with the embroidered CybeRebels hex icon.",
  },
  {
    name: "CybeRebels Mug",
    url: "https://cyberebels-shop.fourthwall.com/products/cyberebels-mug",
    type: "Mug",
    image: "/merch/cyberebels-mug.jpg",
    blurb: "White mug with the CybeRebels logo.",
  },
  {
    name: "CybeRebels Black Mug",
    url: "https://cyberebels-shop.fourthwall.com/products/cyberebels-mug-black",
    type: "Mug",
    image: "/merch/cyberebels-mug-black.jpg",
    blurb: "Glossy black mug: logo on one side, \"$ ./coffee --run\" on the other.",
  },
  {
    name: "CybeRebels Koozie",
    url: "https://cyberebels-shop.fourthwall.com/products/cyberebels-koozie",
    type: "Koozie",
    image: "/merch/cyberebels-koozie.jpg",
    blurb: "Can koozie. Stay cool, stay patched.",
  },
  {
    name: "CybeRebels Hex Sticker",
    url: "https://cyberebels-shop.fourthwall.com/products/cyberebels-sticker",
    type: "Sticker",
    image: "/merch/cyberebels-sticker.jpg",
    blurb: "Hex logo sticker for your laptop.",
  },
  // { name: "Rebel Tee", url: "https://cyberebels-shop.fourthwall.com/products/...", price: "$24", type: "T-shirt", image: "/merch/rebel-tee.jpg", blurb: "Black tee, green logo." },
];

// Strip query strings and fragments so outbound links carry no tracking params.
export function cleanUrl(url) {
  try {
    const u = new URL(url);
    u.search = "";
    u.hash = "";
    return u.toString();
  } catch {
    return url;
  }
}
