export const SITE_CONFIG = {
  orgName: "Akshayam Community Initiatives",
  shortName: "Akshayam",
  tagline: "Neighbors Helping Neighbors in the Bay Area",
  location: "Cupertino & South Bay, California",
  ein: "XX-XXXXXXX", // Update with your 501(c)(3) EIN
  contactEmail: "info@akshayam.org", // Update with your active contact email

  // Paste your WhatsApp Community / Group invite link here:
  whatsappGroupUrl: "https://chat.whatsapp.com/REPLACE_WITH_INVITE_LINK",
  volunteerSignupUrl: "mailto:info@akshayam.org?subject=Volunteer%20Sign-Up%20-%20Akshayam",

  // Paste your PayPal Donate URL or PayPal.Me link here:
  paypalDonateUrl: "https://www.paypal.com/donate/?hosted_button_id=REPLACE_ME",

  // Optional fee-free alternatives:
  zelleHandle: "donations@akshayam.org",
  mailingAddress: "Akshayam Community Initiatives, Cupertino, CA",

  impactTiers: [
    {
      amount: 25,
      title: "~30 Sandwiches",
      description:
        "Provides bread, peanut butter, jam, and Ziploc/brown bags for ~30 sandwiches.",
    },
    {
      amount: 50,
      title: "~60 Sandwiches",
      description:
        "Supplies a full family kitchen batch of ~60 fresh sandwiches.",
    },
    {
      amount: 125,
      title: "~150 Sandwiches (Half Drive)",
      description:
        "Covers half of a biweekly community sandwich drive.",
    },
    {
      amount: 250,
      title: "~300 Sandwiches (Full Drive)",
      description:
        "Sponsors an entire biweekly drive delivering ~300 sandwiches to local shelters.",
    },
  ],

  // Drop your past event photos into public/images/events/ and list them here:
  galleryPhotos: [
    {
      src: "/images/events/event-1.jpg",
      caption: "Families packing fresh sandwiches from home",
      tag: "Virtual Drive",
    },
    {
      src: "/images/events/event-2.jpg",
      caption: "Labeled brown-bag lunches ready for shelter drop-off",
      tag: "Community Delivery",
    },
    {
      src: "/images/events/event-3.jpg",
      caption: "Youth volunteers preparing PB&J sandwich batches",
      tag: "Youth Service",
    },
    {
      src: "/images/events/event-4.jpg",
      caption: "Partner shelter & church morning drop-off",
      tag: "South Bay Partners",
    },
  ],

  futureInitiatives: [
    {
      title: "Hygiene & Care Kits",
      status: "Planned",
      description:
        "Toothbrushes, socks, wipes, and seasonal essentials paired with lunch bags.",
    },
    {
      title: "Winter Warmth Drives",
      status: "Planned",
      description:
        "Collecting blankets, jackets, and beanies during cold Bay Area months.",
    },
    {
      title: "Community Pantry Support",
      status: "Exploring",
      description:
        "Expanding beyond sandwiches into staple groceries for local families.",
    },
  ],
};
