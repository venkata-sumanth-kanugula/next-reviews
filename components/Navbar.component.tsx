import Link from "next/link";
import React from "react";

const NavbarComponent = () => {
  return (
    <nav>
      <ul className="flex gap-2">
        <li className="font-bold font-orbitron">
          <Link href={"/"}>{"Indie Gamer"}</Link>
        </li>
        <li className="ml-auto">
          <Link href={"/reviews"}>{"Reviews"}</Link>
        </li>
        <li>
          <Link href={"/about"} prefetch={false}>
            {"About"}
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavbarComponent;
