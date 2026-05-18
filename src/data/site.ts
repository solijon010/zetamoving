export const site = {
  name: "Zeta Moving",
  tagline: "Trusted Los Angeles Moving Company",
  phone: "1-(844)-584-0700",
  phoneRaw: "+18445840700",
  email: "zetamoving@gmail.com",
  address: "Los Angeles, CA",
  dot: "US DOT #4027844",
  sos: "SOS: 202355213290",
  socials: {
    facebook: "https://facebook.com/zetamoving",
    instagram: "https://instagram.com/zetamoving",
    youtube: "https://www.youtube.com/channel/UC-IysZ7MBhQW7Ic3sV2j7uw",
    pinterest: "https://pinterest.com/zetamoving",
    twitter: "https://twitter.com/ZetaMoving",
    tiktok: "https://tiktok.com/@zetamoving"
  }
};

export const mainNav = [
  { label: "Main", href: "#", children: [
    { label: "About Us", href: "/about" },
    { label: "Moving Blog", href: "/moving-blog" },
    { label: "Our Gallery", href: "/galleries" },
    { label: "Moving Claims & Complaints", href: "/claims-and-complaints" }
  ]},
  { label: "Services", href: "#", children: [
    { label: "Residential Moving", href: "/residential-moving" },
    { label: "Commercial Moving", href: "/commercial-moving" },
    { label: "Local Moving", href: "/local-moving" },
    { label: "Long Distance Moving", href: "/long-distance-moving" },
    { label: "Piano Moving", href: "/piano-moving" },
    { label: "Packing and Unpacking", href: "/packing-and-unpacking" },
    { label: "Junk Removal", href: "/junk-removal" }
  ]},
  { label: "Locations we cover", href: "#", children: [
    { label: "Los Angeles Movers", href: "/los-angeles-movers" },
    { label: "Orange County Movers", href: "/orange-county" }
  ]},
  { label: "Moving Checklist", href: "/moving-checklist" },
  { label: "Contact Us", href: "/contact-us" }
];

export const services = [
  { slug: "residential-moving", title: "Residential Moving Services in Los Angeles", short: "Hassle-free residential moves with expert handling for your belongings.", icon: "home", img: "/images/1-2.svg" },
  { slug: "commercial-moving", title: "Commercial Moving Services for Businesses in Los Angeles", short: "Trusted commercial relocations that minimize downtime for your business.", icon: "building", img: "/images/2-2.svg" },
  { slug: "local-moving", title: "Local Moving Services in Los Angeles", short: "Affordable, efficient local moves across LA and nearby neighborhoods.", icon: "truck", img: "/images/3-2.svg" },
  { slug: "packing-and-unpacking", title: "Professional Packing & Unpacking Services in Los Angeles", short: "Premium packing and unpacking to keep your belongings safe.", icon: "box", img: "/images/4-2.svg" },
  { slug: "long-distance-moving", title: "Long Distance Moving", short: "Cross-state moves with dedicated crews and full tracking.", icon: "route", img: "/images/5-2.svg" },
  { slug: "piano-moving", title: "Piano Moving", short: "Specialty handling for uprights, grands, and antique pianos.", icon: "piano", img: "/images/6-2.svg" },
  { slug: "junk-removal", title: "Junk Removal", short: "Same-day removal of furniture, debris, and unwanted items.", icon: "trash", img: "/images/7-2.svg" }
];
