import Link from "next/link";

import { FaTwitter, FaInstagram, FaDiscord, FaTiktok } from "react-icons/fa";

const socials = [
  { icon: <FaTwitter />, path: process.env.NEXT_PUBLIC_TWITTER_URL || "" },
  { icon: <FaInstagram />, path: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "" },
  { icon: <FaDiscord />, path: process.env.NEXT_PUBLIC_DISCORD_URL || "" },
  { icon: <FaTiktok />, path: process.env.NEXT_PUBLIC_TIKTOK_URL || "" },
];

const Social = ({ containerStyles, iconStyles }) => {
  return (
    <div className={containerStyles}>
      {socials.map((item, index) => {
        return (
          <Link
            key={index}
            href={item.path}
            className={iconStyles}
            target="_blank"
          >
            {item.icon}
          </Link>
        );
      })}
    </div>
  );
}

export default Social;