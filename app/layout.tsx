import "./globals.css";
import { Nocturn } from "./fonts";
import { ThemeProvider } from "next-themes";
export const metadata = {
  title: "KazWallet — Your keys, your workspace",
  description: "An educational Solana key derivation studio. Create and recover test wallets locally.",
  icons: { icon: "/favicon.ico" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning>
    <body className={Nocturn.className}>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
        {children}
      </ThemeProvider>
    </body>
  </html>;
}
