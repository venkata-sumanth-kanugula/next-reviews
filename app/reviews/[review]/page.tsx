import HeadingComponent from "@/components/Heading.component";
import { GetReview, GetSlugs } from "@/lib/reviews";
import Image from "next/image";
import { notFound } from "next/navigation";

// export const generateStaticParams = async () => {
//   const slugs = await GetSlugs();
//   return slugs.map((slug: any) => ({ review: slug }));
// };

const ReviewPage = async (props: { params: { review: string } }) => {
  const response = await GetReview(props.params.review);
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
