import HeadingComponent from "@/components/Heading.component";

const NotFoundPage = () => {
  return (
    <div className="flex flex-col gap-2 h-[85vh] justify-center items-center">
      <HeadingComponent>{"404 | Page Not Found"}</HeadingComponent>
      <p>Oops, the page you requested only existed in parallel universe</p>
    </div>
  );
};

export default NotFoundPage;
