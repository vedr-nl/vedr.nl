import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vedr.nl"),
  title: "Vedr",
  description: "Wij hielpen jou vedr.",
  icons: { icon: "/favicon.svg" },
  openGraph: { siteName: "Vedr", images: ["/icon-square.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
