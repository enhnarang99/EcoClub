import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EcoClub — Сургуулийн эко клуб",
  description:
    "Сургуулийнхаа орчинд хог ангилах, байгальд ээлтэй дадлыг дэмжих сурагчдын эко клуб.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  );
}
