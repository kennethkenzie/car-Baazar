import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";
import localFont from "next/font/local";

const poppins = localFont({
  src: [{ path: "../public/fonts/Poppins-Light.ttf", weight: "300", style: "normal" }],
  display: "swap"
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className={`${poppins.className} h-full font-light`}>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
