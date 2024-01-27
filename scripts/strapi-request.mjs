import { writeFileSync } from "node:fs";
import qs from "qs";
const url = `http://localhost:1337/api/reviews?${qs.stringify(
  {
    filters: { slug: { $eq: "stardew-valley" } },
    fields: ["slug", "title", "subtitle", "body", "publishedAt"],
    populate: { image: { fields: ["url"] } },
    pagination: { pageSize: 1, withCount: false },
    // sort: ["publishedAt:desc"],
  },
  { encodeValuesOnly: true }
)}`;

const response = await fetch(url);
const body = await response.json();
const formatted = JSON.stringify(body, null, 2);

const file = "scripts/strapi-response.json";
writeFileSync(file, formatted, "utf-8");
