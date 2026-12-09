import Ico from "./xicons";
import { social } from "../social";
import { waLink } from "../site";

// সব আইকন একই রঙের ও সাদামাটা। লিংক ফাঁকা থাকলে আইকন দেখানো হয় না।
export default function SocialIcons({ big = false }: { big?: boolean }) {
  const items = [
    { n: "fb", href: social.facebook, l: "Facebook" },
    { n: "yt", href: social.youtube, l: "YouTube" },
    { n: "tg", href: social.telegram, l: "Telegram" },
    { n: "wa", href: waLink("আসসালামু আলাইকুম"), l: "WhatsApp" },
  ].filter((i) => i.href);
  return (
    <span className="xsoc">
      {items.map((i) => (
        <a key={i.n} href={i.href} target="_blank" rel="noopener noreferrer" aria-label={i.l} className={big ? "xsb big" : "xsb"}>
          <Ico name={i.n} size={big ? 19 : 15} stroke={1.8} />
        </a>
      ))}
    </span>
  );
}
