import { GoogleGenerativeAI } from "@google/generative-ai";
import { products } from "@/data/products";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: Request) {
  try {
    const { preference } = await req.json();

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
You are an AI shopping assistant.

Below is the available product catalog:

${JSON.stringify(products, null, 2)}

The user says:
"${preference}"

Your task:
- Recommend the most suitable products.
- Return ONLY a JSON array of product IDs.
- Do not return markdown.
- Do not explain anything.

Example:
[1,3]
`;

    const result = await model.generateContent(prompt);

    const response = await result.response;

    let text = response.text().trim();

    // Remove markdown if Gemini returns it
    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    console.log("Gemini Response:", text);

    let ids: number[] = [];

    try {
      ids = JSON.parse(text);
    } catch (e) {
      console.error("JSON Parse Error:", e);
      return Response.json([]);
    }

    const recommended = products.filter((product) =>
      ids.includes(product.id)
    );

    return Response.json(recommended);
  } catch (error) {
    console.error("Gemini Error:", error);

    return Response.json([], {
      status: 200,
    });
  }
}