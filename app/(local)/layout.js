
import localFont from "next/font/local";
import "../globals.css";
import Header from "@/components/local/Header";
import Footer from "@/components/local/Footer";

const bauhaus = localFont({
  src: "../../public/font/Bauhaus.ttf",
  display: "swap",
  variable: "--font-bauhaus",
  weight: "400",
  style: "normal",
});

export const metadata = {
  title: "Hidden Bharat | End to End Travel Mate",
  description:
    "One platform to explore India's amazing hidden gems, discover incredible destinations, and enjoy hassle-free travel. Book your next adventure with Hidden Bharat.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bauhaus.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header/>
        <main>
{children}
        </main>
        <Footer/>
      </body>
    </html>
  );
}
