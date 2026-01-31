import ContactPage from "@/components/ContactPage";

export const metadata = {
  title: "Get in Touch | Contact Gixel Studio for Custom Designs",
  description: "Contact Gixel Studio for custom logo design, stream overlays, and character art. Let's build your brand together.",
  keywords: ["Contact Gixel Studio", "Design Inquiries", "Hire Designer", "Twitch Graphics Contact"],
  openGraph: {
    title: "Contact Gixel Studio | Hire Us for Logo & Graphic Design",
    description: "Contact Gixel Studio for custom logo design, stream overlays, and character art. Let's build your brand together.",
    images: ["/og/contact.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Gixel Studio | Hire Us for Logo & Graphic Design",
    description: "Contact Gixel Studio for custom logo design, stream overlays, and character art. Let's build your brand together.",
    images: ["/og/contact.webp"],
  },
};

const Contact = () => {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "gixelstudiocontact@gmail.com";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Gixel Studio",
    "description": "Contact page for Gixel Studio to inquire about design and creative services.",
    "url": `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/contact`,
    "mainEntity": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "email": email,
      "url": `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/contact`
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactPage />
    </>
  );
};

export default Contact;
