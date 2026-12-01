const CONTEXT7_ASK_ENDPOINT =
  "https://context7.com/api/v2/ask?siteKey=ask_4df1cd17809121d1b786e3d9";

const CONTEXT7_SITE_KEY = new URL(CONTEXT7_ASK_ENDPOINT).searchParams.get("siteKey");

if (!CONTEXT7_SITE_KEY) {
  throw new Error("Context7 Ask endpoint is missing its site key.");
}

module.exports = {
  CONTEXT7_ASK_ENDPOINT,
  CONTEXT7_SITE_KEY,
};
