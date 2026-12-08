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
    url: "https://cyberebels-shop.fourthwall.com/products/cyberebels-tee",
    price: "From $18.45",
    type: "T-shirt",
    image: "/merch/cyberebels-tee.jpg",
    blurb: "The official CybeRebels tee.",
  },
  {
    name: "CybeRebels Hoodie",
    url: "https://cyberebels-shop.fourthwall.com/products/cyberebels-hoodie",
    price: "From $36.24",
    type: "Hoodie",
    image: "/merch/cyberebels-hoodie.jpg",
    blurb: "Black pullover hoodie with the CybeRebels hex icon on the chest.",
  },
  {
    name: "CybeRebels Supersoft Tee",
    url: "https://cyberebels-shop.fourthwall.com/products/bella-canvas-unisex-supersoft-t-shirt",
    price: "From $22",
    type: "T-shirt",
    image: "/merch/supersoft-tee.jpg",
    blurb: "Bella+Canvas unisex supersoft tee in black, white, ash or heather.",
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
