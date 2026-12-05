export const site = {
  name: "FURNISHARE",
  title: "FURNISHARE: Layanan Penyewaan Furnitur dan Peralatan Terintegrasi untuk Kebutuhan Ruang Bisnis F&B",
  tagline: "Lengkapi bisnis F&B Anda, tanpa investasi besar.",
  /** Public WhatsApp number (digits, with country code). Not configured by default: never invent one. */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || null,
};

export const nav = [
  { href: "/", label: "Beranda" },
  { href: "/sewa", label: "Sewa" },
  { href: "/titip-barang", label: "Titip Barang" },
  { href: "/cara-kerja", label: "Cara Kerja" },
] as const;

export function whatsappLink(text?: string) {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
