import Ico from "./xicons";
import { social } from "../social";
import { waLink } from "../site";

export default function SocialIcons({ size = 16 }: { size?: number }) {
  const items = [
    { n: "fb", href: social.facebook, l: "Facebook" },
    { n: "yt", href: social.youtube, l: "YouTube" },
    { n: "tg", href: social.telegram, l: "Telegram" },
    { n: "wa", href: waLink("আসসালামু আলাইকুম"), l: "WhatsApp" },
  ];
  return (
    <span className="xsoc">
      {items.map((i) => (
        <a key={i.n} href={i.href} target="_blank" rel="noopener noreferrer" aria-label={i.l} className="xsb"><Ico name={i.n} size={size} /></a>
      ))}
    </span>
  );
}
