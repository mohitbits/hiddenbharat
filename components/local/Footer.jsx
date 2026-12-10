import Image from "next/image";
import Link from "next/link";

// Get Current Year
const date = new Date();
const year = date.getFullYear();
// End Get Current Year

function Footer() {
  return (
    <footer className="px-4 sm:px-8 md:px-16 py-8">
      <section>
        <Image
          src="/logo.svg"
          width={100}
          height={30}
          className="w-36 h-auto"
          alt="Hidden Bharat Logo"
          loading="eager"
        />
        <p className="text-xs sm:text-sm my-3">
          Experience some Unrealsitc movement and places with the Guidence of
          Hidden Bharat
        </p>
      </section>

      <section className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <div>
          <h2 className="font-semibold text-lg">Most Searched Places</h2>
          <ul>
            <Link href={"/best-places-in-himachal"}>
              <li className="text-sm">Best Places in Himachal</li>
            </Link>

            <Link href={"/best-places-in-uttarakhand"}>
              <li className="text-sm">Best Places in Uttarakhand</li>
            </Link>
            <Link href={"/best-places-in-arunachal"}>
              <li className="text-sm">Best Places in Arunachal</li>
            </Link>
            <Link href={"/best-places-in-Masoori"}>
              <li className="text-sm">Best Places in Massori</li>
            </Link>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-lg">Pages</h2>
          <ul>
            <Link href={"/blog"}>
              <li className="text-sm">Blog</li>
            </Link>

            <Link href={"/best-hotels"}>
              <li className="text-sm">Best Hotels</li>
            </Link>
            <Link href={"/emergency"}>
              <li className="text-sm">Medical Emergency</li>
            </Link>
            <Link href={"/about-us"}>
              <li className="text-sm">About Us</li>
            </Link>
          </ul>
        </div>


        <div>
          <h2 className="font-semibold text-lg">Connect Us</h2>
          <ul>
            <Link href={"/facebook"}>
              <li className="text-sm">Facebook</li>
            </Link>

            <Link href={"/instagram"}>
              <li className="text-sm">Instagram</li>
            </Link>
            <Link href={"/youtube"}>
              <li className="text-sm">Youtube</li>
            </Link>
            <Link href={"/x"}>
              <li className="text-sm">X</li>
            </Link>
          </ul>
        </div>



        <div>
          <h2 className="font-semibold text-lg">Legal Things</h2>
          <ul>
            <Link href={"/privacy-policies"}>
              <li className="text-sm">Privacy Policy</li>
            </Link>

            <Link href={"/terms-and-condition"}>
              <li className="text-sm">Terms & Conditions</li>
            </Link>
            <Link href={"/customer-support"}>
              <li className="text-sm">Cusotmer Support</li>
            </Link>
            <Link href={"/profile"}>
              <li className="text-sm">Manage Profile</li>
            </Link>
          </ul>
        </div>
      </section>
      <div className="text-center mt-16">
        <h3>Copyright &copy; {year}</h3>
      </div>

    </footer>
  );
}

export default Footer;
