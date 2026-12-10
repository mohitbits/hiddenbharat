
import Image from "next/image";
import { Button } from "../ui/button";

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full">
      <nav className="flex items-center justify-around pt-6">
        <Image
          src="/logo.svg"
          width={160}
          height={60}
          className="w-40 h-auto"
          alt="Hidden Bharat Logo"
          priority
        />

        <Button variant="secondary" className="px-5 py-4">
          My Trips
        </Button>
      </nav>
    </header>
  );
}

export default Header;
