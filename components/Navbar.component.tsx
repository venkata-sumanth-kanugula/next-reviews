import Link from "next/link";
import React from "react";

const NavbarComponent = () => {
  return (
    <nav>
      <ul className="flex gap-2">
        <li className="font-bold font-orbitron text-xl text-red-800">
          <Link href={"/"}>{"Indie Gamer"}</Link>
        </li>
        <li className="ml-auto text-red-800">
          <Link href={"/reviews"}>{"Reviews"}</Link>
        </li>
        <li className="text-red-800">
          <Link href={"/about"} prefetch={false}>
            {"About"}
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavbarComponent;
