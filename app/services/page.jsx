import ServicesPage from "@/components/ServicesPage";

export const metadata = {
  title: "Our Premium Design Services | Custom Logos & Overlays",
  description: "Explore Gixel Studio's premium design services: dynamic stream overlays, custom logos, and character art for streamers.",
  keywords: ["Design Services", "Gaming Logos", "Twitch Overlays", "Character Illustration", "Gixel Studio Services"],
  openGraph: {
    title: "Premium Design Services | Custom Logos & Gaming Graphics",
    description: "Explore Gixel Studio's premium design services: dynamic stream overlays, custom logos, and character art for streamers.",
    images: ["/og/services.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium Design Services | Custom Logos & Gaming Graphics",
    description: "Explore Gixel Studio's premium design services: dynamic stream overlays, custom logos, and character art for streamers.",
    images: ["/og/services.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Design & Creative Services",
  "url": `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/services`,
  "provider": {
    "@type": "ProfessionalService",
    "name": "Gixel Studio",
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
