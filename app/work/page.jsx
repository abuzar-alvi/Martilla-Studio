import WorkPage from "@/components/WorkPage";

export const metadata = {
  title: "Work Portfolio",
  description: "Explore the creative portfolio of Gixel Studio. High-quality logo designs, animated stream overlays, Twitch emotes, and custom character art.",
  keywords: ["Portfolio", "Design Work", "Creative Showcase", "Twitch Graphics Portfolio", "Gixel Studio Projects"],
  openGraph: {
    title: "Work Portfolio - Gixel Studio",
    description: "Explore the creative portfolio of Gixel Studio. High-quality logo designs, animated stream overlays, Twitch emotes, and custom character art.",
    images: ["/og/work.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Work Portfolio - Gixel Studio",
    description: "Explore the creative portfolio of Gixel Studio. High-quality logo designs, animated stream overlays, Twitch emotes, and custom character art.",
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
