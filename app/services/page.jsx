import ServicesPage from "@/components/ServicesPage";

export const metadata = {
  title: "Services",
  description: "Specialized design services including logo design, stream overlays, character art, and brand identity for streamers and gamers.",
  keywords: ["Design Services", "Gaming Logos", "Twitch Overlays", "Character Illustration", "Martilla Studio Services"],
  openGraph: {
    title: "Services - Martilla Studio",
    description: "Specialized design services including logo design, stream overlays, character art, and brand identity for streamers and gamers.",
    images: ["/og/services.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services - Martilla Studio",
    description: "Specialized design services including logo design, stream overlays, character art, and brand identity for streamers and gamers.",
    images: ["/og/services.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Design & Creative Services",
  "url": `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/services`,
  "provider": {
    "@type": "ProfessionalService",
    "name": "Martilla Studio",
    "url": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  },
  "description": "Professional logo design, stream overlays, emotes, and character art for gaming and streaming.",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Design Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": { "@type": "Service", "name": "Logo Design" }
      },
      {
        "@type": "Offer",
        "itemOffered": { "@type": "Service", "name": "Stream Overlays" }
      },
      {
        "@type": "Offer",
        "itemOffered": { "@type": "Service", "name": "Character Art" }
      }
    ]
  }
};

const Services = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicesPage />
    </>
  );
};

export default Services;
