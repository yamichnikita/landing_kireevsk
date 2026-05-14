import type { Metadata } from "next";

import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Окунек Resort and Spa",
  description: "Премиальный отдых в природе в 2 часах от города."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="bg-forest text-ivory antialiased">{children}</body>
    </html>
  );
}
