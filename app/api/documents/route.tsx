import { createDocument, listDocuments } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.title || !body.content) {
      return Response.json(
        { error: "title and content are required" },
        { status: 400 }
      );
    }

    const doc = await createDocument(body.title, body.content, body.messages);

    console.log("DOC CREATED:", doc);

    return Response.json(doc);
  } catch (error) {
    console.error("CREATE DOC ERROR:", error);
    return Response.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  const docs = await listDocuments();

  return Response.json(docs);
}
