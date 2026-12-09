// সাইটের সাধারণ তথ্য। নিচের মানগুলো নিজের তথ্য দিয়ে বদলে নিন।
export const site = {
  name: "BD Nursing Jobs",
  whatsapp: "8801XXXXXXXXX", // দেশের কোডসহ নম্বর, + ছাড়া। যেমন 8801712345678
  email: "your@email.com",
  messenger: "https://m.me/your-page-name",
};

export function waLink(msg: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;
}
