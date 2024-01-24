import matter from "gray-matter";
import { marked } from "marked";
import { readFile, readdir } from "node:fs/promises";

export const GetFeaturedReview = async () => {
    const reviews = await GetReviews();
    return reviews[0];
}

export const GetReview = async (slug: string) => {
    const md_data = await readFile(`./contents/reviews/${slug}.md`, "utf-8");
    const { content, data: { title, date, image } } = matter(md_data);
    const body = marked(content);
    return { body, title, date, image, slug };
};

export const GetReviews = async () => {
    let slugs = await GetSlugs()
    let reviews = [];
    for (const slug of slugs) {
        const review = await GetReview(slug)
        reviews.push(review);
    }
    return reviews;
}

export const GetSlugs = async () => {
    const files = await readdir("./contents/reviews");
    return files.filter((file: string) => file.endsWith(".md"))
        .map((file: string) => file.slice(0, -".md".length));
}