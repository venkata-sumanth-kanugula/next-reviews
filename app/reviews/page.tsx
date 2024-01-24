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
        {reviews.map((review, index) => (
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
                className="rounded-t"
                loading="lazy"
              />
              <h2 className="text-center py-1">{review.title}</h2>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ReviewsPage;
