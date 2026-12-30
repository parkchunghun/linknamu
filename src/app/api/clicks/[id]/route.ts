import { NextResponse } from "next/server";
import { links } from "@/data/site";
import { incrementClick } from "@/lib/clicks";

export async function POST(
  _request: Request,
  { params }: { params: { id: string } },
) {
  if (!links.some((link) => link.id === params.id)) {
    return NextResponse.json({ error: "Unknown link" }, { status: 404 });
  }

  try {
    const saved = await incrementClick(params.id);
    if (!saved) {
      return NextResponse.json(
        { error: "MONGODB_URI is not configured" },
        { status: 503 },
      );
    }
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}
