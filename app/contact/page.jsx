import ContactPage from "@/components/ContactPage";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Martilla Studio for custom design projects. Professional logo design, stream overlays, and character art inquiries.",
  keywords: ["Contact Martilla Studio", "Design Inquiries", "Hire Designer", "Twitch Graphics Contact"],
  openGraph: {
    title: "Contact - Martilla Studio",
    description: "Get in touch with Martilla Studio for custom design projects. Professional logo design, stream overlays, and character art inquiries.",
    images: ["/og/contact.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact - Martilla Studio",
    description: "Get in touch with Martilla Studio for custom design projects. Professional logo design, stream overlays, and character art inquiries.",
    images: ["/og/contact.png"],
  },
};

const Contact = () => {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@martillastudio.com";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Martilla Studio",
    "description": "Contact page for Martilla Studio to inquire about design and creative services.",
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
