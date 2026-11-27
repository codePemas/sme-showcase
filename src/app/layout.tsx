import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digital Storefront & Operations Suite",
  description:
    "Tailored digital booking, ordering, and management systems for growing businesses.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased overflow-x-hidden bg-[#FAF9F6] text-stone-900 selection:bg-stone-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}