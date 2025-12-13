import type { Metadata } from "next";
import { Epilogue, Poppins } from "next/font/google";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const epilogue = Epilogue({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-epilogue",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jatin Undhad",
  description: "Jatin Undhad Portfolio | Full Stack Developer | Freelancer",
  keywords: ["Jatin Undhad", "Full Stack Developer", "Freelancer", "Portfolio", "Frontend Developer", "Backend Developer", "Frontend", "Backend", "Software Engineer", "Software Developer", "Computer Engineer", "Computer Graduate"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${epilogue.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
