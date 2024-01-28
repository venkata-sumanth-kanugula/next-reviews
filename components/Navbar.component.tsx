import Link from "next/link";
import React from "react";
import NavLinkComponent from "./NavLink.component";

const NavbarComponent = () => {
  return (
    <nav>
      <ul className="flex gap-4">
        <li className="font-bold font-orbitron text-2xl text-orange-800">
          <NavLinkComponent href={"/"}>{"Indie Gamer"}</NavLinkComponent>
        </li>
        <li className="ml-auto text-xl">
          <NavLinkComponent href={"/reviews"}>{"Reviews"}</NavLinkComponent>
        </li>
        <li className="text-xl">
          <NavLinkComponent href={"/about"} prefetch={false}>
            {"About"}
          </NavLinkComponent>
        </li>
      </ul>
    </nav>
  );
};

export default NavbarComponent;
