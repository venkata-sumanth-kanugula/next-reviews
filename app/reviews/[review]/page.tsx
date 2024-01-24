import HeadingComponent from "@/components/Heading.component";
import { GetReview, GetSlugs } from "@/lib/reviews";
import { GetStaticPaths } from "next";
import { GenerateParamsResults } from "next/dist/build/utils";
import Image from "next/image";

export const generateStaticParams = async () => {
  const slugs = await GetSlugs();
  return slugs.map((slug) => ({ review: slug }));
};

const ReviewPage = async (props: { params: { review: string } }) => {
  const response = await GetReview(props.params.review);

  return (
    <div>
      <div className="">
        <HeadingComponent>{response.title}</HeadingComponent>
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
