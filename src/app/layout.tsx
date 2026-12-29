import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const title = "Ansh Tiwari, mobile software engineer";
const description =
  "Mobile software engineering intern at Rivian and Volkswagen Group Technologies, and Computer Science student at Simon Fraser University.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.candyragi.info"),
  title,
  description,
  openGraph: { title, description, url: "/", type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="font-sans text-[1.0625rem] leading-relaxed antialiased">
        {children}
      </body>
    </html>
  );
}
