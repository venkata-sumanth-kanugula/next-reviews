import HeadingComponent from "@/components/Heading.component";
import PaginationBar from "@/components/PaginationBar.component";
import { GetReviews } from "@/lib/reviews";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface IReviewsPageProps {
  searchParams: { page?: string };
}

const PAGE_SIZE = 4;

const parsePageParams = (paramsValue: string | undefined): number => {
  if (paramsValue) {
    const page = parseInt(paramsValue);
    if (isFinite(page) && page > 0) {
      return page;
    }
  }
  return 1;
};

const ReviewsPage = async ({ searchParams }: IReviewsPageProps) => {
  const page = parsePageParams(searchParams.page);
  const { reviews, pageCount } = await GetReviews(PAGE_SIZE, page);
  return (
    <div>
      <HeadingComponent>{"Reviews"}</HeadingComponent>
      {/* <div className="flex gap-3 pb-3">
        <Link href={`/reviews?page=${page - 1}`}>&lt;</Link>
        <span>{`Page ${page}`}</span>
        <Link href={`/reviews?page=${page + 1}`}>&gt;</Link>
      </div> */}
      <PaginationBar page={page} href={"/reviews"} pageCount={pageCount} />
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
