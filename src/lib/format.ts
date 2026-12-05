export const formatIDR = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

export const availabilityLabel = {
  available: "Tersedia (demo)",
  reserved: "Dipesan (demo)",
  rented: "Sedang disewa (demo)",
} as const;

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" }).format(new Date(iso));
