import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Bug to Build | Saklain Mostak",
  description:
    "A developer portfolio showing the journey from bugs to real web products.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="night">
      <body className={spaceGrotesk.className}>{children}</body>
    </html>
  );
}
