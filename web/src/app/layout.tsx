import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { WalletProvider } from "@/lib/wallet";
import { WalletButton } from "@/components/wallet-button";
import { NazarBead } from "@/components/nazar-bead";
import { KilimStrip } from "@/components/kilim-strip";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'Halka — Digital "Altın Günü"',
  description: "A custody-risk-free rotating savings circle on Stellar Soroban.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <WalletProvider>
          <header className="bg-card px-6 py-4">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Link href="/" className="flex items-center gap-2.5">
                  <NazarBead size={30} />
                  <span className="text-xl font-semibold tracking-tight text-foreground">
                    Halka
                  </span>
                </Link>
                <span className="rounded-full border border-gold px-2 py-0.5 text-xs font-medium text-terracotta">
                  Testnet
                </span>
              </div>
              <div className="flex items-center gap-5">
                <Link
                  href="/create"
                  className="hidden text-sm font-medium text-foreground hover:text-terracotta sm:inline"
                >
                  Create a circle
                </Link>
                <WalletButton />
              </div>
            </div>
          </header>
          <KilimStrip />
          <div className="flex-1">{children}</div>
          <KilimStrip />
          <footer className="bg-card px-6 py-6 text-center text-xs text-muted">
            <p>Halka — a digital altın günü on Stellar Soroban · testnet</p>
            <nav aria-label="Project links" className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-2">
              <a href="https://github.com/fivauygn/halka" className="hover:text-terracotta">
                Source code
              </a>
              <a href="https://github.com/fivauygn/halka/tree/main/docs" className="hover:text-terracotta">
                Documentation
              </a>
              <a
                href="https://stellar.expert/explorer/testnet/contract/CBOGI62MN5V3M7QSOKS7E6YWLLAO73LJIS3TMBMEFIADG2LDC37HUI5Q"
                className="hover:text-terracotta"
              >
                Contract on Stellar Expert
              </a>
            </nav>
          </footer>
        </WalletProvider>
      </body>
    </html>
  );
}
