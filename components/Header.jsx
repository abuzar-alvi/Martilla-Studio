import Link from "next/link";
import { Button } from "./ui/button";
import Image from "next/image";

// components
import Nav from "./Nav";
import MobileNav from "./MobileNav";

const Header = () => {
  return (
    <header className="py-8 xl:py-12 text-white">
      <div className="container mx-auto flex justify-between items-center">
        {/* logo */}
        <Link href="/">
          <Image
            src="/logo.svg"
            alt="Gixel Studio Logo"
            width={48}
            height={48}
            priority
            className="object-contain w-[38px] h-[38px] xl:w-[48px] xl:h-[48px]"
          />
        </Link>

        {/* desktop nav & hire me button */}
        <div className="hidden xl:flex items-center gap-8">
          <Nav />
          <Link href="/contact">
            <Button>Contact</Button>
          </Link>
        </div>

        {/* mobile nav */}
        <div className="xl:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header
