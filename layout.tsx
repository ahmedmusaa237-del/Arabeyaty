import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "عربيتي | سوق السيارات في مصر",
  description: "اكتشف سيارات للبيع في مصر أو اعرض سيارتك للبيع على عربيتي."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
