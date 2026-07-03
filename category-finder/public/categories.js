/* =============================================================================
   CATEGORY DATA  —  THIS IS THE ONLY FILE YOU NEED TO EDIT
   =============================================================================

   HOW TO ADD / EDIT PRODUCTS
   --------------------------
   Copy one of the blocks below and change the values. Each product has:
     type      : the name people search for (e.g. "T-Shirt")
     aliases   : (optional) other words that should also find this product
     ids       : the Category ID for each marketplace

   Leave an ID as ""  (empty) if you don't have it yet — the app will show
   "Not set" and there will be nothing to copy for that marketplace.

   The marketplace keys (amazon, ebay, shein, ...) must match the MARKETPLACES
   list at the bottom of this file. Don't rename them unless you update both.

   !!! The IDs below are PLACEHOLDER examples — replace them with your real
       OneSila Category IDs.
   ============================================================================= */

const PRODUCTS = [
  {
    type: "Womens T-Shirt / Baby Tee",
    aliases: ["tshirt", "tee", "t shirt"],
    ids: {
      amazon:     "1731502031",
      ebay:       "53159",
      shein:      "1738",
      debenhams:  "women-clothing-womens_t-shirts",
      tesco:      "gid://shopify/TaxonomyCategory/aa-1-13-11",
      range:      "7399454",
    },
  },
  {
    type: "Mens T-Shirt",
    aliases: ["tshirt", "tee", "t shirt"],
    ids: {
      amazon:     "1731028031",
      ebay:       "15687",
      shein:      "1978",
      debenhams:  "men-clothing-mens_t-shirts",
      tesco:      "gid://shopify/TaxonomyCategory/aa-1-13-11",
      range:      "447209",
    },
  },
  {
    type: "Tie",
    aliases: ["ties", "neckties"],
    ids: {
      amazon:     "1731135031",
      ebay:       "15662",
      shein:      "15654",
      debenhams:  "toys-dress_up_and_role_play",
      tesco:      "gid://shopify/TaxonomyCategory/aa-3-3-2",
      range:      "79728",
    },
  },
  {
    type: "Womens Costume",
    aliases: ["fancy dress", "ladies costume", "ladies fancy dress", "womens fancy dress"],
    ids: {
      amazon:     "26911345031",
      ebay:       "53369",
      shein:      "9346",
      debenhams:  "women-clothing-womens_fancy_dress",
      tesco:      "gid://shopify/TaxonomyCategory/aa-3-3-2",
      range:      "79728",
    },
  },
  {
    type: "Mens Costume",
    aliases: ["fancy dress", "mens fancy dress"],
    ids: {
      amazon:     "26911345031",
      ebay:       "52762",
      shein:      "15654",
      debenhams:  "men-clothing-mens_fancy_dress",
      tesco:      "gid://shopify/TaxonomyCategory/aa-3-3-2",
      range:      "79728",
    },
  },
  {
    type: "Costume",
    aliases: ["fancy dress", "outfit", "dress up"],
    ids: {
      amazon:     "1730033031",
      ebay:       "20080",
      shein:      "SH-COS-5510",
      debenhams:  "DEB-COS-11",
      tesco:      "TSC-TOY-402",
      range:      "RNG-COS-12",
      bandq:      "",
    },
  },
  {
    type: "Wig",
    aliases: ["hair", "hairpiece"],
    ids: {
      amazon:     "11056281",
      ebay:       "170608",
      shein:      "SH-WIG-3308",
      debenhams:  "DEB-WIG-02",
      tesco:      "",
      range:      "RNG-WIG-05",
      bandq:      "",
    },
  },
  {
    type: "Face Paint",
    aliases: ["facepaint", "makeup", "make up", "make-up"],
    ids: {
      amazon:     "3745451",
      ebay:       "36239",
      shein:      "SH-BEA-8890",
      debenhams:  "DEB-BEA-19",
      tesco:      "TSC-BEA-221",
      range:      "RNG-BEA-33",
      bandq:      "",
    },
  },
  {
    type: "Party Balloons",
    aliases: ["balloon", "balloons", "party"],
    ids: {
      amazon:     "3754251",
      ebay:       "26388",
      shein:      "",
      debenhams:  "",
      tesco:      "TSC-PTY-905",
      range:      "RNG-PTY-61",
      bandq:      "BQ-PTY-14",
    },
  },
];

/* =============================================================================
   MARKETPLACES  —  the columns shown for every product.
   "key" must match the keys used in each product's "ids" above.
   Change the "label" to control how the name appears in the app.
   ============================================================================= */

const MARKETPLACES = [
  { key: "amazon",    label: "Amazon" },
  { key: "ebay",      label: "eBay" },
  { key: "shein",     label: "Shein" },
  { key: "debenhams", label: "Debenhams" },
  { key: "tesco",     label: "Tesco" },
  { key: "range",     label: "The Range" },
  { key: "bandq",     label: "B&Q" },
];
