import localFont from "next/font/local";

export const Nocturn = localFont({
  src: [
    {
      path: "../public/fonts/Nocturn-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Nocturn-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-nocturn",
  display: "swap",
});