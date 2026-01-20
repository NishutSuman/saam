/**
 * SITE CONFIGURATION
 * ==================
 * Change organization name, logo, and other branding here.
 * All components will automatically use these values.
 */

export const siteConfig = {
  // Organization Details
  name: "SSVM Alumni Association of Mangalpur",
  shortName: "SAAM",
  tagline: "Connecting Past, Present, and Future",
  description: "Official website of SSVM Alumni Association of Mangalpur - Building bridges between generations of alumni.",

  // Logo - Update this path when you have the final logo
  logo: "/SAAM_Logo_WBG.png",
  logoAlt: "SAAM Logo",

  // Contact Information
  contact: {
    email: "contact@saam.org",
    phone: "+91 XXXXX XXXXX",
    address: "Mangalpur, India",
  },

  // Social Media Links
  social: {
    facebook: "https://facebook.com/saam",
    twitter: "https://twitter.com/saam",
    instagram: "https://instagram.com/saam",
    linkedin: "https://linkedin.com/company/saam",
    youtube: "",
  },

  // Navigation Links
  navLinks: [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Events", path: "/events" },
    { name: "Gallery", path: "/gallery" },
    { name: "Members", path: "/members" },
    { name: "Office Bearers", path: "/office-bearers" },
    { name: "GB/GC", path: "/gb-gc" },
    { name: "Contact", path: "/contact" },
  ],

  // Footer Links (can be customized separately)
  footerLinks: {
    quickLinks: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      { name: "Events", path: "/events" },
      { name: "Contact", path: "/contact" },
    ],
    resources: [
      { name: "Gallery", path: "/gallery" },
      { name: "Members", path: "/members" },
      { name: "Office Bearers", path: "/office-bearers" },
    ],
  },

  // Copyright
  copyright: {
    year: new Date().getFullYear(),
    text: "All rights reserved.",
  },
};

export default siteConfig;
