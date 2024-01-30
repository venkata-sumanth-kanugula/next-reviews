import HeadingComponent from "@/components/Heading.component";
import { GetReviews } from "@/lib/reviews";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const IndexPage = async () => {
  const { reviews } = await GetReviews(3);
  console.log(
    "[HomePage] rendering",
    reviews.map((each) => each.slug).join(", ")
  );

  return (
    <div>
      <HeadingComponent>Indie Gamer</HeadingComponent>
      <p className="pb-3">Only the best indie games, reviewed for you</p>
      <ul className="flex flex-col gap-3">
        {reviews.map((each: any, index: number) => (
          <li
            key={index}
            className="bg-white border rounded shadow w-80 hover:shadow-xl sm:w-full"
          >
            <Link
              href={`/reviews/${each.slug}`}
              className="flex flex-col sm:flex-row"
            >
              <Image
                alt={each.title}
                src={each.image}
                width={320}
                height={180}
                className="rounded-t sm:rounded-l sm:rounded-r-none"
                priority={index === 0}
              />
              <div className="text-center sm:text-left px-2 py-1">
                <h2 className="font-semibold font-orbitron">{each.title}</h2>
                <p className="hidden pt-2 sm:block">{each.subtitle}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default IndexPage;
