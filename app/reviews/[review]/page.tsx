import HeadingComponent from "@/components/Heading.component";
import { GetReview, GetSlugs } from "@/lib/reviews";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

interface IReviewPageParams {
  review: string;
}

interface IReviewPageProps {
  params: IReviewPageParams;
}

// export const generateStaticParams = async (): Promise<IReviewPageParams[]> => {
//   const slugs = await GetSlugs();
//   return slugs.map((slug: any) => ({ review: slug }));
// };

export async function generateMetadata({
  params: { review },
}: IReviewPageProps): Promise<Metadata> {
  const response = await GetReview(review);
  if (!response) {
    notFound();
  }
  return {
    title: response.title,
  };
}

const ReviewPage = async ({ params }: { params: IReviewPageParams }) => {
  const response = await GetReview(params.review);
  if (!response) {
    notFound();
  }
  return (
    <div>
      <div className="">
        <HeadingComponent>{response.title}</HeadingComponent>
        <p className="font-semibold pb-3">{response.subtitle}</p>
        <p className="italic pb-2">{response.date}</p>
        <Image
          src={response.image}
          alt={response.title}
          width={640}
          height={360}
          className="rounded mb-2"
        />
        <article
          dangerouslySetInnerHTML={{ __html: response.body }}
          className="prose prose-slate max-w-screen-sm"
        />
      </div>
    </div>
  );
};

export default ReviewPage;
