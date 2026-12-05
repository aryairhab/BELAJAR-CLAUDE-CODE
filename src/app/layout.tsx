import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { RentalListProvider } from "@/components/RentalListProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { site } from "@/lib/site";

// Gotham is a commercial typeface (Hoefler&Co) and cannot be bundled without a licence.
// Montserrat is the closest free geometric match and is the fallback; see globals.css.
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: { default: `${site.name} — Sewa Furnitur & Peralatan F&B`, template: `%s · ${site.name}` },
  description:
    "Sewa furnitur dan peralatan komersial untuk Coffee Shop, Bakery, Restoran, dan F&B Tenant. Titip Sewa dan Titip Jual untuk pemilik barang.",
};

export const viewport: Viewport = { themeColor: "#131517", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={montserrat.variable}>
      <body className="flex min-h-screen flex-col">
        <RentalListProvider>
          <SiteHeader />
          <main id="konten" className="flex-1">{children}</main>
          <SiteFooter />
        </RentalListProvider>
      </body>
    </html>
  );
}
