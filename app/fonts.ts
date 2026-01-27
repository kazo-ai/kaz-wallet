import localFont from "next/font/local";

export const Nocturn = localFont({
  src: [
    {
      path: "./fonts/Nocturn-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Nocturn-Semibold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/Nocturn-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-nocturn",
  display: "swap",
});