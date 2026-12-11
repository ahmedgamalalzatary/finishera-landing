import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "Finishera — Interior finishing & decor",
  description:
    "Finishera takes apartments, villas and clinics from bare concrete to move-in ready, with one fixed price agreed before work starts.",
  icons: { icon: "/brand/finishera-mark.png" },
};

export const viewport: Viewport = {
  themeColor: "#192939",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
