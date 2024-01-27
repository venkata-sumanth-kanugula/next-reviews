import Link from "next/link";
import React from "react";

const NavbarComponent = () => {
  return (
    <nav>
      <ul className="flex gap-4">
        <li className="font-bold font-orbitron text-2xl text-orange-800">
          <Link href={"/"}>{"Indie Gamer"}</Link>
        </li>
        <li className="ml-auto">
          <Link
            className="text-orange-800 hover:underline text-xl"
            href={"/reviews"}
          >
            {"Reviews"}
          </Link>
        </li>
        <li>
          <Link
            className="text-orange-800 hover:underline text-xl"
            href={"/about"}
            prefetch={false}
          >
            {"About"}
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavbarComponent;
