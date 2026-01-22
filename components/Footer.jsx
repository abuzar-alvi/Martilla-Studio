import Link from "next/link";

const Footer = () => {
    return (
        <footer className="py-12 border-t border-white/10 mt-24">
            <div className="container mx-auto">
                <div className="flex flex-col xl:flex-row justify-between items-center gap-8 text-center xl:text-left">
                    {/* logo & copyright */}
                    <div className="flex flex-col gap-2">
                        <Link href="/">
                            <h1 className="text-3xl font-semibold">
                                M<span className="text-accent">S</span>
                            </h1>
                        </Link>
                        <p className="text-white/60 text-sm">
                            &copy; {new Date().getFullYear()} Martilla Studio. All rights reserved.
                        </p>
                        <a href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`} className="text-accent hover:underline text-sm mt-1">
                            {process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@martillastudio.com"}
                        </a>
                    </div>

                    {/* back to top or links */}
                    <div className="flex gap-8 text-white/80 transition-all font-medium uppercase text-sm">
                        <Link href="/services" className="hover:text-accent transition-all">Services</Link>
                        <Link href="/work" className="hover:text-accent transition-all">Work</Link>
                        <Link href="/contact" className="hover:text-accent transition-all">Contact</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
