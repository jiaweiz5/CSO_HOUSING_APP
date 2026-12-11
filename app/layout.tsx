import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  display: "swap",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CSO Lockout Assistance | UC San Diego",
  description:
    "Request or manage non-emergency lockout assistance from UC San Diego Community Service Officers.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col">
        <header className="border-b-4 border-[hsl(var(--gold))] bg-primary text-primary-foreground">
          <div className="mx-auto flex h-[84px] w-full max-w-[1440px] items-center justify-between px-5 md:px-12">
            <Link href="/" className="leading-tight">
              <span className="block text-[22px] font-bold tracking-tight md:text-2xl">
                UC SAN DIEGO
              </span>
              <span className="mt-0.5 block text-[11px] font-medium uppercase tracking-wider text-white/80">
                CSO / Lockout Assistance
              </span>
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 py-8 md:px-12 md:py-10">
          {children}
        </main>

        <footer>
          <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-1 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:px-12">
            <span>UC San Diego · Community Service Officers</span>
            <span>Non-emergency lockout assistance</span>
          </div>
        </footer>
      </body>
    </html>
  );
}