import localFont from "next/font/local";
import "../globals.css"
import Sidebar from "@/components/local/sidebar";

const bauhaus = localFont({
  src: "../../public/font/Bauhaus.ttf",
  display: "swap",
  variable: "--font-bauhaus",
  weight: "400",
  style: "normal",
});

export const metadata = {
  title: "Hello Traveller | Hidden Bharat",
  description:
    "Traveller Dashboard Section where user can review there history make budgets and start travelling again",
};

export default function TravellerLayout({ children }) {
  return (
    <html lang="en" className={`${bauhaus.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Sidebar/>
        <main>{children}</main>
      </body>
    </html>
  );
}
