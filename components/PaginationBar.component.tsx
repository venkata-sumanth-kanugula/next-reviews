import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import React, { FC } from "react";

interface IPaginationProps {
  page: number;
  href: string;
  pageCount: number;
}

interface IPaginationLinkProps {
  children: React.ReactNode;
  enabled: boolean;
  href: string;
}

const PaginationLink: FC<IPaginationLinkProps> = (props) => {
  if (!props.enabled) {
    return (
      <span className="border cursor-not-allowed rounded text-slate-300 text-sm flex items-center justify-center">
        {props.children}
      </span>
    );
  }
  return (
    <Link
      className="border rounded text-slate-500 text-sm hover:bg-orange-100 hover:text-slate-700 flex items-center justify-center"
      href={props.href}
    >
      {props.children}
    </Link>
  );
};

const PaginationBar = ({ page, href, pageCount }: IPaginationProps) => {
  return (
    <div className="flex gap-3 pb-3">
      <PaginationLink href={`${href}?page=${page - 1}`} enabled={page > 1}>
        <ChevronLeftIcon className="w-5 h-5" />
        <span className="sr-only">Previous Page</span>
      </PaginationLink>
      <span>{`Page ${page} of ${pageCount}`}</span>
      <PaginationLink
        href={`${href}?page=${page + 1}`}
        enabled={pageCount > page}
      >
        <ChevronRightIcon className="w-5 h-5" />
        <span className="sr-only">Next Page</span>
      </PaginationLink>
    </div>
  );
};

export default PaginationBar;
