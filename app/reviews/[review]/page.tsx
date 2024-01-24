import HeadingComponent from "@/components/Heading.component";
import Image from "next/image";
import React from "react";
import { readFile } from "node:fs/promises";
import { marked } from "marked";

const ReviewPage = async (props: { params: { review: string } }) => {
  console.log(props, "[props]");

  const md = await readFile(`./contents/reviews/stardew-valley.md`, "utf-8");
  const text = marked(md);
  return (
    <div>
      <div className="bg-white border rounded w-80 hover:shadow-xl">
        <Image
          src={`/assets/${props.params.review}.jpg`}
          alt=""
          width={320}
          height={"180"}
          className="rounded-t"
        />
        <HeadingComponent>{props.params.review}</HeadingComponent>
      </div>
      <div dangerouslySetInnerHTML={{ __html: text }} />
    </div>
  );
};

export default ReviewPage;
