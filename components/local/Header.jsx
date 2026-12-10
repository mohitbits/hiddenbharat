
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { Gauge } from "lucide-react";

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-gray-300/10 backdrop-blur-sm">
      <nav className="flex items-center justify-around py-3">
        <Link href={"/"}>
          <Image
            src="/logo.svg"
            width={160}
            height={60}
            className="w-40 h-auto"
            alt="Hidden Bharat Logo"
loading="eager"
          />
        </Link>

        <Link href="/dashboard">
          <Button variant="secondary" className="px-5 py-4">
            <Gauge />
            My Trips
          </Button>
        </Link>
      </nav>
    </header>
  );
}

export default Header;
