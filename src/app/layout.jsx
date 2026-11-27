import { Inter, Newsreader } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", weight: ["400", "500"] });

export const metadata = {
  title: "CS Billing — Billing built for Company Secretaries",
  description: "Bills, payments, TDS and reminders in one calm place for CS practices.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
