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
      title: "15 Sandwich Lunches",
      description:
        "Provides bread, peanut butter, jam, and Ziploc/brown bags for 15 meals.",
    },
    {
      amount: 50,
      title: "Family Virtual Pack",
      description:
        "Sponsors a family's full batch of sandwiches for a biweekly drive.",
    },
    {
      amount: 150,
      title: "Sponsor a Biweekly Drive",
      description:
        "Covers sandwich supplies for an entire biweekly virtual packing round.",
    },
    {
      amount: 500,
      title: "Monthly Shelter Partner",
      description:
        "Sustains recurring sandwich deliveries to local shelters and churches all month.",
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
