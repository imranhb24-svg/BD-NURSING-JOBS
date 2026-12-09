import Ico from "./xicons";
import { social } from "../social";
import { waLink } from "../site";

export default function SocialIcons({ big = false }: { big?: boolean }) {
  const items = [
    { n: "fb", href: social.facebook, l: "Facebook", c: "#1877F2" },
    { n: "yt", href: social.youtube, l: "YouTube", c: "#E5231B" },
    { n: "tg", href: social.telegram, l: "Telegram", c: "#229ED9" },
    { n: "wa", href: waLink("আসসালামু আলাইকুম"), l: "WhatsApp", c: "#25B954" },
  ];
  return (
    <span className="xsoc">
      {items.map((i) => (
        <a key={i.n} href={i.href} target="_blank" rel="noopener noreferrer" aria-label={i.l} className={big ? "xsb big" : "xsb"} style={{ background: i.c }}>
          <Ico name={i.n} size={big ? 22 : 15} />
        </a>
      ))}
    </span>
  );
}
