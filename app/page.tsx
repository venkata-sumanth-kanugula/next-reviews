import HeadingComponent from "@/components/Heading.component";
import { GetFeaturedReview } from "@/lib/reviews";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const IndexPage = async () => {
  const review = await GetFeaturedReview();
  return (
    <div>
      <HeadingComponent>Indie Gamer</HeadingComponent>
      <p className="pb-3">Only the best indie games, reviewed for you</p>
      <div className="bg-white rounded shadow w-80 hover:shadow-xl sm:w-full">
        <Link href={`/reviews/${review.slug}`}>
          <Image
            alt={review.title}
            src={review.image}
            width={320}
            height={180}
            className="rounded-t sm:rounded-t sm:rounded-r-none"
          />
          <h2 className="font-semibold font-orbitron py-1 text-center sm:px-2">
            {review.title}
          </h2>
        </Link>
      </div>
    </div>
  );
};

export default IndexPage;
