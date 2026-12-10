import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BD Nursing Jobs — আপনার ক্যারিয়ারের নির্ভরযোগ্য সহযোগী",
  description:
    "বাংলাদেশের নার্সিং শিক্ষার্থী ও পেশাজীবীদের জন্য চাকরি, ক্যারিয়ার গাইডলাইন, ফলাফল ও নার্সিং সংবাদ।",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}
