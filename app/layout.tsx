import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  axes: ["wdth"],
  subsets: ["latin"],
});

const title = "Ibnu Nurdiyansa, Junior Web Developer";
const description =
  "Portofolio Ibnu Nurdiyansa, web developer dari Tangerang yang membuat sistem informasi berbasis web dengan PHP, Laravel, MySQL, dan Next.js.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "id_ID" },
};

// Dijalankan sebelum halaman digambar supaya tema tidak berkedip.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${archivo.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
