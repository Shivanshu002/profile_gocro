export const SITE = {
  name: "LFH Carpenter Company",
  tagline: "Crafting Spaces. Building Dreams.",
  description:
    "LFH Carpenter Company is Kanpur's premier architecture, interior design, and carpentry firm. We craft bespoke residential and commercial spaces that blend timeless aesthetics with precision craftsmanship.",
  url: "https://lfhcarpenter.com",
  address: "Near Akash Ganga Vihar Colony, Harjinder Nagar, Kanpur, Uttar Pradesh 208007",
  phone: "+91 XXXXXXXXXX",
  email: "info@lfhcarpenter.com",
  city: "Kanpur",
  region: "Uttar Pradesh",
  country: "India",
  geo: {
    latitude: "26.4499",
    longitude: "80.3319",
  },
};

export const defaultMetadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Architecture & Interior Design in Kanpur`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "architect in Kanpur",
    "interior designer Kanpur",
    "carpenter Kanpur",
    "home design Kanpur",
    "commercial interior Kanpur",
    "furniture design Kanpur UP",
    "modular kitchen Kanpur",
    "false ceiling Kanpur",
    "LFH Carpenter Company",
    "Harjinder Nagar carpenter",
    "best architect Kanpur Nagar",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | Architecture & Interior Design in Kanpur`,
    description: SITE.description,
    images: [
      {
        url: `${SITE.url}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "LFH Carpenter Company – Architecture & Interior Design Kanpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Architecture & Interior Design in Kanpur`,
    description: SITE.description,
    images: [`${SITE.url}/og-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" as const },
  },
  alternates: { canonical: SITE.url },
};
