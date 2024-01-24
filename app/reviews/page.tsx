import HeadingComponent from "@/components/Heading.component";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const ReviewsPage = () => {
  return (
    <div>
      <HeadingComponent>{"Reviews"}</HeadingComponent>
      <ul className="flex gap-3 flex-wrap">
        <li className="bg-white border rounded w-80 hover:shadow-xl">
          <Link href={"/reviews/hollow-knight"}>
            <Image
              src={"/assets/hollow-knight.jpg"}
              alt=""
              width={320}
              height={"180"}
              className="rounded-t"
            />
            <h2 className="text-center py-1">Hollow Knight</h2>
          </Link>
        </li>
        <li className="bg-white border rounded w-80 hover:shadow-xl">
          <Link href={"/reviews/stardew-valley"}>
            <Image
              src={"/assets/stardew-valley.jpg"}
              alt=""
              width={320}
              height={"180"}
              className="rounded-t"
            />
            <h2 className="text-center py-1">Stardew Valley</h2>
          </Link>
        </li>
        <li className="bg-white border rounded w-80 hover:shadow-xl">
          <Link href={"/reviews/hellblade"}>
            <Image
              src={"/assets/hellblade.jpg"}
              alt=""
              width={320}
              height={"180"}
              className="rounded-t"
            />
            <h2 className="text-center py-1">Hellblade</h2>
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default ReviewsPage;
