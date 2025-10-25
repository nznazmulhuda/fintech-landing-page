import Image from "next/image";
import Container from "../container/container";
import Link from "next/link";
import Button from "../ui/button";

export default function Navbar() {
  return (
    <Container>
      <nav>
        {/* logo */}
        <figure>
          <Image src={"./logo.svg"} alt="Fintech logo" width={100} height={100} />
        </figure>

        {/* links */}
        <ul>
          <li>
            <Link href={"#features"}>Features</Link>
          </li>
          <li>
            <Link href={"#pricing"}>Pricing</Link>
          </li>
          <li>
            <Link href={"#security"}>Security</Link>
          </li>
          <li>
            <Link href={"#benifits"}>Benefits</Link>
          </li>
        </ul>

        {/* actions */}
        <Button>Contact Us</Button>
      </nav>
    </Container>
  );
}
