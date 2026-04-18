import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'MMP Driving Academy | Driving School in Arcadia, Pretoria',
  description: 'Professional driving school in Arcadia, Pretoria offering Code 8, 10, 14 lessons and vehicle hire. Reliable, customer-focused, and available 24/7.',
  openGraph: {
    "title": "MMP Driving Academy | Professional Driver Training",
    "description": "Code 8, 10, 14 driving lessons and test vehicle hire in Arcadia, Pretoria. 5-star rated school.",
    "siteName": "MMP Driving Academy",
    "type": "website"
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
