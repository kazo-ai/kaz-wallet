import "./globals.css";
import { Nocturn } from "./fonts";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import { Footer } from "@/components/foot";
export const metadata = {
  title: "Kaz Wallet",
  description: "An educational, browser-local Solana and Ethereum key derivation tool.",
  icons: { icon: "/favicon.ico" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="scroll-smooth" suppressHydrationWarning>
    <body className={Nocturn.className}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        <Toaster/>
        {children}
        <Footer/>
      </ThemeProvider>
    </body>
  </html>;
}
