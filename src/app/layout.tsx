import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "AnimMan Supply Co. — Animation Production Supplies",
  description:
    "Professional-grade supplies for animators, studios, and independent creators. Cels, lightboxes, inks, and more.",
  keywords: ["animation supplies", "cel animation", "lightbox", "animation tools", "studio supplies"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="noise">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
