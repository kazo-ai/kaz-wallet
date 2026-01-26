import "./globals.css";
import  {Footer} from "../components/foot"
import {Nocturn} from "../app/fonts"
import { Doto, Mulish, Roboto } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";

const doto = Doto({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata = {
  title: "Kaz",
  description: "Web3 Wallet",
  icons: [
    {
      rel: "icon",
      type: "image/svg+xml",
      url: "/favicon.ico",
    },
  ],

}
export default function Rootlayout({ children }: Readonly<{
  children: React.ReactNode;
}>) {



  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning >
      
      <body className={`${Nocturn.className}`}>

        <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
        <Toaster/>
        {children}
       <Footer/>
       </ThemeProvider>
      </body>
    
    </html>

  )
}