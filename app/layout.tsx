import type { Metadata } from "next";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "TrustMe.lk | Sri Lanka's Public Trust & Service Ledger",
  description:
    "Verify Sri Lankan businesses, online stores, and service providers before you trust them — or report bad experiences with proof.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <body
        className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans selection:bg-[#0D7A6B]/15 selection:text-[#0D7A6B]"
        suppressHydrationWarning
      >
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
