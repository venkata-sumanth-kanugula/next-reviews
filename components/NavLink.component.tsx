"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { FC } from "react";

interface INavLinkProps {
  children: React.ReactNode;
  href: string;
  prefetch?: boolean;
}

const NavLinkComponent: FC<INavLinkProps> = (props) => {
  const pathName = usePathname();
  if (pathName === props.href) {
    return <span className="text-orange-800">{props.children}</span>;
  }
  return (
    <Link
      className="text-orange-800 hover:underline"
      href={props.href}
      prefetch={props.prefetch}
    >
      {props.children}
    </Link>
  );
};

export default NavLinkComponent;
