import { Button } from "@/components/ui/button";
import { TbMoodHappy } from "react-icons/tb";

export const metadata = {
  title: "Martilla Studio - Design & Creative Services",
  description: "Martilla Studio is a premier design studio specializing in logo design, stream overlays, emotes, and character art. Discover innovative and clean design solutions for your brand.",
  openGraph: {
    title: "Martilla Studio - Design & Creative Services",
    description: "Martilla Studio is a premier design studio specializing in logo design, stream overlays, emotes, and character art. Discover innovative and clean design solutions for your brand.",
    images: ["/og/home.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Martilla Studio - Design & Creative Services",
    description: "Martilla Studio is a premier design studio specializing in logo design, stream overlays, emotes, and character art. Discover innovative and clean design solutions for your brand.",
    images: ["/og/home.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Martilla Studio",
  "description": "Professional logo design, stream overlays, emotes, and character art for gaming and streaming.",
  "url": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  "logo": `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/assets/logo.png`,
  "serviceType": ["Logo Design", "Stream Overlays", "Twitch Emotes", "Character Art"],
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "PK"
  }
};

// components
import Social from "@/components/Social";
import Photo from "@/components/Photo";
import Stats from "@/components/Stats";

const Home = () => {
  return (
    <section className="h-full">
      {/* Add JSON-LD to your page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto h-full">
        <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-24">
          {/* text */}
          <div className="text-center xl:text-left order-2 xl:order-none">
            <span className="text-xl">Welcome to</span>
            <h1 className="h1 mb-6 uppercase">
              Martilla<span className="text-accent"> Studio</span>
            </h1>
            <p className="max-w-[500px] mb-9 text-white/80">
              We design innovative, user-friendly experiences. Clean design. Smart solutions.
            </p>
            {/* btn and socials */}
            <div className="flex flex-col xl:flex-row items-center gap-8">
              <Button
                variant="outline"
                size="lg"
              >
                <a
                  href="/contact"
                  className="uppercase flex items-center gap-3"
                >
                  <TbMoodHappy className="text-xl" />
                  <span>Any Idea?</span>
                </a>
              </Button>
              <div className="mb-8 xl:mb-0">
                <Social
                  containerStyles="flex gap-6"
                  iconStyles="w-9 h-9 border border-accent rounded-full flex justify-center items-center text-accent text-base hover:bg-accent hover:text-primary hover:transition-all duration-500"
                />
              </div>
            </div>
          </div>
          {/* photo */}
          <div className="order-1 xl:order-none mb-8 xl:mb-0">
            <Photo />
          </div>
        </div>
      </div>
      <Stats />
    </section>
  );
};

export default Home;
