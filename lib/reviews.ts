import matter from "gray-matter";
import { marked } from "marked";
import { readFile, readdir } from "node:fs/promises";
import qs from "qs";

let CMS_URL = "http://localhost:1337";
export const CACHE_TAG_REVIEWS = "reviews"

export interface IReview {
    slug: string;
    title: string;
    subtitle: string;
    date: string;
    image: string;
}

export interface IFullReview extends IReview {
    body: string | any;
}

export interface IPaginatedReviews {
    pageCount: number;
    reviews: IReview[];
}

const FetchReviews = async (parameters: any) => {
    const url = `${CMS_URL}/api/reviews?${qs.stringify(parameters, { encodeValuesOnly: true })}`;
    const response = await fetch(url, {
        next: {
            revalidate: 30,
            tags: [CACHE_TAG_REVIEWS]
        }
    });
    if (!response.ok) {
        throw new Error(`CMS returned ${response.status} for ${url}`);
    }
    return await response.json();
}

const ToReview = (item: { attributes: any }): IReview => {
    let { attributes } = item;
    return {
        slug: attributes.slug,
        title: attributes.title,
        image: `${CMS_URL}${attributes.image.data.attributes.url || ""}`,
        date: attributes.publishedAt.slice(0, 'yyyy-mm-dd'.length),
        subtitle: attributes.subtitle
    }
}

export const GetReview = async (slug: string): Promise<IFullReview | null> => {
    const { data } = await FetchReviews({
        filters: { slug: { $eq: slug } },
        fields: ["slug", "title", "subtitle", "body", "publishedAt"],
        populate: { image: { fields: ["url"] } },
        pagination: { pageSize: 1, withCount: false },
    })
    if (data.length === 0) return null;
    const review = data[0];
    return {
        body: marked(review.attributes.body),
        ...ToReview(review)
    }
};

export const GetReviews = async (count?: number, page?: number): Promise<IPaginatedReviews> => {
    const { data, meta } = await FetchReviews({
        fields: ["slug", "title", "subtitle", "publishedAt"],
        populate: { image: { fields: ["url"] } },
        pagination: { pageSize: count || 100, page },
        sort: ["publishedAt:desc"],
    })
    let reviews: any = [];
    data.map((item: any) => {
        reviews.push(ToReview(item))
    })
    return { reviews, pageCount: meta.pagination.pageCount };
}

export const GetSlugs = async (): Promise<string[]> => {
    const { data } = await FetchReviews({
        fields: ["slug"],
        sort: ['publishedAt:desc'],
        pagination: { pageSize: 100 },
    })
    return data.map(({ attributes }: any) => attributes.slug);
}


export const GetFeaturedReviewForMd = async () => {
    const { reviews } = await GetReviews();
    return reviews[0];
}

export const GetReviewForMd = async (slug: string) => {
    const md_data = await readFile(`./contents/reviews/${slug}.md`, "utf-8");
    const { content, data: { title, date, image } } = matter(md_data);
    const body = marked(content);
    return { body, title, date, image, slug };
};

export const GetReviewsForMd = async () => {
    let slugs = await GetSlugsForMd()
    let reviews = [];
    for (const slug of slugs) {
        const review = await GetReview(slug)
        reviews.push(review);
    }
    return reviews;
}

export const GetSlugsForMd = async () => {
    const files = await readdir("./contents/reviews");
    return files.filter((file: string) => file.endsWith(".md"))
        .map((file: string) => file.slice(0, -".md".length));
}

