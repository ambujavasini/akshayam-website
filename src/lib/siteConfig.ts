export const SITE_CONFIG = {
  orgName: "Akshayam Community Initiatives",
  shortName: "Akshayam",
  tagline: "Neighbors Helping Neighbors in the Bay Area",
  location: "Cupertino, California",
  ein: "XX-XXXXXXX", // Update with your 501(c)(3) EIN
  contactEmail: "info@akshayam.org", // Update with your active contact email
  volunteerSignupUrl: "mailto:info@akshayam.org?subject=Volunteer%20Sign-Up%20-%20Akshayam",

  // Paste your PayPal Donate URL or PayPal.Me link here:
  // Example: "https://www.paypal.com/donate/?hosted_button_id=YOUR_ID"
  // or "https://www.paypal.me/akshayamci"
  paypalDonateUrl: "https://www.paypal.com/donate/?hosted_button_id=REPLACE_ME",

  // Optional fee-free alternatives:
  zelleHandle: "donations@akshayam.org",
  mailingAddress: "Akshayam Community Initiatives, Cupertino, CA",

  impactTiers: [
    {
      amount: 25,
      title: "15 Brown-Bag Lunches",
      description:
        "Provides bread, peanut butter, jam, fruit, and packaging for 15 neighbors.",
    },
    {
      amount: 50,
      title: "Family Packing Kit",
      description:
        "Supplies a full table of sandwich & hygiene essentials for a weekend drive.",
    },
    {
      amount: 150,
      title: "Sponsor a Biweekly Drive",
      description:
        "Covers groceries and supplies for an entire biweekly community packing session.",
    },
    {
      amount: 500,
      title: "Monthly Shelter Partner",
      description:
        "Sustains recurring meal deliveries to local shelters and churches all month.",
    },
  ],
};
