import HeadingComponent from "@/components/Heading.component";
import { GetReviews } from "@/lib/reviews";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const ReviewsPage = async () => {
  const reviews = await GetReviews();
  return (
    <div>
      <HeadingComponent>{"Reviews"}</HeadingComponent>
      <ul className="flex gap-3 flex-wrap">
        {reviews.map((review: any, index: number) => (
          <li
            key={index}
            className="bg-white border rounded w-80 hover:shadow-xl"
          >
            <Link href={`/reviews/${review.slug}`}>
              <Image
                src={review.image}
                alt=""
                width={320}
                height={180}
                className="rounded-t border"
                loading="lazy"
              />
              <div className="text-center sm:text-left px-2 py-1">
                <h2 className="font-semibold font-orbitron">{review.title}</h2>
                <p className="hidden pt-1 sm:block">{review.subtitle}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ReviewsPage;
