import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EcoClub — Байгальд ээлтэй ирээдүйг хамтдаа",
  description:
    "Байгальд ээлтэй амьдралын хэв маягийг түгээж, жижиг үйлдлээр том өөрчлөлт бүтээх залуусын нэгдэл.",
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
