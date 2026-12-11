import type { Metadata, Viewport } from "next";
import { Archivo, Bodoni_Moda } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Finishera — Interior finishing & decor",
  description:
    "Finishera is an interior finishing company in Sheikh Zayed. Plaster, ceilings, marble, joinery and lighting by our own crews, for one fixed price.",
  icons: { icon: "/brand/finishera-mark.png" },
};

export const viewport: Viewport = {
  themeColor: "#192939",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${bodoni.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
