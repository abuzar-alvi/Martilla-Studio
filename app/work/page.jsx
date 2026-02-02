import WorkPage from "@/components/WorkPage";

export const metadata = {
  title: "Gixel Work Portfolio | Professional Design Showcase",
  description: "Browse Gixel Studio's premium portfolio featuring high-quality logos, animated stream overlays, and custom character art.",
  keywords: ["Portfolio", "Design Work", "Creative Showcase", "Twitch Graphics Portfolio", "Gixel Studio Projects"],
  openGraph: {
    title: "Our Premium Design Portfolio | Logos, Overlays & Character Art",
    description: "Browse Gixel Studio's premium portfolio featuring high-quality logos, animated stream overlays, and custom character art.",
    images: ["/og/work.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Premium Design Portfolio | Logos, Overlays & Character Art",
    description: "Browse Gixel Studio's premium portfolio featuring high-quality logos, animated stream overlays, and custom character art.",
    images: ["/og/work.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Gixel Studio Work Portfolio",
  "description": "A collection of design projects by Gixel Studio including logos, overlays, and character art.",
  "url": `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/work`,
  "mainEntity": {
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Static Logos",
        "description": "Anime-inspired gaming logos."
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Stream Overlays",
        "description": "Custom Twitch and YouTube overlays."
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Character Art",
        "description": "Original character illustrations."
      }
    ]
  }
};

const Work = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WorkPage />
    </>
  );
};

export default Work;
