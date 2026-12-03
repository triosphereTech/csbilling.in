import { DM_Sans, Poppins } from "next/font/google";
import "./globals.css";
import PageLoader from "@/components/PageLoader";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const head = Poppins({ subsets: ["latin"], variable: "--font-head", weight: ["500", "600", "700"] });

export const metadata = {
  title: "CBilling — Billing built for CS and CA practices",
  description: "Bills, payments, TDS and reminders in one calm place for Company Secretaries and Chartered Accountants.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport = { themeColor: "#24408e" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${head.variable}`}>
      <body><PageLoader />{children}</body>
    </html>
  );
}
