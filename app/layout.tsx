import "./globals.css";
import "./kaz.css";
import { Nocturn } from "./fonts";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
export const metadata = {
  metadataBase:new URL("https://kaz-wallet.vercel.app"),
  title: "Kaz Wallet | Your crypto world, in one orbit",
  description: "Explore the Kaz Wallet frontend concept with sample portfolio, swaps, activity and local test key derivation.",
  icons:{icon:"/favicon.ico"},
  openGraph:{title:"Kaz Wallet",description:"An interactive educational wallet concept. No real funds or transactions.",images:["/kaz-orbit-hero.jpg"]},
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){
 return <html lang="en" suppressHydrationWarning><body className={Nocturn.className}><ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange><Toaster/>{children}</ThemeProvider></body></html>;
}
