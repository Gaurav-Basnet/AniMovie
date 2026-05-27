import Groq from "groq-sdk";

interface SearchResult {
  title: string | null;
  type: string | null;
  summary: string | null;
  tags: string[] | null;
  rating: string | null;
  status: string | null;
}

const groq = new Groq({
  apiKey: "api key here",
  dangerouslyAllowBrowser: true,
});

export async function searchAI(
  query: string,
  filter: string,
): Promise<SearchResult> {
  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: `
You are a structured search engine for an entertainment app.

Return ONLY valid JSON.

Schema:
{
  {
  "title": "string",
  "type": "string",
  "summary": "string",
  "tags": ["string"],
  "rating": "string",
  "status": "string",

}
}

Rules:
- Do NOT add explanation
- Do NOT add markdown
- If unknown, use null
- If a field is not applicable, use null
- Return multiple films/series/anime/manga/books if filter is "All", otherwise return the most relevant results at the end return multiple results in an array
`,
      },
      {
        role: "user",
        content: `Query: ${query}\nFilter: ${filter}`,
      },
    ],
    temperature: 0.3,
  });

  const content = response.choices[0].message.content;
  return JSON.parse(content || "{}");
}
export default SearchResult;
