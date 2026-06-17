// import type { Metadata } from "next";
// import { Inter, Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";

// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-inter",
// });



// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en" className={inter.variable}>
//       <body className="font-sans antialiased">
//         {children}
//       </body>
//     </html>
//   );
// }


import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Arizonia } from "next/font/google";
import { Outfit } from "next/font/google";
import localFont from "next/font/local";



const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});
const arizonia = Arizonia({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-arizonia",
});
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",

});


const retrosome = localFont({
  src: "../../public/fonts/Retrosome.ttf",
  variable: "--font-retrosome",
});


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (

    <html
      lang="en"
      className={`${outfit.variable} ${arizonia.variable}  ${retrosome.variable}`}
    >
      <body className="font-sans antialiased flex flex-col min-h-screen">
        <Header />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
